// Sentry 错误处理配置
export const SentryConfig = {
  // 错误级别优先级（数字越大优先级越高）
  levelPriority: {
    debug: 1,
    info: 2,
    warning: 3,
    error: 4,
    fatal: 5,
  },

  // 激增阈值配置
  spikeThresholds: {
    // 错误次数阈值
    errorCount: 10,
    // 用户数阈值
    userCount: 5,
    // 时间窗口内的频率阈值（次/分钟）
    frequency: 2,
  },

  // 环境配置
  environments: {
    production: {
      emoji: '🔴',
      priority: 'high',
      alertChannels: ['dingtalk', 'email'], // 可扩展其他通知渠道
    },
    staging: {
      emoji: '🟡',
      priority: 'medium',
      alertChannels: ['dingtalk'],
    },
    development: {
      emoji: '🟢',
      priority: 'low',
      alertChannels: ['dingtalk'],
    },
  },

  // 消息截断配置
  textLimits: {
    title: 150,
    description: 300,
    stackTrace: 500,
  },

  // 时区配置
  timezone: 'Asia/Shanghai',
  
  // 日期格式配置
  dateFormat: {
    year: 'numeric' as const,
    month: '2-digit' as const,
    day: '2-digit' as const,
    hour: '2-digit' as const,
    minute: '2-digit' as const,
    second: '2-digit' as const,
  },
};