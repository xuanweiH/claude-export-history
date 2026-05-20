#!/usr/bin/env python3
"""
Export Script - Export conversations to Markdown format
Output structure: title, timestamp, original conversation records

Configuration:
- Output directory: customizable via EXPORT_HISTORY_DIR environment variable
- Default output directory: ~/Desktop/ai_history_md
- Language: customizable via EXPORT_HISTORY_LANG environment variable (en/zh, default: en)
"""

import json
import sys
import os
from datetime import datetime

# Configuration - Output directory (customizable via environment variable)
EXPORT_DIR = os.environ.get(
    'EXPORT_HISTORY_DIR',
    os.path.expanduser('~/Desktop/ai_history_md')
)

# Language configuration (en/zh)
EXPORT_LANG = os.environ.get('EXPORT_HISTORY_LANG', 'en')

# Internationalization strings
I18N = {
    'en': {
        'export_time': 'Exported',
        'project': 'Project',
        'conversation': 'Conversation Record',
        'user': 'User',
        'assistant': 'Claude',
        'export_timestamp': 'Export time',
    },
    'zh': {
        'export_time': '导出时间',
        'project': '项目',
        'conversation': '对话记录',
        'user': '用户',
        'assistant': 'Claude',
        'export_timestamp': '导出时间',
    }
}

def get_i18n(key):
    """Get localized string"""
    lang = EXPORT_LANG if EXPORT_LANG in I18N else 'en'
    return I18N[lang].get(key, key)

def read_transcript(transcript_path):
    """读取 JSONL transcript 文件，提取对话内容"""
    messages = []
    try:
        with open(transcript_path, 'r', encoding='utf-8') as f:
            for line in f:
                if not line.strip():
                    continue
                try:
                    data = json.loads(line)
                    msg_type = data.get('type', '')
                    if msg_type not in ['user', 'assistant']:
                        continue

                    # 新格式：message.content 字段
                    message = data.get('message', {})
                    content = message.get('content', '')

                    if not content or content == 'null':
                        continue

                    # 处理数组格式的 content（assistant 消息）
                    if isinstance(content, list):
                        texts = []
                        for item in content:
                            if isinstance(item, dict):
                                item_type = item.get('type', '')
                                if item_type == 'text':
                                    text = item.get('text', '')
                                    if text and '<system-reminder' not in text:
                                        texts.append(text)
                        content = '\n'.join(texts)
                    elif isinstance(content, str):
                        # 跳过系统消息
                        if '<system-reminder' in content or '<local-command' in content:
                            continue

                    if content and isinstance(content, str) and content.strip():
                        messages.append({
                            'role': msg_type,
                            'content': content
                        })
                except json.JSONDecodeError:
                    continue
    except FileNotFoundError:
        return []
    return messages

def generate_markdown(messages, project_name):
    """Generate Markdown format conversation record"""
    now = datetime.now()
    date_str = now.strftime('%Y-%m-%d')
    time_str = now.strftime('%H:%M:%S')

    # Extract first user message as title reference
    title = get_i18n('conversation')
    if messages:
        first_user_msg = None
        for msg in messages:
            if msg['role'] == 'user':
                first_user_msg = msg['content'][:50]
                break
        if first_user_msg:
            # Clean for title
            title = first_user_msg.replace('\n', ' ').strip()

    lines = [
        f"# {title}",
        "",
        f"> {get_i18n('export_time')}：{date_str} {time_str}",
        f"> {get_i18n('project')}：{project_name}",
        "",
        "---",
        "",
    ]

    for msg in messages:
        role = f"### {get_i18n('user')}" if msg['role'] == 'user' else f"### {get_i18n('assistant')}"
        lines.append(role)
        lines.append("")
        lines.append(msg['content'])
        lines.append("")
        lines.append("---")
        lines.append("")

    lines.append(f"*{get_i18n('export_timestamp')}: {now.strftime('%Y-%m-%d %H:%M:%S')}*")

    return '\n'.join(lines), title

def main():
    # 从 stdin 读取 JSON
    input_data = sys.stdin.read()

    try:
        input_json = json.loads(input_data)
    except json.JSONDecodeError:
        print(input_data)
        sys.exit(0)

    transcript_path = input_json.get('transcript_path', '')

    if not transcript_path or not os.path.exists(transcript_path):
        print(json.dumps(input_json))
        sys.exit(0)

    # 获取项目名
    project_name = os.path.basename(os.getcwd()) or 'unknown'

    # 读取对话
    messages = read_transcript(transcript_path)

    if not messages:
        print(json.dumps(input_json))
        sys.exit(0)

    # 直接生成 Markdown
    markdown_content, title = generate_markdown(messages, project_name)

    # 创建输出目录
    os.makedirs(EXPORT_DIR, exist_ok=True)

    # 生成文件名
    date_str = datetime.now().strftime('%Y-%m-%d')
    if title:
        # 清理标题用于文件名
        safe_title = title.replace(' ', '-').replace('/', '-').replace('\\', '-')[:30]
        filename = f"{date_str}-{safe_title}.md"
    else:
        time_str = datetime.now().strftime('%H%M%S')
        filename = f"{date_str}-{time_str}-{project_name}.md"

    output_path = os.path.join(EXPORT_DIR, filename)

    # 写入文件
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(markdown_content)

    # 输出原 JSON 保持 hook 流程
    print(json.dumps(input_json))

if __name__ == '__main__':
    main()