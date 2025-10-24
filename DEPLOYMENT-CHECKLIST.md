# GitHub Actions Deployment Checklist

Follow this checklist step-by-step to deploy your paperwork checker.

## ✅ Pre-Deployment (Complete these first)

- [ ] **Telegram Bot Created**
  - Open Telegram, search `@BotFather`
  - Send `/newbot` and follow instructions
  - **Save your bot token** (looks like: `1234567890:ABC...`)

- [ ] **Telegram Chat ID Obtained**
  - Search `@userinfobot` in Telegram
  - Send any message
  - **Save the number** it replies with (e.g., `123456789`)

- [ ] **Test Bot Locally**
  - Create `.env` file with your credentials
  - Run: `pnpm run test-telegram`
  - Verify you receive a test message

- [ ] **Test Checker Locally**
  - Run: `pnpm run check-now`
  - Verify it works and sends correct result

## ✅ GitHub Setup

- [ ] **Create GitHub Repository**
  ```bash
  git init
  git add .
  git commit -m "Initial commit: Paperwork checker"
  git branch -M main
  git remote add origin https://github.com/YOUR_USERNAME/paperwork-checker.git
  git push -u origin main
  ```

- [ ] **Add GitHub Secrets**
  1. Go to your repo on GitHub
  2. Click **Settings** → **Secrets and variables** → **Actions**
  3. Click **"New repository secret"** for each:

  - [ ] `PRACTICE_NUMBER` = `your_practice_number`
  - [ ] `TELEGRAM_BOT_TOKEN` = `your_bot_token_from_botfather`
  - [ ] `TELEGRAM_CHAT_ID` = `your_chat_id_number`
  - [ ] `WEBSITE_URL` = `https://your-website.com`

- [ ] **Enable GitHub Actions**
  - Go to **Actions** tab
  - Click "I understand my workflows, go ahead and enable them"

## ✅ First Test

- [ ] **Manual Workflow Run**
  - Go to **Actions** tab
  - Click **"Paperwork Checker"** workflow
  - Click **"Run workflow"** dropdown (right side)
  - Click green **"Run workflow"** button

- [ ] **Monitor the Run**
  - Click on the running workflow
  - Watch the steps execute
  - All steps should show green checkmarks ✅

- [ ] **Verify Telegram**
  - Check your Telegram
  - You should receive a notification
  - It should show your paperwork status

## ✅ Schedule Adjustment (Optional)

Default schedule: 9 AM and 6 PM UTC

- [ ] **Calculate Your Local Time in UTC**
  - Current timezone: _________
  - Desired local time: _________
  - UTC equivalent: _________
  - Use: https://www.worldtimebuddy.com/

- [ ] **Update Schedule**
  - Edit: `.github/workflows/paperwork-check.yml`
  - Change cron times to your desired UTC times
  - Commit and push changes
  ```bash
  git add .github/workflows/paperwork-check.yml
  git commit -m "Update schedule times"
  git push
  ```

## ✅ Monitoring Setup

- [ ] **Bookmark Actions Page**
  - `https://github.com/YOUR_USERNAME/paperwork-checker/actions`

- [ ] **Enable Email Notifications (Optional)**
  - Go to **Settings** → **Notifications**
  - Enable "Send notifications for failed workflows"

- [ ] **Test Error Handling**
  - Temporarily change `PRACTICE_NUMBER` secret to wrong value
  - Run workflow manually
  - Verify you get error notification in Telegram
  - Change `PRACTICE_NUMBER` back to correct value

## ✅ Final Verification

- [ ] **Wait for Scheduled Run**
  - Wait for next scheduled time (9 AM or 6 PM UTC)
  - Verify workflow runs automatically
  - Check Telegram for notification

- [ ] **Verify History**
  - Go to **Actions** tab
  - See list of all runs
  - Verify they're succeeding

## ✅ Cleanup

- [ ] **Remove Local .env File**
  - Delete `.env` from your computer (not needed anymore)
  - Verify it's in `.gitignore`

- [ ] **Update Documentation** (if you changed anything)
  - Update README with your specific selectors
  - Document any customizations

## 🎉 Success Criteria

Your deployment is successful when:

✅ Workflow runs automatically twice daily
✅ You receive Telegram notifications
✅ Notifications show correct paperwork status
✅ No errors in Actions tab
✅ Screenshots saved on failures

## 📊 Maintenance

### Weekly
- [ ] Check Actions tab for any failures
- [ ] Verify Telegram notifications are still working

### Monthly
- [ ] Review workflow run history
- [ ] Check if website structure changed
- [ ] Update selectors if needed

### When Needed
- [ ] Update schedule if timezone changes
- [ ] Update selectors if website changes
- [ ] Rotate bot token if compromised

## 🆘 Troubleshooting

### Workflow not running
→ Check: Actions enabled, at least one manual run completed

### Telegram not working
→ Check: Secret names match exactly, chat ID correct, messaged bot

### Website check failing
→ Check: Selectors in `src/checker.ts`, download error screenshots

### Getting errors
→ Check: Actions logs, Telegram error messages, screenshots

## 📚 Resources

- **Full Guide**: [DEPLOYMENT.md](DEPLOYMENT.md)
- **Secrets Setup**: [GITHUB-SECRETS-SETUP.md](GITHUB-SECRETS-SETUP.md)
- **Quick Summary**: [GITHUB-ACTIONS-SUMMARY.md](GITHUB-ACTIONS-SUMMARY.md)
- **Cron Helper**: https://crontab.guru/

---

## Notes

Write any notes or issues here:

```
Date: _____________
Issue: ___________________________________________
Solution: _________________________________________

Date: _____________
Issue: ___________________________________________
Solution: _________________________________________
```

---

**Completed?** Cross out this checklist and archive it! Your paperwork checker is now running in the cloud! 🚀
