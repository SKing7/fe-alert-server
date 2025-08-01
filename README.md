# FE Monitor - Sentry 钉钉告警服务

一个基于 Next.js 的 Sentry 错误监控钉钉通知服务，支持多种错误类型的格式化推送。

## 功能特性

- 🔔 **实时错误通知**：接收 Sentry webhook，实时推送错误信息到钉钉
- 📊 **多种告警类型**：支持新错误、错误激增、回归等多种告警类型
- 🎨 **美观消息格式**：使用表格和代码块优化消息展示效果
- 🔐 **安全加签**：支持钉钉机器人加签验证
- 🏗️ **模块化设计**：可扩展的格式化器架构
- ⚙️ **灵活配置**：支持环境变量和配置文件自定义

## 快速开始

### 1. 环境要求

- Node.js 18+
- npm 或 yarn

### 2. 安装依赖

```bash
npm install
# 或
yarn install
```

### 3. 环境配置

复制 `.env.local` 文件并配置：

```bash
# DingTalk Webhook URL
DINGTALK_WEBHOOK_URL=https://oapi.dingtalk.com/robot/send?access_token=YOUR_TOKEN

# DingTalk Robot Secret (用于加签)
DINGTALK_SECRET=YOUR_SECRET

# 环境模式
NODE_ENV=development
```

### 4. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm run build
npm start
```

服务将在 `http://localhost:3000` 启动。

## 配置 Sentry Webhook

1. 在 Sentry 项目中进入 **Settings** → **Integrations** → **WebHooks**
2. 添加新的 Webhook URL：`http://your-domain.com/api/sentry`
3. 选择需要的事件类型：
   - `issue.created` - 新错误
   - `issue.resolved` - 错误已解决
   - `issue.assigned` - 错误已分配
   - `issue.unresolved` - 错误未解决

## 配置钉钉机器人

1. 在钉钉群中添加自定义机器人
2. 选择安全设置：
   - **加签**：推荐使用，需要配置 `DINGTALK_SECRET`
   - **关键词**：可设置关键词如 "错误"、"告警"
3. 获取 Webhook URL 并配置到环境变量

## 项目结构

```
├── app/
│   └── api/
│       └── sentry/
│           └── route.ts          # Sentry webhook 接口
├── lib/
│   └── sentry/
│       ├── config.ts             # 配置文件
│       ├── processor.ts          # 核心处理器
│       ├── types.ts              # 类型定义
│       └── formatters/           # 消息格式化器
│           ├── base.ts           # 基础格式化器
│           ├── newIssue.ts       # 新错误格式化器
│           ├── issueSpike.ts     # 错误激增格式化器
│           └── index.ts          # 格式化器导出
└── README.md
```

## 支持的告警类型

### 新错误告警 (NEW_ISSUE)

- 当 Sentry 检测到新的错误时触发
- 显示错误详情、位置、环境等信息
- 提供快速跳转链接

### 错误激增告警 (ISSUE_SPIKE)

- 当错误频率异常增长时触发
- 显示错误统计、影响用户数等
- 包含频率分析和趋势信息

### 其他告警类型

- `REGRESSION` - 错误回归
- `RESOLVED` - 错误已解决
- `ASSIGNED` - 错误已分配
- `UNRESOLVED` - 错误未解决

## 自定义格式化器

你可以创建自定义的消息格式化器：

```typescript
import { BaseFormatter } from "./base";
import { DingTalkMessage } from "../types";

export class CustomFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    // 自定义消息格式
    return {
      msgtype: "markdown",
      markdown: {
        title: "自定义标题",
        text: "自定义内容",
      },
    };
  }
}
```

## 配置说明

### 环境配置 (`lib/sentry/config.ts`)

```typescript
export const SentryConfig = {
  // 错误级别优先级
  levelPriority: {
    debug: 1,
    info: 2,
    warning: 3,
    error: 4,
    fatal: 5,
  },

  // 激增阈值配置
  spikeThresholds: {
    errorCount: 10, // 错误次数阈值
    userCount: 5, // 用户数阈值
    frequency: 2, // 频率阈值（次/分钟）
  },

  // 消息截断配置
  textLimits: {
    title: 150,
    description: 300,
    stackTrace: 500,
  },
};
```

## API 接口

### POST /api/sentry

接收 Sentry webhook 数据并发送钉钉通知。

**请求体：** Sentry Webhook 数据格式

**响应：**

```json
{
  "success": true,
  "alertType": "NEW_ISSUE",
  "message": "格式化后的消息内容"
}
```

### GET /api/sentry

健康检查接口。

**响应：**

```json
{
  "message": "Sucesss request Sentry webhook"
}
```

## 开发指南

### 添加新的告警类型

1. 在 `types.ts` 中添加新的告警类型枚举
2. 创建对应的格式化器类
3. 在 `processor.ts` 中添加处理逻辑
4. 在 `formatters/index.ts` 中导出新格式化器

### 调试技巧

- 查看控制台日志了解 webhook 数据结构
- 使用 `console.log` 输出格式化后的消息
- 测试不同的错误级别和环境配置

## 部署

### Vercel 部署

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 部署完成后获取域名

### Docker 部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 常见问题

### Q: 钉钉机器人收不到消息？

A: 检查 webhook URL 和密钥是否正确，确认机器人安全设置。

### Q: 消息格式显示异常？

A: 检查 markdown 语法是否正确，特殊字符需要转义。

### Q: 如何过滤特定环境的告警？

A: 在格式化器中根据 `environment` 字段进行条件判断。

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License
