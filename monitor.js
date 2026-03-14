/**
 * 🤖 Agent Monitor - Agent任务监控与协作追踪
 * 
 * 实时监控多个 subagent 的任务执行状态
 * 在 Telegram/Discord 频道汇总展示
 */

class AgentMonitor {
  constructor(options = {}) {
    this.telegram = options.telegram || null;
    this.discord = options.discord || null;
    this.tasks = new Map();
  }

  /**
   * 启动任务
   */
  async startTask(taskInfo) {
    const taskId = `task_${Date.now()}`;
    const task = {
      id: taskId,
      name: taskInfo.name,
      description: taskInfo.description || '',
      agents: taskInfo.agents || [],
      status: 'running',
      startTime: Date.now(),
      reports: []
    };
    
    this.tasks.set(taskId, task);
    
    // 发送任务开始消息
    await this.notifyTaskStart(task);
    
    return taskId;
  }

  /**
   * Subagent 报告状态
   */
  async report(reportInfo) {
    const { taskId, agent, status, result, emoji } = reportInfo;
    const task = this.tasks.get(taskId);
    
    if (!task) {
      console.error('Task not found:', taskId);
      return;
    }
    
    task.reports.push({
      agent,
      status,
      result,
      emoji,
      time: Date.now()
    });
    
    // 发送状态更新
    await this.notifyReport(task, agent, status, result, emoji);
    
    // 检查是否全部完成
    if (this.isTaskComplete(task)) {
      await this.completeTask(taskId);
    }
  }

  /**
   * 完成任务
   */
  async completeTask(taskId) {
    const task = this.tasks.get(taskId);
    if (!task) return;
    
    task.status = 'completed';
    task.endTime = Date.now();
    task.duration = task.endTime - task.startTime;
    
    await this.notifyTaskComplete(task);
  }

  /**
   * 检查任务是否完成
   */
  isTaskComplete(task) {
    // 所有 agent 都报告了完成
    return task.reports.every(r => r.status === 'complete');
  }

  /**
   * 发送任务开始通知
   */
  async notifyTaskStart(task) {
    const message = this.formatTaskStart(task);
    
    if (this.telegram) {
      await this.sendTelegram(message);
    }
    if (this.discord) {
      await this.sendDiscord(message);
    }
  }

  /**
   * 发送状态更新通知
   */
  async notifyReport(task, agent, status, result, emoji) {
    const message = this.formatReport(task, agent, status, result, emoji);
    
    if (this.telegram) {
      await this.sendTelegram(message);
    }
    if (this.discord) {
      await this.sendDiscord(message);
    }
  }

  /**
   * 发送任务完成通知
   */
  async notifyTaskComplete(task) {
    const message = this.formatTaskComplete(task);
    
    if (this.telegram) {
      await this.sendTelegram(message);
    }
    if (this.discord) {
      await this.sendDiscord(message);
    }
  }

  /**
   * 格式化消息 - 任务开始
   */
  formatTaskStart(task) {
    const agentList = task.agents.map(a => `├── ⏳ ${a}`).join('\n');
    return `📋 任务: ${task.name}\n${agentList}\n\n🔄 进行中...`;
  }

  /**
   * 格式化消息 - 状态报告
   */
  formatReport(task, agent, status, result, emoji) {
    const statusIcon = status === 'complete' ? '✓' : '🔄';
    return `${emoji} ${agent}: ${result} ${statusIcon}`;
  }

  /**
   * 格式化消息 - 任务完成
   */
  formatTaskComplete(task) {
    const duration = Math.round(task.duration / 1000);
    const reportList = task.reports
      .map(r => `├── ${r.emoji} ${r.agent}: ${r.result} ✓`)
      .join('\n');
    return `📋 任务: ${task.name}\n${reportList}\n\n✅ 完成！耗时: ${duration}秒`;
  }

  /**
   * 发送 Telegram 消息
   */
  async sendTelegram(message) {
    if (!this.telegram) return;
    
    const { botToken, chatId } = this.telegram;
    
    // 使用 Telegram Bot API
    const fetch = require('node-fetch');
    
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown'
      })
    });
  }

  /**
   * 发送 Discord 消息
   */
  async sendDiscord(message) {
    if (!this.discord) return;
    
    const { webhookUrl } = this.discord;
    const fetch = require('node-fetch');
    
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: message
      })
    });
  }

  /**
   * 获取任务看板
   */
  getBoard() {
    const running = [];
    const completed = [];
    
    for (const [id, task] of this.tasks) {
      if (task.status === 'running') {
        running.push(task);
      } else {
        completed.push(task);
      }
    }
    
    return { running, completed };
  }
}

module.exports = AgentMonitor;

// CLI 示例
if (require.main === module) {
  const AgentMonitor = require('./monitor');
  
  const monitor = new AgentMonitor({
    telegram: {
      botToken: process.env.TELEGRAM_BOT_TOKEN,
      chatId: process.env.TELEGRAM_CHAT_ID
    },
    discord: {
      webhookUrl: process.env.DISCORD_WEBHOOK_URL
    }
  });
  
  console.log('🤖 Agent Monitor 已启动');
  console.log('用法:');
  console.log('  const taskId = await monitor.startTask({name: "任务名", agents: ["agent1", "agent2"]})');
  console.log('  await monitor.report({taskId, agent: "agent1", status: "complete", result: "完成"})');
}
