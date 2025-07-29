import { BaseFormatter } from './base';
import { DingTalkMessage } from '../types';

// 错误激增格式化器
export class IssueSpikeFormatter extends BaseFormatter {
  formatMessage(): DingTalkMessage {
    const { project, title, issue_url, web_url, timestamp, level, environment } = this.event;
    const { count, user_count, first_seen, last_seen } = this.issueData?.issue || {};
    
    const envEmoji = this.getEnvironmentEmoji(environment);
    const levelEmoji = this.getLevelEmoji(level);
    const formattedTime = this.formatTimestamp(timestamp);
    
    // 计算错误频率
    const firstSeenTime = new Date(first_seen).getTime();
    const lastSeenTime = new Date(last_seen).getTime();
    const timeSpan = (lastSeenTime - firstSeenTime) / (1000 * 60); // 分钟
    const frequency = timeSpan > 0 ? (count / timeSpan).toFixed(2) : '0';
    
    const markdownText = `
### 📈 错误激增警告 ${envEmoji}

**项目：** ${project}
**错误级别：** ${levelEmoji} ${level?.toUpperCase() || 'UNKNOWN'}
**环境：** ${environment || '未知'}
**时间：** ${formattedTime}

**激增统计：**
- 📊 错误次数：**${count || 0}** 次
- 👥 影响用户：**${user_count || 0}** 人
- ⚡ 错误频率：**${frequency}** 次/分钟
- 🕐 首次出现：${first_seen ? new Date(first_seen).toLocaleString('zh-CN') : '未知'}
- 🕐 最近出现：${last_seen ? new Date(last_seen).toLocaleString('zh-CN') : '未知'}

**错误详情：**
${this.truncateText(title, 120)}

**快速操作：**
- [查看错误页面](${web_url})
- [Sentry 详情](${issue_url})

---
🚨 **紧急！** 错误数量异常增长，请立即检查！
    `.trim();

    return {
      msgtype: "markdown",
      markdown: {
        title: `📈 错误激增: ${project}`,
        text: markdownText,
      },
    };
  }
}