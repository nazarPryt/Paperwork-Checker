# GitHub Secrets Setup - Quick Reference

This is a visual guide for setting up GitHub Secrets for your paperwork checker.

## Step 1: Navigate to Secrets

1. Go to your repository: `https://github.com/YOUR_USERNAME/paperwork-checker`
2. Click **Settings** (top menu)
3. In left sidebar, click **Secrets and variables** → **Actions**

## Step 2: Add Secrets

Click **"New repository secret"** button (green button, top right)

### Add These 4 Secrets:

#### Secret 1: PRACTICE_NUMBER
```
Name: PRACTICE_NUMBER
Secret: your_actual_practice_number
```
Example: `12345` or `ABC123`

---

#### Secret 2: TELEGRAM_BOT_TOKEN
```
Name: TELEGRAM_BOT_TOKEN
Secret: paste_token_from_botfather
```
Example: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz-123456`

**Where to get it:**
- Open Telegram
- Search for `@BotFather`
- Find the token from when you created your bot
- If lost, send `/token` to BotFather

---

#### Secret 3: TELEGRAM_CHAT_ID
```
Name: TELEGRAM_CHAT_ID
Secret: your_telegram_user_id
```
Example: `123456789` (just the number, no quotes)

**Where to get it:**
- Open Telegram
- Search for `@userinfobot`
- Send any message
- Copy the number it sends back

---

#### Secret 4: WEBSITE_URL
```
Name: WEBSITE_URL
Secret: https://your-paperwork-website.com
```
Example: `https://example.com/check-status`

---

## Step 3: Verify

After adding all 4 secrets, you should see:
```
PRACTICE_NUMBER          Updated X minutes ago
TELEGRAM_BOT_TOKEN       Updated X minutes ago
TELEGRAM_CHAT_ID         Updated X minutes ago
WEBSITE_URL              Updated X minutes ago
```

## Step 4: Test

1. Go to **Actions** tab
2. Click **"Paperwork Checker"**
3. Click **"Run workflow"** dropdown
4. Click **"Run workflow"** button

Check Telegram for a notification!

## Common Mistakes

❌ **Wrong:** Secret names with lowercase or different spelling
✅ **Correct:** Exact names as shown above (case-sensitive)

❌ **Wrong:** Adding quotes around values: `"123456"`
✅ **Correct:** Just the value: `123456`

❌ **Wrong:** Extra spaces before/after values
✅ **Correct:** Trim spaces

❌ **Wrong:** Using your personal access token as BOT_TOKEN
✅ **Correct:** Use the token from BotFather

## Security Notes

- Secrets are encrypted by GitHub
- Secrets are NOT visible after saving (you can only update them)
- Secrets are NOT shown in workflow logs
- Only you and GitHub Actions can access them

## Updating a Secret

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click the secret name
3. Click **"Update secret"**
4. Enter new value
5. Click **"Update secret"** button

## Need Help?

If the workflow fails:
1. Check the **Actions** tab for error logs
2. Verify all secret names are EXACTLY as shown (case-sensitive)
3. Make sure you've messaged your bot at least once in Telegram
4. Check that your bot token hasn't expired
