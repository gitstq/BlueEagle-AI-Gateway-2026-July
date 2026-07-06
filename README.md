<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**全球顶尖大模型统一API网关 · 一站式接入所有主流AI模型**

[![Price Ratio](https://img.shields.io/badge/充值比例-1:1-00C853?style=for-the-badge)](https://ahg.codes)
[![Cost Rate](https://img.shields.io/badge/消耗倍率-0.09x-FF6D00?style=for-the-badge)](https://ahg.codes)
[![Official Pool](https://img.shields.io/badge/原生官方号池-100%25-2962FF?style=for-the-badge)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/兼容-OpenAI_API-412991?style=for-the-badge)](https://ahg.codes)

🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)

[快速开始](#快速开始) · [价格体系](#价格体系) · [支持模型](#支持模型) · [竞品对比](#竞品对比)

</div>

---

## 🌍 多语言 / Languages

- [简体中文](#蓝鹰ai网关--blueeagle-ai-gateway) (当前)
- [English](#blueeagle-ai-gateway-en)

---

## ✨ 核心优势

| 特性 | 蓝鹰AI网关 | 行业常见方案 |
|------|-----------|-------------|
| **充值比例** | **1:1**（1元=1美元额度） | 通常 1:0.7 ~ 1:0.9 |
| **消耗倍率** | **0.09x**（官方定价的9%） | 通常 0.15x ~ 0.5x |
| **号池来源** | **100%原生官方号池** | 掺杂共享账号/二次中转 |
| **接口兼容** | **完全兼容OpenAI规范** | 需修改代码适配 |
| **负载均衡** | **多账号智能调度 + 毫秒级故障切换** | 单点或简单轮询 |
| **额度有效期** | **永久有效，不清零** | 常有时效限制 |

> 💡 **真实成本示例**：调用 GPT-4o 官方 $0.005/1K tokens，通过蓝鹰网关仅需 **$0.00045/1K tokens**，按 1:1 充值折合人民币约 **0.0032元/1K tokens**。

---

## 📋 支持模型

### 已全面支持

| 厂商 | 模型系列 | 状态 |
|------|---------|------|
| **OpenAI** | GPT-4o / GPT-4o-mini / GPT-4-Turbo / GPT-3.5-Turbo / o1 / o3-mini 等全系列 | ✅ 已上线 |
| **Anthropic** | Claude 3.5 Sonnet / Claude 3 Opus / Claude 3 Haiku 等全系列 | ✅ 已上线 |
| **Google** | Gemini 1.5 Pro / Gemini 1.5 Flash / Gemini Ultra 等全系列 | ✅ 已上线 |
| **Antigravity** | 全系列模型 | ✅ 已上线 |

### 即将上线

| 厂商 | 模型系列 | 预计时间 |
|------|---------|---------|
| **DeepSeek** | DeepSeek-V3 / DeepSeek-R1 / DeepSeek-Coder | 🚧 近期 |
| **阿里云** | 通义千问 Qwen2.5 / Qwen-Max 等全系列 | 🚧 近期 |
| **Meta** | Llama 3 / Llama 3.1 全系列 | 🚧 近期 |

---

## 🚀 快速开始

### 1. 获取 API Key

访问 [https://ahg.codes](https://ahg.codes) 注册账号，免费获取测试额度。

### 2. 修改 Base URL

将原 OpenAI 代码中的 `https://api.openai.com/v1` 替换为：

```
https://ahg.codes/v1
```

### 3. 代码示例

#### cURL

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello, BlueEagle!"}]
  }'
```

#### Python

```python
from openai import OpenAI

client = OpenAI(
    api_key="your-blueeagle-api-key",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello, BlueEagle!"}]
)
print(response.choices[0].message.content)
```

#### Node.js

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'your-blueeagle-api-key',
  baseUrl: 'https://ahg.codes/v1',
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [{ role: 'user', content: 'Hello, BlueEagle!' }],
});
console.log(response.choices[0].message.content);
```

---

## 💰 价格体系

### 充值规则

| 项目 | 说明 |
|------|------|
| **充值比例** | **1:1**，充值1元人民币 = 1美元官方额度 |
| **最低充值** | 无门槛，支持任意金额 |
| **额度有效期** | **永久有效，永不清零** |

### 计费规则

| 项目 | 说明 |
|------|------|
| **消耗倍率** | **0.09x**，实际扣费 = 官方价格 × 0.09 |
| **计费方式** | 按量计费，用多少扣多少 |
| **计费精度** | 精确到小数点后6位 |

### 价格对比示例（以 GPT-4o 为例）

| 计费项 | 官方价格 | 蓝鹰网关价格 | 节省比例 |
|--------|---------|-------------|---------|
| Input (1K tokens) | $0.005 | **$0.00045** | **91%** |
| Output (1K tokens) | $0.015 | **$0.00135** | **91%** |

> 按 1:1 充值比例折算，调用 GPT-4o Input 1K tokens 仅需约 **0.0032元人民币**。

---

## ⚔️ 竞品对比

| 对比维度 | 蓝鹰AI网关 | 某A平台 | 某B平台 | 某C平台 |
|---------|-----------|--------|--------|--------|
| 充值比例 | **1:1** | 1:0.85 | 1:0.75 | 1:0.8 |
| 消耗倍率 | **0.09x** | 0.18x | 0.25x | 0.3x |
| 原生号池 | ✅ 100%官方 | ❌ 掺杂共享 | ❌ 二次中转 | ❌ 共享池 |
| OpenAI兼容 | ✅ 零代码迁移 | ⚠️ 需适配 | ⚠️ 需适配 | ⚠️ 需适配 |
| 负载均衡 | ✅ 智能多账号 | ❌ 单点 | ❌ 简单轮询 | ❌ 单点 |
| 故障切换 | ✅ 毫秒级自动 | ❌ 手动切换 | ❌ 无 | ❌ 手动 |
| 额度有效期 | ✅ 永久 | ❌ 1年 | ❌ 6个月 | ❌ 1年 |
| 免费测试 | ✅ 注册即送 | ❌ 需充值 | ❌ 需充值 | ⚠️ 少量 |

---

## 🔒 稳定性保障

- **多账号智能负载均衡**：自动分配请求至最优账号池
- **毫秒级故障切换**：单点故障无感知自动切换
- **原生官方号池**：100%官方API密钥，无掺杂、无共享、无二次中转
- **实时监控告警**：7×24小时服务状态监控

---

## 📞 联系与支持

| 渠道 | 链接/方式 |
|------|----------|
| 🌐 官方网站 | [https://ahg.codes](https://ahg.codes) |
| 💬 在线客服 | 官网右下角即时通讯 |
| 📧 商务合作 | 官网联系页面 |

---

## ⚠️ 免责声明

1. 蓝鹰AI网关仅为API中转服务提供商，不拥有、不控制、不修改任何底层大模型的训练数据、模型行为或输出内容。
2. 用户通过本服务访问的AI模型输出内容由各模型厂商（OpenAI、Anthropic、Google等）直接生成，蓝鹰AI网关不对模型输出内容的准确性、合法性、合规性承担责任。
3. 用户应遵守各模型厂商的使用条款及所在国家/地区的法律法规，合法合规使用AI服务。
4. 本服务提供的免费测试额度仅用于功能体验，禁止用于大规模爬虫、攻击、滥用等行为。
5. 价格与支持的模型可能随上游厂商政策调整而变化，请以官网实时信息为准。

---

<div align="center">

**🦅 蓝鹰AI网关 — 让全球顶尖AI触手可及**

[立即注册，免费体验](https://ahg.codes)

</div>

---

## BlueEagle AI Gateway (EN)

<div align="center">

**Universal API Gateway for World-Class AI Models · One-Stop Access to All Major LLMs**

🌐 **Official Website**: [https://ahg.codes](https://ahg.codes)

</div>

### Key Highlights

- **Deposit Ratio**: **1:1** (1 CNY = 1 USD official quota)
- **Consumption Rate**: **0.09x** (only 9% of official pricing)
- **Account Pool**: **100% native official accounts**, no mixing, no sharing, no secondary relay
- **Compatibility**: **Fully compatible with OpenAI API spec**, zero-code migration
- **Load Balancing**: Multi-account intelligent scheduling + millisecond-level auto failover
- **Quota Validity**: **Permanent, never expires**

### Supported Models

- ✅ OpenAI GPT series (GPT-4o, GPT-4o-mini, o1, o3-mini, etc.)
- ✅ Anthropic Claude series (Claude 3.5 Sonnet, Claude 3 Opus, etc.)
- ✅ Google Gemini series (Gemini 1.5 Pro, Gemini 1.5 Flash, etc.)
- ✅ Antigravity series
- 🚧 DeepSeek, Qwen, Llama 3 coming soon

### Quick Start

Replace `https://api.openai.com/v1` with:

```
https://ahg.codes/v1
```

Use your BlueEagle API Key and keep all other code unchanged. That's it!

---

<div align="center">

**🦅 BlueEagle AI Gateway — Making World-Class AI Accessible to Everyone**

[Get Started for Free](https://ahg.codes)

</div>
