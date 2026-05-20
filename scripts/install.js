#!/usr/bin/env node
/**
 * Install script for claude-export-history plugin
 * Runs automatically after npm install, or can be run manually via cli
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const CLAUDE_DIR = path.join(os.homedir(), '.claude');
const PLUGIN_NAME = 'claude-export-history';
const SETTINGS_FILE = path.join(CLAUDE_DIR, 'settings.json');

// Get plugin directory (where this script is located)
const getPluginDir = () => {
  // When installed via npm, this script is in node_modules/.bin or scripts/
  const scriptDir = __dirname;
  const possibleRoots = [
    scriptDir,
    path.join(scriptDir, '..'),
    path.join(scriptDir, '..', '..'),
  ];

  for (const root of possibleRoots) {
    if (fs.existsSync(path.join(root, 'hooks', 'hooks.json'))) {
      return root;
    }
  }

  // Fallback: check node_modules
  const nodeModulesPath = path.join(CLAUDE_DIR, 'plugins', 'cache', PLUGIN_NAME);
  if (fs.existsSync(nodeModulesPath)) {
    const orgs = fs.readdirSync(nodeModulesPath, { withFileTypes: true });
    for (const org of orgs) {
      if (!org.isDirectory()) continue;
      const versions = fs.readdirSync(path.join(nodeModulesPath, org.name), { withFileTypes: true });
      for (const version of versions) {
        if (!version.isDirectory()) continue;
        const candidate = path.join(nodeModulesPath, org.name, version.name);
        if (fs.existsSync(path.join(candidate, 'hooks', 'hooks.json'))) {
          return candidate;
        }
      }
    }
  }

  return scriptDir;
};

const pluginDir = getPluginDir();

console.log('\n📦 Installing Claude Export History Plugin...\n');
console.log(`Plugin directory: ${pluginDir}\n`);

// Step 1: Create output directory
const defaultOutputDir = path.join(os.homedir(), 'Desktop', 'ai_history_md');
if (!fs.existsSync(defaultOutputDir)) {
  fs.mkdirSync(defaultOutputDir, { recursive: true });
  console.log('✅ Created output directory:', defaultOutputDir);
} else {
  console.log('✅ Output directory exists:', defaultOutputDir);
}

// Step 2: Merge hooks into settings.json
const mergeHooks = () => {
  let settings = {};

  // Read existing settings
  if (fs.existsSync(SETTINGS_FILE)) {
    try {
      settings = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8'));
    } catch (e) {
      console.log('⚠️  Could not parse existing settings.json, creating new one');
      settings = {};
    }
  }

  // Ensure hooks structure exists
  if (!settings.hooks) {
    settings.hooks = {};
  }

  // Read plugin hooks
  const pluginHooksPath = path.join(pluginDir, 'hooks', 'hooks.json');
  const pluginHooks = JSON.parse(fs.readFileSync(pluginHooksPath, 'utf8'));

  // Merge hooks (don't duplicate)
  for (const [hookType, hooks] of Object.entries(pluginHooks.hooks || {})) {
    if (!settings.hooks[hookType]) {
      settings.hooks[hookType] = [];
    }

    // Add hooks that don't already exist (by matcher)
    for (const newHook of hooks) {
      const existingMatcher = settings.hooks[hookType].find(
        h => h.matcher === newHook.matcher && h.description?.includes('export')
      );
      if (!existingMatcher) {
        settings.hooks[hookType].push(newHook);
      }
    }
  }

  // Write settings
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2));
  console.log('✅ Updated settings.json with plugin hooks');
};

mergeHooks();

// Step 3: Copy skills
const skillsDir = path.join(CLAUDE_DIR, 'skills', 'export-history');
const pluginSkillsDir = path.join(pluginDir, 'skills', 'export-history');

if (fs.existsSync(pluginSkillsDir)) {
  if (!fs.existsSync(skillsDir)) {
    fs.mkdirSync(skillsDir, { recursive: true });
  }

  const skillFile = path.join(pluginSkillsDir, 'SKILL.md');
  if (fs.existsSync(skillFile)) {
    fs.copyFileSync(skillFile, path.join(skillsDir, 'SKILL.md'));
    console.log('✅ Installed skill: /export-history');
  }
}

// Step 4: Make scripts executable
const scriptsDir = path.join(pluginDir, 'scripts', 'hooks');
if (fs.existsSync(scriptsDir)) {
  const scripts = fs.readdirSync(scriptsDir);
  for (const script of scripts) {
    const scriptPath = path.join(scriptsDir, script);
    try {
      fs.chmodSync(scriptPath, 0o755);
    } catch (e) {
      // chmod may fail on Windows, ignore
    }
  }
  console.log('✅ Scripts are executable');
}

console.log('\n🎉 Installation complete!\n');
console.log('Usage:');
console.log('  /clear           - Clear session + auto export');
console.log('  /export-history  - Export current session');
console.log('  Close terminal   - Auto export on session end');
console.log('\nOutput directory: ~/Desktop/ai_history_md');
console.log('Customize output: export EXPORT_HISTORY_DIR="/your/path"');
console.log('Customize language: export EXPORT_HISTORY_LANG="zh" (for Chinese)\n');