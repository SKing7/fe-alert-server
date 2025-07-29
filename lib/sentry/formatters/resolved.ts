import { BaseFormatter } from './base';
import { DingTalkMessage } from '../types';

// 错误解决格式化器
export class ResolvedFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    const { project, title, issue_url, web_url, timestamp, environment } = this.event;
    const { count, user_count } = this.issueData?.issue || {};
    
    const envEmoji = this.getEnvironmentEmoji(environment);
    const formattedTime = this.formatTimestamp(timestamp);
    
    const markdownText = `
### ✅ 错误已解决 ${envEmoji}

**项目：** ${project}
**环境：** ${environment || '未知'}
**解决时间：** ${formattedTime}

**解决统计：**
- 📊 总错误次数：**${count || 0}** 次
- 👥 影响用户数：**${user_count || 0}** 人

**错误详情：**
${this.truncateText(title, 150)}

**相关链接：**
- [查看页面](${web_url})
- [Sentry 详情](${issue_url})

---
🎉 太好了！这个错误已经被成功解决。
    `.trim();

    return {
      msgtype: "markdown",
      markdown: {
        title: `✅ 错误已解决: ${project}`,
        text: markdownText,
      },
    };
  }
}