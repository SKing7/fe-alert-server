import { DingTalkMessage } from "../types";
import { BaseFormatter } from "./base";

// 新错误格式化器
export class NewIssueFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    const {
      title,
      message,
      web_url,
      timestamp,
      level,
      location,
      environment,
      release,
    } = this.event;

    const formattedTime = this.formatTimestamp(timestamp);
    const { triggered_rule } = this.issueData;

    const markdownText = `
# 新错误告警

**触发规则：** ${triggered_rule}  
**错误级别：** ${level?.toUpperCase() || "UNKNOWN"}  
**版本：** ${release || "未知"}  
**环境：** ${environment || "未知"}  
**时间：** ${formattedTime}  

## 错误详情
${this.truncateText(message, 150)}

${this.truncateText(title, 150)}

## 错误位置

\`\`\`${location}\`\`\`

## 快速操作
- [查看错误页面](${web_url})

---
**这是一个新发现的错误，请及时处理！**
    `.trim();

    return {
      msgtype: "markdown",
      markdown: {
        title: `新错误: ${this.truncateText(title, 50)}`,
        text: markdownText,
      },
    };
  }
}
