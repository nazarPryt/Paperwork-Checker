import TelegramBot from 'node-telegram-bot-api'
import * as dotenv from 'dotenv'
import {CheckResult} from './checker'

dotenv.config()

export class TelegramNotifier {
   private bot: TelegramBot
   private chatId: string

   constructor() {
      const token = process.env.TELEGRAM_BOT_TOKEN
      const chatId = process.env.TELEGRAM_CHAT_ID

      if (!token || !chatId) {
         throw new Error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in environment variables')
      }

      this.bot = new TelegramBot(token, {polling: false})
      this.chatId = chatId
   }

   async sendNotification(result: CheckResult): Promise<void> {
      try {
         let message = ''

         if (result.success) {
            message = `✅ *Paperwork Check Complete*\n\n`
            message += `📅 Time: ${result.timestamp.toLocaleString()}\n`
            message += `📋 Status: ${result.status || 'No status available'}\n`
            if (result.message) {
               message += `\n${result.message}`
            }
         } else {
            message = `❌ *Paperwork Check Failed*\n\n`
            message += `📅 Time: ${result.timestamp.toLocaleString()}\n`
            message += `⚠️ Error: ${result.error || 'Unknown error'}\n`
         }

         await this.bot.sendMessage(this.chatId, message, {parse_mode: 'Markdown'})
         console.log('Telegram notification sent successfully')
      } catch (error) {
         console.error('Failed to send Telegram notification:', error)
         throw error
      }
   }

   async sendStartupMessage(): Promise<void> {
      try {
         const message =
            `🤖 *Paperwork Checker Started*\n\n` +
            `The automated paperwork checker is now running.\n` +
            `You will receive notifications twice daily with your paperwork status.\n\n` +
            `📅 ${new Date().toLocaleString()}`

         await this.bot.sendMessage(this.chatId, message, {parse_mode: 'Markdown'})
         console.log('Startup notification sent')
      } catch (error) {
         console.error('Failed to send startup notification:', error)
      }
   }

   async testConnection(): Promise<boolean> {
      try {
         await this.bot.sendMessage(this.chatId, '🔔 Test message from Paperwork Checker')
         console.log('Test message sent successfully')
         return true
      } catch (error) {
         console.error('Failed to send test message:', error)
         return false
      }
   }
}

// Test function
if (require.main === module) {
   const notifier = new TelegramNotifier()
   notifier.testConnection().then(success => {
      console.log('Test result:', success ? 'Success' : 'Failed')
      process.exit(success ? 0 : 1)
   })
}
