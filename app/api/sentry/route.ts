import axios from "axios";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { SentryProcessor } from "../../../lib/sentry/processor";
import { SentryWebhookData } from "../../../lib/sentry/types";

export async function GET() {
  return NextResponse.json(
    { message: "Sucesss request Sentry webhook" },
    { status: 200 }
  );
}
// 生成钉钉加签
function generateDingTalkSign(secret: string, timestamp: number): string {
  const stringToSign = `${timestamp}\n${secret}`;
  const sign = crypto
    .createHmac("sha256", secret)
    .update(stringToSign)
    .digest("base64");
  return encodeURIComponent(sign);
}

export async function POST(req: NextRequest) {
  try {
    const body: SentryWebhookData = await req.json();

    // 验证 webhook 数据格式
    if (!SentryProcessor.validateWebhookData(body)) {
      console.error("❌ 无效的 Sentry webhook 数据格式");
      return NextResponse.json(
        { error: "Invalid webhook data format" },
        { status: 400 }
      );
    }

    // Ensure the DingTalk webhook URL and secret are configured
    const dingtalkWebhookUrl = process.env.DINGTALK_WEBHOOK_URL!;
    const dingtalkSecret = process.env.DINGTALK_SECRET;

    // 使用新的处理器生成钉钉消息
    const dingtalkPayload = SentryProcessor.processWebhook(body);

    console.log("📝 生成的钉钉消息:", JSON.stringify(dingtalkPayload, null, 2));

    // 构建最终的请求URL（包含加签参数）
    let finalWebhookUrl = dingtalkWebhookUrl;

    if (dingtalkSecret) {
      // 生成时间戳和签名
      const currentTimestamp = Date.now();
      const sign = generateDingTalkSign(dingtalkSecret, currentTimestamp);

      // 添加时间戳和签名参数
      const separator = dingtalkWebhookUrl.includes("?") ? "&" : "?";
      finalWebhookUrl = `${dingtalkWebhookUrl}${separator}timestamp=${currentTimestamp}&sign=${sign}`;

      console.log("🔐 Using signed request with timestamp:", currentTimestamp);
    } else {
      console.log(
        "⚠️ No DingTalk secret configured, sending without signature"
      );
    }

    // Send the notification to DingTalk
    console.log(
      "📤 Sending to DingTalk:",
      JSON.stringify(dingtalkPayload, null, 2)
    );
    const response = await axios.post(finalWebhookUrl, dingtalkPayload);
    const data = response.data;
    if (data.errcode) {
      return NextResponse.json(data, { status: 500 });
    }
    return NextResponse.json({
      success: true,
      alertType: SentryProcessor.determineAlertType(body),
      message: dingtalkPayload.markdown?.text || dingtalkPayload.text?.content,
    });
  } catch (error) {
    console.error("Error processing Sentry webhook:", error);
    return NextResponse.json(
      { error: "Failed to process webhook" },
      { status: 500 }
    );
  }
}
