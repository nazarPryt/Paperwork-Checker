# Available Commands

This document explains all the npm/pnpm scripts available in this project.

## Build & Run Commands

### `pnpm run build`
Compiles TypeScript to JavaScript in the `dist/` folder.

```bash
pnpm run build
```

**When to use:** Before deploying or running in production.

---

### `pnpm start`
Runs the **continuous scheduler** that checks twice daily.

```bash
pnpm start
```

**What it does:**
- Starts the cron scheduler
- Runs checks at scheduled times (9 AM & 6 PM by default)
- Sends Telegram notifications
- Keeps running until you stop it (Ctrl+C)

**When to use:** When running locally on your own computer 24/7.

**Note:** You don't need this for GitHub Actions deployment.

---

### `pnpm run dev`
Same as `pnpm start` but runs from TypeScript directly (no build needed).

```bash
pnpm run dev
```

**When to use:** During development when making changes to the scheduler.

---

## Testing Commands

### `pnpm run check-now` ⭐ **Most Important**
Runs a **single check** and sends Telegram notification.

```bash
pnpm run check-now
```

**What it does:**
1. Opens the website with Puppeteer
2. Enters your practice number
3. Clicks submit
4. Extracts the result
5. **Sends notification to Telegram** ✅
6. Exits

**When to use:**
- Testing if everything works
- Manual checks when you need immediate results
- **This is what GitHub Actions runs** (twice daily automatically)

**Output:**
```
Running paperwork check with notification...
Time: 10/24/2025, 2:30:45 PM
==================================================
[2025-10-24T14:30:45.123Z] Starting paperwork check...
Page loaded successfully
Practice number entered
Submit button clicked
Result extracted: Your paperwork is ready
Screenshot saved: screenshots/success_2025-10-24_14-30-45.png

✅ Check completed successfully and notification sent
Status: Your paperwork is ready
```

You'll also receive a Telegram message with the status!

---

### `pnpm run check-only`
Runs a **single check** WITHOUT sending notification.

```bash
pnpm run check-only
```

**What it does:**
1. Opens the website with Puppeteer
2. Enters your practice number
3. Clicks submit
4. Extracts the result
5. **NO Telegram notification** ❌
6. Prints result to console

**When to use:**
- Debugging CSS selectors
- Testing without spamming Telegram
- Quick local tests

**Output:**
```
--- Check Result ---
{
  "success": true,
  "status": "Your paperwork is ready",
  "message": "Paperwork check completed. Status: Your paperwork is ready",
  "timestamp": "2025-10-24T14:30:45.123Z"
}
```

---

### `pnpm run test-telegram`
Sends a test message to Telegram.

```bash
pnpm run test-telegram
```

**What it does:**
- Tests if your Telegram bot token and chat ID are correct
- Sends "🔔 Test message from Paperwork Checker"

**When to use:**
- First time setup to verify Telegram credentials
- After changing bot token or chat ID

---

### `pnpm run find-selectors`
Opens the website in browser with DevTools to help find CSS selectors.

```bash
pnpm run find-selectors
```

**What it does:**
- Opens Chrome (visible, not headless)
- Opens DevTools automatically
- Navigates to your website
- Lists all input fields, buttons, and result containers
- Stays open for 2 minutes for inspection

**When to use:**
- Initial setup to find correct selectors
- When website structure changes
- When selectors stop working

---

## Command Comparison

| Command | Checks Website | Sends Telegram | Runs Once | Runs Continuously | GitHub Actions Uses |
|---------|---------------|----------------|-----------|-------------------|---------------------|
| `check-now` | ✅ | ✅ | ✅ | ❌ | ✅ **YES** |
| `check-only` | ✅ | ❌ | ✅ | ❌ | ❌ |
| `start` | ✅ | ✅ | ❌ | ✅ | ❌ |
| `dev` | ✅ | ✅ | ❌ | ✅ | ❌ |
| `test-telegram` | ❌ | ✅ | ✅ | ❌ | ❌ |
| `find-selectors` | Opens browser | ❌ | ✅ | ❌ | ❌ |

---

## Typical Workflow

### First Time Setup
```bash
# 1. Install dependencies
pnpm install

# 2. Test Telegram
pnpm run test-telegram

# 3. Find selectors
pnpm run find-selectors
# Update selectors in src/checker.ts

# 4. Test without notification
pnpm run check-only

# 5. Test with notification
pnpm run check-now

# 6. Deploy to GitHub Actions (see DEPLOYMENT.md)
```

### GitHub Actions Deployment
```bash
# GitHub Actions will automatically run:
pnpm run check-now

# Twice daily at 9 AM and 6 PM UTC
# You receive Telegram notifications automatically
```

### Local Continuous Running (Alternative to GitHub Actions)
```bash
# Build first
pnpm run build

# Run scheduler
pnpm start

# Keeps running, checks twice daily
# Press Ctrl+C to stop
```

---

## Quick Reference

**Need immediate check with notification?**
```bash
pnpm run check-now
```

**Testing selectors?**
```bash
pnpm run check-only
```

**Deploying to GitHub?**
- GitHub Actions automatically runs `pnpm run check-now` twice daily
- See [DEPLOYMENT.md](DEPLOYMENT.md)

**Running locally 24/7?**
```bash
pnpm run build
pnpm start
```

---

## Environment Variables

All commands except `find-selectors` require these environment variables:

Required:
- `PRACTICE_NUMBER` - Your practice number
- `TELEGRAM_BOT_TOKEN` - Bot token from @BotFather
- `TELEGRAM_CHAT_ID` - Your Telegram user ID
- `WEBSITE_URL` - Website to check

Optional:
- `SAVE_SCREENSHOT=true` - Force save screenshots even on success
- `SCHEDULE_TIME_1` - First check time (default: `0 9 * * *`)
- `SCHEDULE_TIME_2` - Second check time (default: `0 18 * * *`)

---

## Troubleshooting

**"Missing environment variables"**
→ Create `.env` file with required variables

**"Telegram chat not found"**
→ Run `pnpm run test-telegram` and check credentials

**"Element not found" or timeout errors**
→ Run `pnpm run find-selectors` and update selectors in `src/checker.ts`

**Want to test locally before GitHub deployment?**
→ Run `pnpm run check-now` - this is exactly what GitHub Actions runs

---

## Summary

- **For GitHub Actions:** Use `pnpm run check-now` (configured automatically)
- **For local testing:** Use `pnpm run check-now` (manual trigger)
- **For 24/7 local running:** Use `pnpm start` (continuous scheduler)
- **For debugging:** Use `pnpm run check-only` (no notifications)
