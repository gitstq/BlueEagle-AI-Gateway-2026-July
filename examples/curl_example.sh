#!/bin/bash
# 蓝鹰AI网关 - cURL 调用示例
# BlueEagle AI Gateway - cURL Usage Example
# 官方网站: https://ahg.codes

API_KEY="your-blueeagle-api-key"  # 替换为你的蓝鹰API Key
BASE_URL="https://ahg.codes/v1"

echo "========================================"
echo "蓝鹰AI网关 - cURL 调用示例"
echo "========================================"

# 示例1: 普通对话
echo -e "\n【示例1】普通对话 (GPT-4o)"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "你好，请用一句话介绍蓝鹰AI网关"}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool

# 示例2: 流式输出
echo -e "\n【示例2】流式输出 (GPT-4o-mini)"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "讲一个20字以内的短笑话"}
    ],
    "stream": true
  }'

echo -e "\n"

# 示例3: 调用 Claude 模型
echo -e "\n【示例3】调用 Claude 模型"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "claude-3-5-sonnet",
    "messages": [
      {"role": "user", "content": "请解释什么是API网关"}
    ]
  }' | python3 -m json.tool

# 示例4: 获取模型列表
echo -e "\n【示例4】获取支持的模型列表"
curl -s "$BASE_URL/models" \
  -H "Authorization: Bearer $API_KEY" | python3 -m json.tool

echo -e "\n示例执行完毕！"
