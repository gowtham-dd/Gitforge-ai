export interface SlackNotificationPayload {
  title: string;
  message: string;
  actionUrl?: string;
}

export async function sendSlackNotification(payload: SlackNotificationPayload): Promise<boolean> {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl || webhookUrl.trim() === '') {
    console.log(`[Slack Simulated Notification]: ${payload.title} — ${payload.message}`);
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: `⚡ *${payload.title}*\n${payload.message}${payload.actionUrl ? `\n<${payload.actionUrl}|View Details>` : ''}`
      })
    });
    return response.ok;
  } catch (err) {
    return false;
  }
}
