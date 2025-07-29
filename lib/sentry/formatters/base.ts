import { SentryEvent, DingTalkMessage } from '../types';

// 基础格式化器抽象类
export abstract class BaseFormatter {
  protected event: SentryEvent;
  protected issueData?: any;

  constructor(event: SentryEvent, issueData?: any) {
    this.event = event;
    this.issueData = issueData;
  }

  // 抽象方法，子类必须实现
  abstract formatMessage(): DingTalkMessage;

  // 通用工具方法
  protected formatTimestamp(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleString('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  protected getEnvironmentEmoji(env?: string): string {
    switch (env?.toLowerCase()) {
      case 'production':
      case 'prod':
        return '🔴';
      case 'staging':
      case 'stage':
        return '🟡';
      case 'development':
      case 'dev':
        return '🟢';
      default:
        return '⚪';
    }
  }

  protected getLevelEmoji(level?: string): string {
    switch (level?.toLowerCase()) {
      case 'fatal':
        return '💀';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      case 'debug':
        return '🐛';
      default:
        return '📝';
    }
  }

  protected truncateText(text: string, maxLength: number = 100): string {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  }
}