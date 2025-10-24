# Paperwork Checker

Automated paperwork status checker that runs twice daily and sends notifications to Telegram.

## Features

- ✅ Automatically checks paperwork status twice daily
- ✅ Sends notifications via Telegram
- ✅ **Deploy on GitHub Actions**
- ✅ Or run locally on your machine
- ✅ Human-readable screenshot names with timestamps
- ✅ TypeScript for type safety

---

## Quick Start

### Option 1: GitHub Actions

**Perfect for:** Always-on automation without running your own server.

1. **Create Telegram Bot**
   - Open Telegram, search `@BotFather`
   - Send `/newbot` and follow instructions
   - Save your bot token

2. **Get Your Chat ID**
   - Search `@userinfobot` in Telegram
   - Send any message, copy the number

3. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/paperwork-checker.git
   git push -u origin main
   ```

4. **Add GitHub Secrets**
   - Go to: **Settings → Secrets and variables → Actions**
   - Click **"New repository secret"** for each:
     - `PRACTICE_NUMBER` = Your practice number
     - `TELEGRAM_BOT_TOKEN` = Bot token from BotFather
     - `TELEGRAM_CHAT_ID` = Your chat ID (just the number)
     - `WEBSITE_URL` = Website to check

5. **Enable & Test**
   - Go to **Actions** tab → Click "Paperwork Checker"
   - Click **"Run workflow"** → Check your Telegram!

**Schedule:** Runs at 9 AM and 6 PM UTC by default.

**To change times:** Edit `.github/workflows/paperwork-check.yml` cron schedule.


---

### Option 2: Run Locally

**Perfect for:** Running on your own computer.

#### Setup

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Create Telegram Bot** (same as above)

3. **Configure `.env`**
   ```bash
   cp .env.example .env
   ```

   Edit `.env`:
   ```env
   PRACTICE_NUMBER=your_practice_number
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   WEBSITE_URL=https://your-website.com
   SCHEDULE_TIME_1=0 9 * * *
   SCHEDULE_TIME_2=0 18 * * *
   ```

4. **Find & Update CSS Selectors**

   Run helper script:
   ```bash
   pnpm run find-selectors
   ```

   Then update `src/checker.ts` with correct selectors:
   ```typescript
   await page.waitForSelector('#your-input-id')
   await page.type('#your-input-id', practiceNumber)
   await page.click('#your-submit-button')
   await page.waitForSelector('.your-result-class')
   ```

5. **Test**
   ```bash
   # Test Telegram connection
   pnpm run test-telegram

   # Test full check with notification
   pnpm run check-now
   ```

6. **Run**
   ```bash
   pnpm run build
   pnpm start
   ```

---

## Available Commands

| Command | Description |
|---------|-------------|
| `pnpm run check-now` | Single check + Telegram notification (GitHub Actions uses this) |
| `pnpm run check-only` | Single check without notification (for debugging) |
| `pnpm run test-telegram` | Test Telegram connection |
| `pnpm run find-selectors` | Open browser to help find CSS selectors |
| `pnpm start` | Start continuous scheduler (local only) |
| `pnpm run build` | Build TypeScript to JavaScript |

---

## GitHub Actions Configuration

### Change Schedule

Edit `.github/workflows/paperwork-check.yml`:

```yaml
schedule:
  - cron: '0 9 * * *'   # 9 AM UTC
  - cron: '0 18 * * *'  # 6 PM UTC
```

**Time Zone Conversions:**
- Italy (UTC+2): 9 AM local = `0 7 * * *`
- New York (UTC-5): 9 AM local = `0 14 * * *`
- Use: https://crontab.guru/

### Monitor Runs

- **Actions tab** → See all runs (green ✅ = success, red ❌ = failed)
- **Telegram** → Receive notifications for each check
- **Artifacts** → Download error screenshots if workflow fails

---

## Running Locally 24/7

### Windows (PM2)

```bash
pnpm add -g pm2
pnpm run build
pm2 start dist/index.js --name paperwork-checker
pm2 save
pm2 startup
```

### Linux/Mac (systemd)

Create `/etc/systemd/system/paperwork-checker.service`:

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

```bash
sudo systemctl enable paperwork-checker
sudo systemctl start paperwork-checker
```

---

## Troubleshooting

### GitHub Actions Not Running

- ✓ Check if Actions are enabled: **Settings → Actions**
- ✓ Verify secrets are set correctly (names are case-sensitive)
- ✓ Check that you've messaged your bot at least once
- ✓ Wait up to 5 minutes after scheduled time

### Telegram Not Working

- ✓ Verify bot token and chat ID in secrets/`.env`
- ✓ Check secret names: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
- ✓ Start a conversation with your bot first
- ✓ Chat ID should be just the number (no quotes)

### Website Check Failing

- ✓ Run `pnpm run find-selectors` to verify selectors
- ✓ Update selectors in `src/checker.ts`
- ✓ Check screenshots in `screenshots/` folder
- ✓ Download error screenshots from GitHub Actions artifacts

### Screenshots

Error screenshots are saved automatically in `screenshots/` folder:
- Format: `error_2025-10-24_14-30-45.png`
- Easy to see when the error occurred
- In GitHub Actions: Download from **Artifacts** section

---

## How It Works

### GitHub Actions Flow

```
Every day at 9 AM & 6 PM UTC:
  1. GitHub spins up Ubuntu VM
  2. Installs Node.js, pnpm, dependencies, Chrome
  3. Runs: pnpm run check-now
     → Opens website with Puppeteer
     → Enters practice number
     → Clicks submit
     → Extracts status
     → Sends Telegram notification
  4. Saves error screenshots if failed
  5. VM shuts down (cost: $0)
```

### Local Flow

```
pnpm start:
  1. Starts cron scheduler
  2. Waits for scheduled time
  3. Runs check + sends notification
  4. Repeats daily
```

---

## Project Structure

```
paperwork-checker/
├── .github/workflows/
│   └── paperwork-check.yml    # GitHub Actions workflow
├── src/
│   ├── check-and-notify.ts    # Single check with notification
│   ├── checker.ts              # Paperwork checking logic
│   ├── telegram.ts             # Telegram service
│   ├── index.ts                # Continuous scheduler
│   └── find-selectors.ts       # Helper script
├── screenshots/                # Auto-generated (gitignored)
├── .env                        # Your config (gitignored)
├── .env.example                # Config template
└── package.json
```

---

## Environment Variables

**Required:**
- `PRACTICE_NUMBER` - Your practice number
- `TELEGRAM_BOT_TOKEN` - From @BotFather
- `TELEGRAM_CHAT_ID` - From @userinfobot
- `WEBSITE_URL` - Website to check

**Optional:**
- `SCHEDULE_TIME_1` - First check time (default: `0 9 * * *`)
- `SCHEDULE_TIME_2` - Second check time (default: `0 18 * * *`)

---

## Security

- Never commit `.env` file (it's in `.gitignore`)
- Use GitHub Secrets for credentials (encrypted)
- Secrets are not visible in workflow logs
- Screenshots folder is gitignored


---

## License

ISC
