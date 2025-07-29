import { BaseFormatter } from './base';
import { DingTalkMessage } from '../types';

// 回归错误格式化器
export class RegressionFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    const { project, title, issue_url, web_url, timestamp, level, environment } = this.event;
    const { count, user_count, first_seen } = this.issueData?.issue || {};
    
    const envEmoji = this.getEnvironmentEmoji(environment);
    const levelEmoji = this.getLevelEmoji(level);
    const formattedTime = this.formatTimestamp(timestamp);
    
    const markdownText = `
### 🔄 错误回归警告 ${envEmoji}

**项目：** ${project}
**错误级别：** ${levelEmoji} ${level?.toUpperCase() || 'UNKNOWN'}
**环境：** ${environment || '未知'}
**时间：** ${formattedTime}

**回归信息：**
- 📊 累计次数：**${count || 0}** 次
- 👥 影响用户：**${user_count || 0}** 人
- 🕐 首次出现：${first_seen ? new Date(first_seen).toLocaleString('zh-CN') : '未知'}

**错误详情：**
${this.truncateText(title, 120)}

**快速操作：**
- [查看错误页面](${web_url})
- [Sentry 详情](${issue_url})

---
⚠️ **注意！** 这是一个已修复但重新出现的错误，可能需要重新检查修复方案。
    `.trim();

    return {
      msgtype: "markdown",
      markdown: {
        title: `🔄 错误回归: ${project}`,
        text: markdownText,
      },
    };
  }
}