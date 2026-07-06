"""
蓝鹰AI网关 - Python 调用示例
BlueEagle AI Gateway - Python Usage Example

官方网站: https://ahg.codes
"""

from openai import OpenAI

# 配置蓝鹰AI网关
client = OpenAI(
    api_key="your-blueeagle-api-key",  # 替换为你的蓝鹰API Key
    base_url="https://ahg.codes/v1"
)

# 示例1: 普通对话
def chat_completion():
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "你好，请介绍一下蓝鹰AI网关的优势"}
        ],
        temperature=0.7
    )
    print("回答:", response.choices[0].message.content)
    print("消耗tokens:", response.usage.total_tokens)

# 示例2: 流式输出
def chat_stream():
    stream = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": "讲一个短笑话"}],
        stream=True
    )
    print("流式输出: ", end="")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="")
    print()

# 示例3: 多轮对话
def multi_turn_chat():
    messages = [
        {"role": "system", "content": "你是一个专业的编程助手。"}
    ]
    
    # 第一轮
    messages.append({"role": "user", "content": "用Python写一个快速排序"})
    response = client.chat.completions.create(
        model="claude-3-5-sonnet",
        messages=messages
    )
    reply = response.choices[0].message.content
    messages.append({"role": "assistant", "content": reply})
    print("助手:", reply)
    
    # 第二轮
    messages.append({"role": "user", "content": "能优化一下空间复杂度吗？"})
    response = client.chat.completions.create(
        model="claude-3-5-sonnet",
        messages=messages
    )
    print("助手:", response.choices[0].message.content)

if __name__ == "__main__":
    print("=" * 50)
    print("蓝鹰AI网关 - Python 调用示例")
    print("=" * 50)
    
    print("\n【示例1】普通对话")
    chat_completion()
    
    print("\n【示例2】流式输出")
    chat_stream()
    
    print("\n【示例3】多轮对话")
    multi_turn_chat()
