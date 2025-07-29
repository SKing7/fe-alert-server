import { DingTalkMessage } from "../types";
import { BaseFormatter } from "./base";

// 新错误格式化器
export class NewIssueFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    const {
      title,
      issue_url,
      web_url,
      timestamp,
      level,
      location,
      environment,
      release,
    } = this.event;

    const envEmoji = this.getEnvironmentEmoji(environment);
    const levelEmoji = this.getLevelEmoji(level);
    const formattedTime = this.formatTimestamp(timestamp);
    const { triggered_rule } = this.issueData;

    const markdownText = `
### 紧急程度: ${envEmoji}

**触发规则：** ${triggered_rule}
**错误级别：** ${levelEmoji} ${level?.toUpperCase() || "UNKNOWN"}
**Version：** ${release || "未知"}
**环境：** ${environment || "未知"}
**时间：** ${formattedTime}

**错误详情：**
${this.truncateText(title, 150)}

**Location：** ${location}
**错误页面：** [查看页面](${web_url})
**详细信息：** [在 Sentry 中查看](${issue_url})

---
⚡ 这是一个新发现的错误，请及时处理！
    `.trim();

    return {
      msgtype: "markdown",
      markdown: {
        title: "[New Error]" + title,
        text: markdownText,
      },
    };
  }
}
