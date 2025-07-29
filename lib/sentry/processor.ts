import { createFormatter } from "./formatters";
import { DingTalkMessage, SentryAlertType, SentryWebhookData } from "./types";

// Sentry 事件处理器
export class SentryProcessor {
  // 根据 webhook 数据判断错误类型
  static determineAlertType(webhookData: SentryWebhookData): string {
    const { action, data } = webhookData;
    const issue = data.issue;

    console.log(issue);
    // 根据 action 和 issue 状态判断类型
    switch (action) {
      case "created":
        return SentryAlertType.NEW_ISSUE;
      default:
        return SentryAlertType.NEW_ISSUE;
    }
  }

  // 处理 webhook 数据并生成钉钉消息
  static processWebhook(webhookData: SentryWebhookData): DingTalkMessage {
    const alertType = this.determineAlertType(webhookData);
    const issueData = webhookData.data;
    const { event } = issueData;

    console.log(`🔍 检测到错误类型: ${alertType}`);

    const formatter = createFormatter(alertType, event, issueData);
    return formatter.formatMessage();
  }

  // 验证 webhook 数据格式
  static validateWebhookData(data: any): data is SentryWebhookData {
    return data && data.data && data.data.event;
  }
}
