# GitHub Actions Deployment - Summary

## What You Get

✅ **Completely FREE** hosting
✅ **Automatic** - runs twice daily without any intervention
✅ **No server needed** - GitHub runs it for you
✅ **Telegram notifications** - get results instantly
✅ **Error screenshots** - debug issues easily
✅ **Secure** - secrets are encrypted

## How It Works

```
┌─────────────────────────────────────────────────┐
│  GitHub Actions (Cloud)                         │
│                                                  │
│  Every day at 9 AM & 6 PM:                     │
│  1. Start a virtual machine                     │
│  2. Install your code & dependencies            │
│  3. Run the paperwork checker                   │
│  4. Visit your website with Puppeteer          │
│  5. Extract the status                          │
│  6. Send notification to your Telegram         │
│  7. Shut down (you pay nothing)                 │
└─────────────────────────────────────────────────┘
                      ↓
              [Your Telegram]
                 💬 Notification
```

## 3-Minute Setup Checklist

### Before Starting
- [ ] Have Telegram bot token
- [ ] Have Telegram chat ID
- [ ] Code pushed to GitHub

### On GitHub
- [ ] Go to Settings → Secrets and variables → Actions
- [ ] Add secret: `PRACTICE_NUMBER`
- [ ] Add secret: `TELEGRAM_BOT_TOKEN`
- [ ] Add secret: `TELEGRAM_CHAT_ID`
- [ ] Add secret: `WEBSITE_URL`
- [ ] Go to Actions tab → Enable workflows
- [ ] Click "Run workflow" to test

### Verify
- [ ] Check Telegram for test message
- [ ] Check Actions tab - workflow succeeded ✅
- [ ] Wait for scheduled run or run manually

## Files Created

```
.github/
  workflows/
    paperwork-check.yml    ← GitHub Actions workflow
```

This single file is all you need!

## What Happens on Each Run

1. **Starts** - GitHub spins up Ubuntu VM
2. **Installs** - Node.js, pnpm, dependencies, Chrome
3. **Checks** - Opens your website, enters practice number, clicks submit
4. **Extracts** - Reads the status from the result page
5. **Notifies** - Sends message to your Telegram with status
6. **Cleans up** - VM shuts down (0 cost to you)

**Total time per run:** 2-3 minutes
**Cost:** $0.00

## Schedule

Default: 9 AM and 6 PM UTC

To change times, edit `.github/workflows/paperwork-check.yml`:

```yaml
schedule:
  - cron: '0 9 * * *'   # 9 AM UTC
  - cron: '0 18 * * *'  # 6 PM UTC
```

**Convert your timezone:**
- Italy (UTC+2): 9 AM local = `0 7 * * *`
- New York (UTC-5): 9 AM local = `0 14 * * *`
- Moscow (UTC+3): 9 AM local = `0 6 * * *`

## Monitoring

### Check if it's running:
1. Go to **Actions** tab
2. See list of all runs
3. Green ✅ = success, Red ❌ = failed

### Check Telegram:
- You get a message every time it runs
- Success message shows the status
- Failure message shows the error

### Debug failed runs:
1. Click on failed run in Actions tab
2. Expand "Run paperwork check" step
3. Read the error logs
4. Download screenshot artifacts if available

## Limits (Free Tier)

| Item | Limit | Your Usage |
|------|-------|------------|
| Actions minutes/month | 2,000 (private) / Unlimited (public) | ~180/month |
| Storage | 500 MB | ~1 MB |
| Concurrent jobs | 20 | 1 |

You're using less than 10% of free tier limits!

## Troubleshooting

### "Workflow not running"
- Check if Actions are enabled in Settings
- Scheduled workflows need at least one manual run first
- Wait up to 5 minutes after scheduled time

### "Telegram not working"
- Verify secret names are EXACTLY correct (case-sensitive)
- Check you messaged your bot at least once
- Verify chat ID is just the number (no quotes)

### "Website check failing"
- Download error screenshots from Artifacts
- Check if selectors in `src/checker.ts` are correct
- Website might have anti-bot protection

### "Secrets not found"
- Secret names must be EXACTLY: `PRACTICE_NUMBER`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `WEBSITE_URL`
- No typos, correct capitalization
- No extra spaces

## Advantages Over Other Hosting

| Feature | GitHub Actions | Vercel | Railway | Your Computer |
|---------|---------------|---------|---------|---------------|
| Cost | FREE forever | No cron on free | $5/month | Electricity |
| Setup | 5 minutes | Complex | Easy | Easy |
| Puppeteer | ✅ Works | ❌ Hard | ✅ Works | ✅ Works |
| Always on | ✅ Yes | ❌ Cold starts | ✅ Yes | ⚠️ Must leave on |
| Maintenance | ✅ None | ⚠️ Some | ⚠️ Some | ⚠️ Updates |

## Security

✅ Secrets encrypted by GitHub
✅ Secrets never shown in logs
✅ Only you can access secrets
✅ Code runs in isolated VM
✅ VM destroyed after each run

## Next Steps

1. **Test it**: Go to Actions → Run workflow manually
2. **Check Telegram**: Should receive a message
3. **Adjust schedule**: Edit cron times if needed
4. **Forget about it**: It runs automatically forever!

## Support

- **Full guide**: [DEPLOYMENT.md](DEPLOYMENT.md)
- **Secrets setup**: [GITHUB-SECRETS-SETUP.md](GITHUB-SECRETS-SETUP.md)
- **Workflow file**: `.github/workflows/paperwork-check.yml`
- **Test locally first**: `pnpm run check-now`

---

**That's it!** Your paperwork checker is now running in the cloud, completely free, forever. 🎉
