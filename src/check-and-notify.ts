import {checkPaperwork} from './checker'
import {TelegramNotifier} from './telegram'

/**
 * Run paperwork check and send Telegram notification
 * This is used by GitHub Actions and for manual testing
 */
async function checkAndNotify() {
   console.log('='.repeat(50))
   console.log('Running paperwork check with notification...')
   console.log(`Time: ${new Date().toLocaleString()}`)
   console.log('='.repeat(50))

   try {
      // Run the check
      const result = await checkPaperwork()

      // Send Telegram notification
      const notifier = new TelegramNotifier()
      await notifier.sendNotification(result)

      if (result.success) {
         console.log('\n✅ Check completed successfully and notification sent')
         console.log(`Status: ${result.status}`)
         process.exit(0)
      } else {
         console.log('\n❌ Check failed, error notification sent')
         console.log(`Error: ${result.error}`)
         process.exit(1)
      }
   } catch (error) {
      console.error('\n❌ Fatal error:', error)
      process.exit(1)
   }
}

checkAndNotify()
