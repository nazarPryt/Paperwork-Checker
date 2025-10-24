import puppeteer from 'puppeteer'
import * as dotenv from 'dotenv'

dotenv.config()

export interface CheckResult {
   success: boolean
   status?: string
   message?: string
   timestamp: Date
   error?: string
}

export async function checkPaperwork(): Promise<CheckResult> {
   const practiceNumber = process.env.PRACTICE_NUMBER
   const websiteUrl = process.env.WEBSITE_URL

   if (!practiceNumber || !websiteUrl) {
      return {
         success: false,
         error: 'Missing PRACTICE_NUMBER or WEBSITE_URL in environment variables',
         timestamp: new Date(),
      }
   }

   let browser

   try {
      console.log(`[${new Date().toISOString()}] Starting paperwork check...`)

      browser = await puppeteer.launch({
         headless: true,
         args: ['--no-sandbox', '--disable-setuid-sandbox'],
      })

      const page = await browser.newPage()

      // Navigate to the website
      await page.goto(websiteUrl, {waitUntil: 'networkidle0'})
      console.log('Page loaded successfully')

      // TODO: Update these selectors based on your actual website
      // Example: If input field has id="practiceNumber", use '#practiceNumber'
      // If it has class="practice-input", use '.practice-input'

      // Wait for the input field to be visible
      await page.waitForSelector('#pratica', {timeout: 10000})

      // Enter the practice number
      await page.type('#pratica', practiceNumber)
      console.log('Practice number entered')

      // Click the submit button
      // TODO: Update this selector to match your submit button

      await page.click('#invia')

      console.log('Submit button clicked')

      // Wait for results to load
      // TODO: Update this selector to match your results container
      await page.waitForSelector('.m-ok', {timeout: 15000})

      // Extract the result text
      // TODO: Update this selector to match where the status is displayed
      const resultText = await page.$eval('.m-ok strong', el => el.textContent?.trim() || '')

      console.log('Result extracted:', resultText)

      // Optional: Take a screenshot for debugging (only on error or if CI env variable is set)
      if (process.env.CI || process.env.SAVE_SCREENSHOT === 'true') {
         await page.screenshot({path: `screenshot-${Date.now()}.png`})
      }

      await browser.close()

      return {
         success: true,
         status: resultText,
         message: `Paperwork check completed. Status: ${resultText}`,
         timestamp: new Date(),
      }
   } catch (error) {
      console.error('Error during paperwork check:', error)

      // Take screenshot on error for debugging
      if (browser) {
         try {
            const page = (await browser.pages())[0]
            if (page) {
               await page.screenshot({path: `screenshot-error-${Date.now()}.png`})
            }
         } catch (screenshotError) {
            console.error('Failed to take error screenshot:', screenshotError)
         }
         await browser.close()
      }

      return {
         success: false,
         error: error instanceof Error ? error.message : 'Unknown error occurred',
         timestamp: new Date(),
      }
   }
}

// Allow running this script directly for testing
if (require.main === module) {
   checkPaperwork().then(result => {
      console.log('\n--- Check Result ---')
      console.log(JSON.stringify(result, null, 2))
      process.exit(result.success ? 0 : 1)
   })
}
