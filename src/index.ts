import * as cron from 'node-cron'
import * as dotenv from 'dotenv'
import {checkPaperwork} from './checker'
import {TelegramNotifier} from './telegram'

dotenv.config()

class PaperworkScheduler {
   private notifier: TelegramNotifier

   constructor() {
      this.notifier = new TelegramNotifier()
   }

   async runCheck(): Promise<void> {
      console.log(`\n${'='.repeat(50)}`)
      console.log(`Running scheduled paperwork check...`)
      console.log(`Time: ${new Date().toLocaleString()}`)
      console.log('='.repeat(50))

      try {
         const result = await checkPaperwork()
         await this.notifier.sendNotification(result)

         if (result.success) {
            console.log('✅ Check completed successfully')
         } else {
            console.log('❌ Check failed:', result.error)
         }
      } catch (error) {
         console.error('Error during scheduled check:', error)
      }
   }

   start(): void {
      const schedule1 = process.env.SCHEDULE_TIME_1 || '0 9 * * *' // Default: 9 AM
      const schedule2 = process.env.SCHEDULE_TIME_2 || '0 18 * * *' // Default: 6 PM

      console.log('\n🚀 Paperwork Checker Started')
      console.log('='.repeat(50))
      console.log(`Schedule 1: ${schedule1} (${this.cronToHumanReadable(schedule1)})`)
      console.log(`Schedule 2: ${schedule2} (${this.cronToHumanReadable(schedule2)})`)
      console.log('='.repeat(50))

      // Send startup notification
      this.notifier.sendStartupMessage().catch(console.error)

      // Schedule first check
      cron.schedule(schedule1, async () => {
         await this.runCheck()
      })

      // Schedule second check
      cron.schedule(schedule2, async () => {
         await this.runCheck()
      })

      console.log('\n✅ Scheduler is running. Press Ctrl+C to stop.\n')

      // Keep the process alive
      process.on('SIGINT', () => {
         console.log('\n\n👋 Stopping Paperwork Checker...')
         process.exit(0)
      })
   }

   private cronToHumanReadable(cronExpression: string): string {
      const parts = cronExpression.split(' ')
      if (parts.length < 5) return cronExpression

      const minute = parts[0]
      const hour = parts[1]

      if (minute === '*' && hour === '*') {
         return 'Every minute'
      }

      const hourNum = parseInt(hour)
      const minuteNum = parseInt(minute)

      if (!isNaN(hourNum) && !isNaN(minuteNum)) {
         const ampm = hourNum >= 12 ? 'PM' : 'AM'
         const displayHour = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum
         return `Every day at ${displayHour}:${minuteNum.toString().padStart(2, '0')} ${ampm}`
      }

      return cronExpression
   }
}

// Start the scheduler
const scheduler = new PaperworkScheduler()
scheduler.start()
