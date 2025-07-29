// 导出所有格式化器
export { BaseFormatter } from "./base";
export { IssueSpikeFormatter } from "./issueSpike";
export { NewIssueFormatter } from "./newIssue";
export { RegressionFormatter } from "./regression";
export { ResolvedFormatter } from "./resolved";

// 格式化器工厂
import { DingTalkMessage, SentryAlertType, SentryEvent } from "../types";
import { BaseFormatter } from "./base";
import { IssueSpikeFormatter } from "./issueSpike";
import { NewIssueFormatter } from "./newIssue";
import { RegressionFormatter } from "./regression";
import { ResolvedFormatter } from "./resolved";

// 默认格式化器（用于未知类型）
class DefaultFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    const {
      project,
      title,
      issue_url,
      web_url,
      timestamp,
      level,
      environment,
    } = this.event;

    const envEmoji = this.getEnvironmentEmoji(environment);
    const levelEmoji = this.getLevelEmoji(level);
    const formattedTime = this.formatTimestamp(timestamp);

    const markdownText = `
### 📝 Sentry 通知 ${envEmoji}

**项目：** ${project}
**错误级别：** ${levelEmoji} ${level?.toUpperCase() || "UNKNOWN"}
**环境：** ${environment || "未知"}
**时间：** ${formattedTime}

**错误详情：**
${this.truncateText(title, 150)}

**相关链接：**
- [查看页面](${web_url})
- [Sentry 详情](${issue_url})
    `.trim();

    return {
      msgtype: "markdown",
      markdown: {
        title: `📝 Sentry: ${project}`,
        text: markdownText,
      },
    };
  }
}

// 格式化器工厂函数
export function createFormatter(
  alertType: string,
  event: SentryEvent,
  issueData?: any
): BaseFormatter {
  switch (alertType) {
    case SentryAlertType.NEW_ISSUE:
      return new NewIssueFormatter(event, issueData);
    case SentryAlertType.ISSUE_SPIKE:
      return new IssueSpikeFormatter(event, issueData);
    case SentryAlertType.REGRESSION:
      return new RegressionFormatter(event, issueData);
    case SentryAlertType.RESOLVED:
      return new ResolvedFormatter(event, issueData);
    default:
      return new DefaultFormatter(event, issueData);
  }
}
