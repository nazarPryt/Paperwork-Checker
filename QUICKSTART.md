# Quick Start Guide

## Deployment Options

- **GitHub Actions** (recommended) - Free, automatic, no server needed → [Full Guide](DEPLOYMENT.md)
- **Local Machine** - Run on your computer (instructions below)

---

## GitHub Actions Setup (Recommended)

### Prerequisites
- GitHub account
- Telegram bot (see Step 1 below)

### Quick Steps
1. Create Telegram bot (Step 1 below)
2. Get your Chat ID (Step 2 below)
3. Push code to GitHub
4. Add 4 secrets in GitHub Settings → [Secret Setup Guide](GITHUB-SECRETS-SETUP.md)
5. Enable GitHub Actions
6. Done! It runs automatically twice daily

**Full instructions:** [DEPLOYMENT.md](DEPLOYMENT.md)

---

## Local Machine Setup

## Step 1: Create Telegram Bot (5 minutes)

1. Open Telegram, search for `@BotFather`
2. Send: `/newbot`
3. Choose a name: `My Paperwork Bot`
4. Choose username: `my_paperwork_bot` (must end with 'bot')
5. Copy the token (looks like: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`)

## Step 2: Get Your Chat ID (2 minutes)

1. Search for `@userinfobot` in Telegram
2. Start chat - it will reply with your ID
3. Copy the number (e.g., `123456789`)

## Step 3: Configure (3 minutes)

Create `.env` file:

```bash
PRACTICE_NUMBER=your_actual_practice_number
TELEGRAM_BOT_TOKEN=paste_your_token_here
TELEGRAM_CHAT_ID=paste_your_chat_id_here
WEBSITE_URL=https://your-paperwork-website.com
SCHEDULE_TIME_1=0 9 * * *
SCHEDULE_TIME_2=0 18 * * *
```

## Step 4: Find Website Selectors (5 minutes)

```bash
pnpm run find-selectors
```

This opens the browser and shows you the CSS selectors. Update them in `src/checker.ts`:

```typescript
// Line ~36: Input field selector
await page.waitForSelector('PUT_YOUR_SELECTOR_HERE');
await page.type('PUT_YOUR_SELECTOR_HERE', practiceNumber);

// Line ~41: Submit button selector
await page.click('PUT_YOUR_BUTTON_SELECTOR_HERE');

// Line ~46: Results container selector
await page.waitForSelector('PUT_YOUR_RESULTS_SELECTOR_HERE');
const resultText = await page.$eval('PUT_YOUR_RESULTS_SELECTOR_HERE', ...);
```

## Step 5: Test (2 minutes)

```bash
# Test Telegram connection
pnpm run test-telegram

# Test full check with notification (this is what GitHub Actions runs)
pnpm run check-now
```

## Step 6: Run (1 minute)

```bash
# Build
pnpm run build

# Start scheduler
pnpm start
```

Done! You'll now get Telegram messages twice daily.

## Example Selectors

If your website has:
- Input with `id="practiceNum"` → Use `#practiceNum`
- Button with `class="submit-btn"` → Use `.submit-btn`
- Results in `div` with `id="result"` → Use `#result`
- Input with `name="practice"` → Use `input[name="practice"]`

## Need Help?

Check the full README.md for detailed instructions and troubleshooting.
