# Claude Export History

[![npm version](https://badge.fury.io/js/claude-export-history.svg)](https://www.npmjs.com/package/claude-export-history)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Auto export Claude Code conversations to Markdown files.

Perfect for keeping records of your AI coding sessions, sharing solutions, or reviewing past conversations.

## Features

| Feature | Description |
|---------|-------------|
| Three trigger ways | `/clear`, `/export-history`, and session end (terminal close) |
| Non-blocking | Async export for commands, sync for session end |
| Customizable output | Environment variable for custom directory |
| Language support | English/Chinese output via environment variable |
| Clean Markdown format | Structured, readable output files |
| Easy install | npm install or Claude Code plugin command |

## Quick Start

### Install via npm

```bash
npm install -g claude-export-history
```

The plugin will auto-install hooks into your Claude Code settings.

### Install via Claude Code

```bash
claude plugin install claude-export-history
```

### Manual Install

```bash
git clone https://github.com/your-username/claude-export-history.git
claude plugin install ./claude-export-history
```

## Usage

| Command | Action |
|---------|--------|
| `/clear` | Clear session + auto export conversation |
| `/export-history` | Export current session (no clear) |
| Close terminal | Auto export on session end |

## Output Example

**File**: `~/Desktop/ai_history_md/2026-05-20-Fix-authentication-bug.md`

English output (`EXPORT_HISTORY_LANG="en"`):
```markdown
# Fix authentication bug in login flow

> Exported：2026-05-20 13:32:27
> Project：rn-weiliaoke

---

### User

Help me fix the authentication bug in login page

---

### Claude

Let me analyze and fix this issue...

---

*Export time: 2026-05-20 13:32:27*
```

Chinese output (`EXPORT_HISTORY_LANG="zh"`):
```markdown
# Fix authentication bug in login flow

> 导出时间：2026-05-20 13:32:27
> 项目：rn-weiliaoke

---

### 用户

Help me fix the authentication bug in login page

---

### Claude

Let me analyze and fix this issue...

---

*导出时间: 2026-05-20 13:32:27*
```

## Configuration

### Custom Output Directory

```bash
# Set custom directory
export EXPORT_HISTORY_DIR="$HOME/Documents/chat-history"

# Or add to ~/.zshrc or ~/.bashrc
echo 'export EXPORT_HISTORY_DIR="$HOME/Documents/chat-history"' >> ~/.zshrc
```

### Language Setting (English/Chinese)

```bash
# English (default)
export EXPORT_HISTORY_LANG="en"

# Chinese
export EXPORT_HISTORY_LANG="zh"

# Permanent setting
echo 'export EXPORT_HISTORY_LANG="zh"' >> ~/.zshrc
```

### Disable Specific Hooks

Edit `~/.claude/settings.json`:

```json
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

## Project Structure

```
claude-export-history/
├── hooks/
│   └── hooks.json              # Hook configuration
├── scripts/
│   ├── hooks/
│   │   ├── export.py           # Core export script
│   │   ├── user-prompt-export.sh
│   │   └── auto-export.sh
│   ├── install.js              # npm postinstall script
│   └── uninstall.js            # npm postuninstall script
├── skills/export-history/
│   └── SKILL.md                # Skill definition
├── package.json                # npm package info
├── README.md                   # This file
├── INSTALL.md                  # Detailed install guide
└── LICENSE                     # MIT License
```

## Requirements

- Node.js >= 16.0.0
- Python 3.x
- Claude Code CLI

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) file.

## Links

- [GitHub Repository](https://github.com/your-username/claude-export-history)
- [npm Package](https://www.npmjs.com/package/claude-export-history)
- [Issue Tracker](https://github.com/your-username/claude-export-history/issues)

---

Made with love for Claude Code users