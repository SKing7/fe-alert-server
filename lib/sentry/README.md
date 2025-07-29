# Sentry 钉钉通知系统

这是一个统一的 Sentry 错误处理和钉钉通知系统，支持多种错误类型的差异化展示。

## 目录结构

```
lib/sentry/
├── types.ts           # 类型定义
├── config.ts          # 配置文件
├── processor.ts       # 主处理器
├── formatters/        # 格式化器目录
│   ├── base.ts        # 基础格式化器
│   ├── newIssue.ts    # 新错误格式化器
│   ├── issueSpike.ts  # 错误激增格式化器
│   ├── regression.ts  # 回归错误格式化器
│   ├── resolved.ts    # 错误解决格式化器
│   └── index.ts       # 格式化器工厂
└── README.md          # 说明文档
```

## 支持的错误类型

### 1. 新错误 (NEW_ISSUE)
- 🆕 图标标识
- 显示用户信息
- 突出显示这是新发现的错误

### 2. 错误激增 (ISSUE_SPIKE)
- 📈 图标标识
- 显示错误统计信息（次数、影响用户、频率）
- 紧急警告样式

### 3. 回归错误 (REGRESSION)
- 🔄 图标标识
- 提示这是已修复但重新出现的错误
- 建议重新检查修复方案

### 4. 错误解决 (RESOLVED)
- ✅ 图标标识
- 显示解决统计
- 庆祝样式

## 使用方法

### 基本使用

```typescript
import { SentryProcessor } from './lib/sentry/processor';

// 处理 webhook 数据
const webhookData = await req.json();
const dingtalkMessage = SentryProcessor.processWebhook(webhookData);

// 发送到钉钉
await axios.post(dingtalkWebhookUrl, dingtalkMessage);
```

### 自定义格式化器

```typescript
import { BaseFormatter } from './lib/sentry/formatters/base';

class CustomFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    // 自定义格式化逻辑
    return {
      msgtype: "markdown",
      markdown: {
        title: "自定义标题",
        text: "自定义内容"
      }
    };
  }
}
```

## 配置说明

### 环境变量

```env
DINGTALK_WEBHOOK_URL=your_webhook_url
DINGTALK_SECRET=your_secret_key
```

### 配置文件

在 `config.ts` 中可以调整：
- 激增阈值
- 环境优先级
- 文本截断长度
- 时区和日期格式

## 特性

- ✅ 支持钉钉加签验证
- ✅ 多种错误类型差异化展示
- ✅ 智能错误类型识别
- ✅ 可扩展的格式化器架构
- ✅ 完整的类型定义
- ✅ 环境和级别图标
- ✅ 中文本地化

## 扩展

### 添加新的错误类型

1. 在 `types.ts` 中添加新的错误类型枚举
2. 创建对应的格式化器类
3. 在 `formatters/index.ts` 中注册新格式化器
4. 在 `processor.ts` 中添加识别逻辑

### 添加新的通知渠道

可以扩展 `processor.ts` 来支持其他通知渠道（如邮件、Slack 等）。