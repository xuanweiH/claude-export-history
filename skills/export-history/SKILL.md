---
name: export-history
description: "Export conversation history to markdown file in specified directory. Use when user invokes /export-history or asks to save/export conversation to a specific location."
---

# Export History Skill

Export the current conversation to a markdown file with formatted structure.

## Configuration

- **Export directory**: `~/Desktop/ai_history_md` (customizable via `EXPORT_HISTORY_DIR` environment variable)
- **Language**: English by default, Chinese via `EXPORT_HISTORY_LANG="zh"` environment variable
- **Transcript path**: Read from `/tmp/claude_current_transcript.txt` (auto-saved by UserPromptSubmit hook)

## Usage

User invokes: `/export-history`

## Workflow

1. Read current transcript path from `/tmp/claude_current_transcript.txt`
2. Call `export.py` Python script for processing
3. Output to target directory

## Output Format

English output (`EXPORT_HISTORY_LANG="en"`):
```markdown
# {Title}

> Exported：{Date} {Time}
> Project：{Project Name}

---

### User

{User Message}

---

### Claude

{Assistant Message}

---

...

*Export time: {Full Timestamp}*
```

Chinese output (`EXPORT_HISTORY_LANG="zh"`):
```markdown
# {标题}

> 导出时间：{日期} {时间}
> 项目：{项目名}

---

### 用户

{用户消息}

---

### Claude

{助手消息}

---

...

*导出时间: {完整时间}*
```

## Hook Integration

This skill uses **identical processing logic** as the `SessionEnd` hook (auto-export.sh):
- Both call the `export.py` script
- Output format is completely consistent

## Steps

When user invokes `/export-history`:

1. Check if `/tmp/claude_current_transcript.txt` exists
2. Read transcript path
3. Call Python script:
   ```bash
   TRANSCRIPT_PATH=$(cat /tmp/claude_current_transcript.txt)
   echo "{\"transcript_path\":\"$TRANSCRIPT_PATH\"}" | python3 ${CLAUDE_PLUGIN_ROOT}/scripts/hooks/export.py
   ```
4. Script auto-reads transcript, generates Markdown, writes file
5. Report final file location

## Technical Implementation

Via `UserPromptSubmit` hook (triggered on every user prompt submission), saves current `transcript_path` to a temporary file. This allows `/export-history` skill to access the transcript path during session and export.

## Custom Configuration

Customize output directory:
```bash
export EXPORT_HISTORY_DIR="/path/to/custom/directory"
```

Customize language:
```bash
export EXPORT_HISTORY_LANG="zh"  # Chinese output
export EXPORT_HISTORY_LANG="en"  # English output (default)
```