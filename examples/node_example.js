/**
 * 蓝鹰AI网关 - Node.js 调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 *
 * 官方网站: https://ahg.codes
 */

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'your-blueeagle-api-key', // 替换为你的蓝鹰API Key
  baseURL: 'https://ahg.codes/v1',
});

// 示例1: 普通对话
async function chatCompletion() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: '你好，请介绍一下蓝鹰AI网关的优势' },
    ],
    temperature: 0.7,
  });
  console.log('回答:', response.choices[0].message.content);
  console.log('消耗tokens:', response.usage.total_tokens);
}

// 示例2: 流式输出
async function chatStream() {
  const stream = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: '讲一个短笑话' }],
    stream: true,
  });
  process.stdout.write('流式输出: ');
  for await (const chunk of stream) {
    if (chunk.choices[0]?.delta?.content) {
      process.stdout.write(chunk.choices[0].delta.content);
    }
  }
  console.log();
}

// 示例3: 调用 Claude 模型
async function callClaude() {
  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet',
    messages: [
      { role: 'user', content: '请用中文解释什么是大语言模型' },
    ],
  });
  console.log('Claude回答:', response.choices[0].message.content);
}

// 示例4: 调用 Gemini 模型
async function callGemini() {
  const response = await client.chat.completions.create({
    model: 'gemini-1.5-pro',
    messages: [
      { role: 'user', content: '请总结一下机器学习的应用场景' },
    ],
  });
  console.log('Gemini回答:', response.choices[0].message.content);
}

async function main() {
  console.log('='.repeat(50));
  console.log('蓝鹰AI网关 - Node.js 调用示例');
  console.log('='.repeat(50));

  console.log('\n【示例1】普通对话');
  await chatCompletion();

  console.log('\n【示例2】流式输出');
  await chatStream();

  console.log('\n【示例3】调用 Claude 模型');
  await callClaude();

  console.log('\n【示例4】调用 Gemini 模型');
  await callGemini();
}

main().catch(console.error);
