#!/bin/bash
# UserPromptSubmit Hook
# 拦截 /clear 和 /export-history 命令，导出对话到本地
# 后台执行，不阻塞用户命令

# stdin 格式: JSON with user_prompt field
# {"session_id": "...", "user_prompt": "/clear", "transcript_path": "...", ...}

INPUT=$(cat)
USER_PROMPT=$(echo "$INPUT" | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('user_prompt',''))")

# 判断是否需要导出
case "$USER_PROMPT" in
    /clear)
        SHOULD_EXPORT=1
        ;;
    /export-history*)
        SHOULD_EXPORT=1
        ;;
    *)
        SHOULD_EXPORT=0
        ;;
esac

if [[ "$SHOULD_EXPORT" == "1" ]]; then
    # 从 JSON 输入中提取 transcript_path
    TRANSCRIPT_PATH=$(echo "$INPUT" | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('transcript_path',''))")

    if [[ -n "$TRANSCRIPT_PATH" && -f "$TRANSCRIPT_PATH" ]]; then
        # 后台执行导出，不阻塞命令响应
        (
            echo "{\"transcript_path\":\"$TRANSCRIPT_PATH\"}" \
                | python3 "${CLAUDE_PLUGIN_ROOT}/scripts/hooks/export.py" \
                > /dev/null 2>&1
        ) &
    fi
fi

# 钩子正常退出，不干预用户命令执行
exit 0