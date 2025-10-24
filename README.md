# Paperwork Checker

Automated paperwork status checker that runs twice daily and sends notifications to Telegram.

## Features

- Automatically checks paperwork status twice daily
- Sends notifications via Telegram
- Configurable schedule
- Takes screenshots for debugging
- TypeScript for type safety
- **Deploy on GitHub Actions for FREE** (recommended)
- Or run locally on your machine

## Quick Start

**Want to deploy to GitHub Actions?**
👉 Skip to [GitHub Actions Deployment Guide](DEPLOYMENT.md) (recommended, completely FREE)

**Want to run locally?**
Continue reading below.

## Prerequisites

- Node.js (v16 or higher) - only for local setup
- pnpm (install with: `npm install -g pnpm`) - only for local setup
- A Telegram account

## Local Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Create a Telegram Bot

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the **Bot Token** you receive

### 3. Get Your Chat ID

1. Search for `@userinfobot` in Telegram
2. Start a chat with it
3. It will send you your **Chat ID**
4. Copy this number

Alternatively:
1. Send a message to your bot
2. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Look for `"chat":{"id":` in the response

### 4. Configure Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` and fill in your details:

```env
PRACTICE_NUMBER=your_practice_number_here
TELEGRAM_BOT_TOKEN=your_bot_token_from_botfather
TELEGRAM_CHAT_ID=your_chat_id_number
WEBSITE_URL=https://your-paperwork-site.com
SCHEDULE_TIME_1=0 9 * * *
SCHEDULE_TIME_2=0 18 * * *
```

### 5. Update Website Selectors

Open `src/checker.ts` and update the CSS selectors to match your website:

```typescript
// Find the correct selectors by:
// 1. Opening your website in browser
// 2. Right-click on the input field -> Inspect
// 3. Note the id, class, or name attribute

// Update these lines:
await page.waitForSelector('input[name="practice"]'); // Change 'name="practice"'
await page.type('input[name="practice"]', practiceNumber);
await page.click('button[type="submit"]'); // Change to match your button
await page.waitForSelector('.result-container'); // Change to match results
```

## Usage

### Test the Telegram Connection

```bash
pnpm run test-telegram
```

This will send a test message to your Telegram.

### Test Manual Check with Notification

```bash
pnpm run check-now
```

This performs a single paperwork check and sends the result to Telegram. **This is what GitHub Actions uses.**

### Test Checker Only (no notification)

```bash
pnpm run check-only
```

This runs the checker without sending a Telegram notification. Useful for debugging selectors.

### Start the Scheduler

```bash
pnpm run build
pnpm start
```

The scheduler will now run continuously and check twice daily according to your schedule.

### Run in Development Mode

```bash
pnpm run dev
```

## Schedule Configuration

The schedule uses cron syntax: `minute hour day month weekday`

Examples:
- `0 9 * * *` - Every day at 9:00 AM
- `30 18 * * *` - Every day at 6:30 PM
- `0 */6 * * *` - Every 6 hours
- `0 9 * * 1-5` - Every weekday at 9:00 AM

## Running as a Background Service

### On Windows (using PM2)

1. Install PM2:
```bash
pnpm add -g pm2
```

2. Start the service:
```bash
pnpm run build
pm2 start dist/index.js --name paperwork-checker
pm2 save
pm2 startup
```

### On Linux/Mac (using systemd)

Create a service file `/etc/systemd/system/paperwork-checker.service`:

```ini
[Unit]
Description=Paperwork Checker
After=network.target

[Service]
Type=simple
User=your_username
WorkingDirectory=/path/to/paperwork-checker
ExecStart=/usr/bin/node /path/to/paperwork-checker/dist/index.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl enable paperwork-checker
sudo systemctl start paperwork-checker
```

## Troubleshooting

### Screenshots for Debugging

Screenshots are automatically saved in the `screenshots/` folder with human-readable names:
- Success: `success_2025-10-24_14-30-45.png`
- Errors: `error_2025-10-24_14-30-45.png`

You can easily see when each screenshot was taken from the filename.

### Common Issues

1. **Telegram not sending**: Verify bot token and chat ID
2. **Website not loading**: Check WEBSITE_URL in .env
3. **Can't find elements**: Update selectors in checker.ts
4. **Puppeteer errors**: May need to install Chromium dependencies

### Logs

Check console output for detailed logs of what's happening during each check.

## Project Structure

```
paperwork-checker/
├── src/
│   ├── index.ts            # Main scheduler (pnpm start)
│   ├── check-and-notify.ts # Single check with notification (pnpm check-now)
│   ├── checker.ts          # Paperwork checking logic only
│   ├── telegram.ts         # Telegram notification service
│   └── find-selectors.ts   # Helper to find CSS selectors
├── screenshots/            # Debug screenshots (not in git)
├── dist/                   # Compiled JavaScript (after build)
├── .env                    # Your configuration (not in git)
├── .env.example            # Example configuration
├── package.json            # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

## License

ISC
