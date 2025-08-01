// Sentry 事件类型定义
export interface SentryEvent {
  project: string;
  title: string;
  message: string;
  issue_url: string;
  web_url: string;
  timestamp: number;
  level?: string;
  environment?: string;
  release?: string;
  tags?: Record<string, string>;
  user?: {
    id?: string;
    email?: string;
    username?: string;
  };
  extra?: Record<string, any>;
  location: string;
}

// Sentry Webhook 数据结构
export interface SentryWebhookData {
  data: {
    triggered_rule: string;
    event: SentryEvent;
    issue?: {
      id: string;
      status: string;
      count: number;
      user_count: number;
      first_seen: string;
      last_seen: string;
    };
  };
}

// 错误类型枚举
export enum SentryAlertType {
  NEW_ISSUE = "new_issue",
  ISSUE_SPIKE = "issue_spike",
  REGRESSION = "regression",
  RESOLVED = "resolved",
  ASSIGNED = "assigned",
  UNRESOLVED = "unresolved",
}

// 钉钉消息格式
export interface DingTalkMessage {
  msgtype: string;
  markdown?: {
    title: string;
    text: string;
  };
  text?: {
    content: string;
  };
  actionCard?: {
    title: string;
    text: string;
    hideAvatar?: string;
    btnOrientation?: string;
    singleTitle?: string;
    singleURL?: string;
    btns?: Array<{
      title: string;
      actionURL: string;
    }>;
  };
}
