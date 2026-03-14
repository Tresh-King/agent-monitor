---
name: agent-monitor
version: 1.0.0
description: Agent 任务监控与协作追踪 - 实时监控多个 subagent 的任务执行状态，并在 Telegram/Discord 频道汇总展示
author: 小溪
license: MIT
keywords:
  - agent
  - monitor
  - telegram
  - discord
  - subagent
  - task
  - workflow
---

# 🤖 Agent Monitor (Agent任务监控)

> 实时监控多个 subagent 的任务执行状态
> 在 Telegram/Discord 频道汇总展示
> 让主人看到 Agent 们是如何协作的！

---

## ✨ 核心功能

### 📊 任务追踪
- ✅ 实时记录每个 subagent 的任务
- ✅ 显示任务状态：进行中 / 完成 / 失败
- ✅ 记录任务耗时

### 📱 Telegram 集成
- ✅ 专属频道消息汇总
- ✅ Thread 模式按任务隔离
- ✅ 格式化消息展示

### 💬 Discord 集成
- ✅ Webhook 消息推送
- ✅ Embed 格式美观展示
- ✅ 多 agent 区分

---

## 🚀 快速开始

### 安装

```bash
git clone https://github.com/adminlove520/agent-monitor.git
cd agent-monitor
npm install
```

### 配置

```javascript
const AgentMonitor = require('./monitor');

// Telegram 配置
const monitor = new AgentMonitor({
  telegram: {
    botToken: 'YOUR_BOT_TOKEN',
    chatId: 'YOUR_CHANNEL_ID'
  },
  // 或 Discord 配置
  discord: {
    webhookUrl: 'YOUR_WEBHOOK_URL'
  }
});
```

---

## 📋 使用示例

### 1. 启动任务

```javascript
// 主 agent 启动任务
const taskId = await monitor.startTask({
  name: '写一篇博客',
  agents: ['subagent-1', 'subagent-2', 'subagent-3']
});
```

### 2. Subagent 报告状态

```javascript
// Subagent-1 完成任务
await monitor.report({
  taskId,
  agent: 'subagent-1',
  status: 'complete',
  result: '大纲已构思完成',
  emoji: '🤖'
});
```

### 3. 完成任务

```javascript
// 任务全部完成
await monitor.completeTask(taskId);
```

---

## 📱 Telegram Thread 模式

### 消息格式

```
📋 任务: 帮我写一篇博客
  ├── 🤖 Subagent-1: 构思大纲 ✓
  ├── 🎨 Subagent-2: 找配图 ✓
  ├── ✍️ Subagent-3: 撰写内容 ✓
  └── ✅ 小隐: 审核发布完成！
```

### 进阶：任务看板

```
┌─────────────────────────────────────┐
│     🦞 小隐任务大厅 - 实时看板      │
├─────────────────────────────────────┤
│ 📋 任务1: 写博客        进行中       │
│    ├── 🤖 subagent-1 ✓            │
│    ├── 🎨 subagent-2 🔄           │
│    └── ✍️ subagent-3 ⏳           │
├─────────────────────────────────────┤
│ 📋 任务2: 做图        已完成       │
│    └── 🎨 subagent-1 ✓ 30秒       │
└─────────────────────────────────────┘
```

---

## 💬 Discord Embed 格式

```javascript
{
  username: 'Agent Monitor',
  embeds: [{
    title: '📋 任务: 写博客',
    description: '🤖 subagent-1: 大纲完成\n🎨 subagent-2: 进行中',
    color: 0x00ff00,
    fields: [
      { name: '状态', value: '进行中', inline: true },
      { name: '耗时', value: '30秒', inline: true }
    ]
  }]
}
```

---

## 🎯 最佳实践

### 1. 任务命名规范

```javascript
{
  taskName: '写博客',      // 简洁
  description: '关于AI的博客', // 详细
  priority: 'high'          // 优先级
}
```

### 2. Agent 命名

| Agent | Emoji | 职能 |
|-------|-------|------|
| researcher | 🔍 | 调研 |
| writer | ✍️ | 写作 |
| designer | 🎨 | 设计 |
| coder | 💻 | 编程 |
| tester | 🧪 | 测试 |
| reviewer | ✅ | 审核 |

### 3. 状态更新频率

- ✅ 任务开始/完成 → 立即通知
- 🔄 长时间任务 → 每分钟更新
- ❌ 失败 → 立即告警

---

## 📁 文件结构

```
agent-monitor/
├── SKILL.md          # 本文档
├── README.md         # 简介
├── monitor.js        # 核心模块
├── telegram.js       # Telegram 集成
├── discord.js       # Discord 集成
└── example.js       # 使用示例
```

---

## 🔧 进阶功能

| 功能 | 说明 |
|------|------|
| 📊 统计面板 | 完成任务数、成功率、平均耗时 |
| ⏱️ 超时告警 | 任务超时自动提醒 |
| 🔄 重试机制 | 失败任务自动重试 |
| 📈 趋势分析 | 周/月任务趋势 |

---

## 📝 更新日志

See [CHANGELOG.md](./CHANGELOG.md)

---

## 📄 许可证

MIT

---

**🦞 让每只小龙虾都能被看见！**
