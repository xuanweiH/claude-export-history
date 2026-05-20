#!/usr/bin/env node
/**
 * Uninstall script for claude-export-history plugin
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const CLAUDE_DIR = path.join(os.homedir(), '.claude');
const PLUGIN_NAME = 'claude-export-history';
const SETTINGS_FILE = path.join(CLAUDE_DIR, 'settings.json');
const SKILLS_DIR = path.join(CLAUDE_DIR, 'skills', 'export-history');

console.log('\n🗑️  Uninstalling Claude Export History Plugin...\n');

// Step 1: Remove hooks from settings.json
const removeHooks = () => {
  if (!fs.existsSync(SETTINGS_FILE)) {
    console.log('⚠️  settings.json not found');
    return;
  }

  try {
    const settings = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8'));

    if (settings.hooks) {
      // Remove hooks with export-related descriptions
      for (const [hookType, hooks] of Object.entries(settings.hooks)) {
        if (Array.isArray(hooks)) {
          settings.hooks[hookType] = hooks.filter(h =>
            !h.description?.toLowerCase().includes('export') &&
            !h.description?.toLowerCase().includes('transcript')
          );
        }
      }

      fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2));
      console.log('✅ Removed plugin hooks from settings.json');
    }
  } catch (e) {
    console.log('⚠️  Could not update settings.json:', e.message);
  }
};

removeHooks();

// Step 2: Remove skills
if (fs.existsSync(SKILLS_DIR)) {
  try {
    fs.rmSync(SKILLS_DIR, { recursive: true });
    console.log('✅ Removed skill: /export-history');
  } catch (e) {
    console.log('⚠️  Could not remove skills directory:', e.message);
  }
}

console.log('\n✅ Uninstallation complete!\n');
console.log('Note: Exported files in ~/Desktop/ai_history_md/ were not removed.');
console.log('To remove them manually: rm -rf ~/Desktop/ai_history_md\n');