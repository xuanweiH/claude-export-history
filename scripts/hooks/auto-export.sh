#!/bin/bash
# Auto Export Hook - 导出对话内容为 Markdown 格式
# 输出: 标题 + 时间 + 原始对话记录
# 目标: ~/Desktop/ai_history_md/AI交互记录 (可通过 EXPORT_HISTORY_DIR 自定义)

# Read stdin (JSON with transcript_path)
INPUT=$(cat)

# Call Python script to process
# Python script handles all: reading transcript, generating markdown, file writing
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/hooks/export.py" <<< "$INPUT"

exit 0