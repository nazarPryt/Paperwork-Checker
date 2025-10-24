# GitHub Actions Deployment Guide

This guide will help you deploy your paperwork checker to run automatically on GitHub Actions.

## Prerequisites

- GitHub account
- Your paperwork checker code in a GitHub repository

## Step-by-Step Deployment

### 1. Push Your Code to GitHub

If you haven't already, initialize git and push to GitHub:

```bash
git add .
git commit -m "Initial commit - paperwork checker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/paperwork-checker.git
git push -u origin main
```

### 2. Set Up GitHub Secrets

GitHub Secrets keep your sensitive information secure.

1. Go to your repository on GitHub
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add each of the following secrets:

| Secret Name | Value | Example |
|------------|-------|---------|
| `PRACTICE_NUMBER` | Your practice number | `12345` |
| `TELEGRAM_BOT_TOKEN` | Your Telegram bot token from BotFather | `1234567890:ABCdef...` |
| `TELEGRAM_CHAT_ID` | Your Telegram chat ID | `123456789` |
| `WEBSITE_URL` | The website URL to check | `https://example.com` |

**How to add a secret:**
- Click "New repository secret"
- Enter the name (e.g., `PRACTICE_NUMBER`)
- Enter the value
- Click "Add secret"
- Repeat for all 4 secrets

### 3. Adjust Schedule (Optional)

The workflow runs at:
- 9:00 AM UTC (default)
- 6:00 PM UTC (default)

**To change the schedule:**

Edit `.github/workflows/paperwork-check.yml`:

```yaml
on:
  schedule:
    # Times are in UTC. Convert your local time to UTC
    - cron: '0 9 * * *'   # 9 AM UTC
    - cron: '0 18 * * *'  # 6 PM UTC
```

**Time Zone Conversion Examples:**
- **UTC+2 (e.g., Italy)**: 9 AM local = 7 AM UTC → `0 7 * * *`
- **UTC+3 (e.g., Moscow)**: 9 AM local = 6 AM UTC → `0 6 * * *`
- **UTC-5 (e.g., New York)**: 9 AM local = 2 PM UTC → `0 14 * * *`

Use [crontab.guru](https://crontab.guru/) to help create cron expressions.

### 4. Enable GitHub Actions

1. Go to your repository on GitHub
2. Click the **Actions** tab
3. If prompted, click **"I understand my workflows, go ahead and enable them"**

### 5. Test the Workflow

**Manual Test:**
1. Go to **Actions** tab
2. Click on **"Paperwork Checker"** workflow
3. Click **"Run workflow"** dropdown
4. Click **"Run workflow"** button
5. Watch it run and check for any errors

### 6. Monitor Results

**Check Run History:**
- Go to **Actions** tab
- Click on any workflow run to see logs
- Green checkmark ✅ = Success
- Red X ❌ = Failed (click to see error logs)

**Check Telegram:**
- You should receive notifications in Telegram when the workflow runs
- Both success and failure messages will be sent

### 7. View Error Screenshots (if needed)

If a workflow fails:
1. Click on the failed run in the Actions tab
2. Scroll to the bottom
3. Look for **"Artifacts"** section
4. Download the screenshots to see what went wrong

## Important Notes

### GitHub Actions Limits

**Free tier:**
- 2,000 minutes/month for private repos
- Unlimited for public repos
- Your workflow uses ~2-3 minutes per run
- 2 runs/day = ~180 minutes/month (well within limits)

### Make Repository Private

If your code contains sensitive information:
1. Go to **Settings** → **General**
2. Scroll to **Danger Zone**
3. Click **"Change visibility"** → **"Make private"**

**Note:** Private repos have limited Actions minutes, but you'll still have plenty.

### Timezone Considerations

- GitHub Actions uses **UTC timezone**
- Always convert your local time to UTC
- Consider daylight saving time changes in your region

### Troubleshooting

**Workflow doesn't run:**
- Make sure GitHub Actions is enabled in Settings → Actions
- Check if the cron schedule is correct
- Repository must have at least one workflow run to start scheduled runs

**Telegram not working:**
- Verify secrets are set correctly (names are case-sensitive)
- Check TELEGRAM_CHAT_ID is just the number (no quotes)
- Make sure you've messaged your bot at least once

**Website scraping fails:**
- Check if selectors in `src/checker.ts` are correct
- Download error screenshots from workflow artifacts
- The website might have anti-bot protection

**Puppeteer errors:**
- The workflow installs all necessary Chrome dependencies
- If issues persist, check the logs in Actions tab

## Advanced: Multiple Schedules

Want to run more than twice daily? Add more cron schedules:

```yaml
on:
  schedule:
    - cron: '0 6 * * *'   # 6 AM
    - cron: '0 12 * * *'  # 12 PM
    - cron: '0 18 * * *'  # 6 PM
    - cron: '0 22 * * *'  # 10 PM
```

## Stopping the Checker

**Temporarily disable:**
1. Go to **Actions** → **Paperwork Checker**
2. Click **"..."** (three dots)
3. Click **"Disable workflow"**

**Permanently stop:**
- Delete the `.github/workflows/paperwork-check.yml` file
- Or delete the entire repository

## Cost

**Completely FREE** as long as you stay within GitHub's limits:
- Public repo: Unlimited Actions
- Private repo: 2,000 minutes/month (enough for 2 checks/day)

## Security

- Never commit `.env` file to Git
- Always use GitHub Secrets for sensitive data
- Secrets are encrypted and only visible to you
- Secrets are not shown in workflow logs

## Need Help?

- Check workflow logs in the Actions tab
- Error screenshots are saved as artifacts
- Telegram notifications show error messages
- Review console output in the workflow logs
