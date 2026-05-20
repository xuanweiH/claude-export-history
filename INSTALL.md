# Installation Guide

## Prerequisites

- Claude Code CLI installed
- Python 3.x available on system

## Installation Methods

### Method 1: Claude Plugin Install (Recommended)

```bash
# Navigate to plugin directory
cd /path/to/claude-export-history

# Install using Claude Code CLI
claude plugin install .

# Verify installation
claude plugin list
```

### Method 2: Manual Installation

1. **Create directories**:

```bash
mkdir -p ~/.claude/plugins/claude-export-history
mkdir -p ~/Desktop/ai_history_md
```

2. **Copy plugin files**:

```bash
cp -r /path/to/claude-export-history/* ~/.claude/plugins/claude-export-history/
```

3. **Make scripts executable**:

```bash
chmod +x ~/.claude/plugins/claude-export-history/scripts/hooks/*.sh
```

4. **Restart Claude Code session** to activate hooks.

### Method 3: NPM Package (Future)

```bash
npm install -g claude-export-history
claude-export-history-install
```

## Post-Installation

### Verify Hooks Are Active

Start a new Claude Code session and check:

```bash
# The hooks should automatically load from plugin's hooks.json
# You can verify by checking ~/.claude/settings.json

cat ~/.claude/settings.json | grep -A5 "hooks"
```

### Test Export

```bash
# In Claude Code session:
/export-history

# Check output directory:
ls ~/Desktop/ai_history_md/
```

## Configuration

### Change Output Directory

```bash
# Option 1: Environment variable (session-level)
export EXPORT_HISTORY_DIR="$HOME/Documents/my-history"

# Option 2: Add to shell profile (permanent)
echo 'export EXPORT_HISTORY_DIR="$HOME/Documents/my-history"' >> ~/.zshrc
source ~/.zshrc
```

### Change Language (English/Chinese)

The output markdown file supports both English and Chinese labels.

```bash
# English (default)
export EXPORT_HISTORY_LANG="en"

# Chinese
export EXPORT_HISTORY_LANG="zh"

# Permanent setting (add to shell profile)
echo 'export EXPORT_HISTORY_LANG="zh"' >> ~/.zshrc
source ~/.zshrc
```

**Output comparison:**

English output:
```markdown
> Exported：2026-05-20 13:32:27
> Project：my-project

### User
...

### Claude
...
```

Chinese output:
```markdown
> 导出时间：2026-05-20 13:32:27
> 项目：my-project

### 用户
...

### Claude
...
```

### Disable Export on /clear

If you want `/clear` to NOT export:

```json
// ~/.claude/settings.json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "matcher": "/clear",
        "hooks": [],
        "description": "Override: disable export on /clear"
      }
    ]
  }
}
```

## Troubleshooting

### Export not working?

1. Check Python is available:
   ```bash
   python3 --version
   ```

2. Check plugin is installed:
   ```bash
   ls ~/.claude/plugins/claude-export-history/
   ```

3. Check output directory exists:
   ```bash
   ls ~/Desktop/ai_history_md/
   ```

4. Check hooks.json is loaded:
   ```bash
   cat ~/.claude/settings.json | grep "export-history"
   ```

### Permission denied?

```bash
chmod +x ~/.claude/plugins/claude-export-history/scripts/hooks/*.sh
```

### Output directory not found?

```bash
mkdir -p ~/Desktop/ai_history_md
```

## Uninstallation

```bash
# Remove plugin
claude plugin uninstall claude-export-history

# Or manually
rm -rf ~/.claude/plugins/claude-export-history

# Remove output directory (optional)
rm -rf ~/Desktop/ai_history_md
```

## Upgrade

```bash
# Reinstall plugin
claude plugin install /path/to/new-version

# Or manually update files
cp -r /path/to/new-version/* ~/.claude/plugins/claude-export-history/
```