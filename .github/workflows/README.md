# GitHub Actions Workflow

This directory contains the GitHub Actions workflow configuration.

## File: `paperwork-check.yml`

This workflow automatically runs your paperwork checker twice daily.

### What it does:

1. **Triggers** - Runs on schedule (9 AM & 6 PM UTC) or manually
2. **Sets up environment** - Ubuntu VM with Node.js and pnpm
3. **Installs dependencies** - All npm packages and Chrome
4. **Runs checker** - Executes `pnpm run check-now`
5. **Sends notification** - Your Telegram receives the result
6. **Saves screenshots** - On failure, uploads screenshots as artifacts

### Schedule Configuration

```yaml
schedule:
  - cron: '0 9 * * *'   # 9:00 AM UTC
  - cron: '0 18 * * *'  # 6:00 PM UTC
```

### Required Secrets

Set these in: **Settings → Secrets and variables → Actions**

- `PRACTICE_NUMBER` - Your practice number
- `TELEGRAM_BOT_TOKEN` - Bot token from @BotFather
- `TELEGRAM_CHAT_ID` - Your Telegram user ID
- `WEBSITE_URL` - Website to check

### Manual Trigger

1. Go to **Actions** tab
2. Click **"Paperwork Checker"**
3. Click **"Run workflow"**

### Monitoring

- Check **Actions** tab for run history
- Check Telegram for notifications
- Download screenshot artifacts if workflow fails

For full setup instructions, see [DEPLOYMENT.md](../../DEPLOYMENT.md)
