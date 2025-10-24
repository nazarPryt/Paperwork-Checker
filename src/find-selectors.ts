import puppeteer from 'puppeteer'
import * as dotenv from 'dotenv'

dotenv.config()

/**
 * Helper script to find CSS selectors on your website
 * This will open the browser with visible window so you can see what's happening
 */
async function findSelectors() {
   const websiteUrl = process.env.WEBSITE_URL

   if (!websiteUrl) {
      console.error('❌ Missing WEBSITE_URL in .env file')
      process.exit(1)
   }

   console.log('🔍 Launching browser to help find selectors...')
   console.log(`🌐 URL: ${websiteUrl}\n`)

   const browser = await puppeteer.launch({
      headless: false, // Show the browser
      devtools: true, // Open DevTools
      slowMo: 50, // Slow down operations to see what's happening
   })

   const page = await browser.newPage()
   await page.setViewport({width: 1280, height: 800})

   console.log('📄 Loading page...')
   await page.goto(websiteUrl, {waitUntil: 'networkidle0'})

   console.log('✅ Page loaded!')
   console.log('\nInstructions:')
   console.log('1. Look at the browser window that just opened')
   console.log('2. Use DevTools to inspect the form elements')
   console.log('3. Note the CSS selectors for:')
   console.log('   - Input field for practice number')
   console.log('   - Submit button')
   console.log('   - Results container\n')

   // Try to find common form elements
   console.log('🔎 Searching for common form elements...\n')

   try {
      // Find input fields
      const inputs = await page.$$eval('input', elements =>
         elements.map((el, index) => ({
            index,
            type: el.type,
            name: el.name,
            id: el.id,
            className: el.className,
            placeholder: el.placeholder,
         })),
      )

      if (inputs.length > 0) {
         console.log('📝 Found input fields:')
         inputs.forEach(input => {
            console.log(`  [${input.index}] type="${input.type}"`)
            if (input.id) console.log(`      id="${input.id}" → Selector: #${input.id}`)
            if (input.name) console.log(`      name="${input.name}" → Selector: input[name="${input.name}"]`)
            if (input.className)
               console.log(`      class="${input.className}" → Selector: .${input.className.split(' ')[0]}`)
            if (input.placeholder) console.log(`      placeholder="${input.placeholder}"`)
            console.log('')
         })
      }

      // Find buttons
      const buttons = await page.$$eval('button', elements =>
         elements.map((el, index) => ({
            index,
            type: el.type,
            id: el.id,
            className: el.className,
            text: el.textContent?.trim(),
         })),
      )

      if (buttons.length > 0) {
         console.log('🔘 Found buttons:')
         buttons.forEach(button => {
            console.log(`  [${button.index}] "${button.text}" type="${button.type}"`)
            if (button.id) console.log(`      id="${button.id}" → Selector: #${button.id}`)
            if (button.className)
               console.log(`      class="${button.className}" → Selector: .${button.className.split(' ')[0]}`)
            console.log('')
         })
      }

      // Find common result containers
      const containers = await page.$$eval(
         'div[class*="result"], div[id*="result"], div[class*="status"], div[id*="status"]',
         elements =>
            elements.map((el, index) => ({
               index,
               id: el.id,
               className: el.className,
            })),
      )

      if (containers.length > 0) {
         console.log('📦 Found potential result containers:')
         containers.forEach(container => {
            console.log(`  [${container.index}]`)
            if (container.id) console.log(`      id="${container.id}" → Selector: #${container.id}`)
            if (container.className)
               console.log(`      class="${container.className}" → Selector: .${container.className.split(' ')[0]}`)
            console.log('')
         })
      }
   } catch (error) {
      console.error('Error finding elements:', error)
   }

   console.log('✋ Browser will stay open for 2 minutes for you to inspect.')
   console.log('   Press Ctrl+C to close earlier.\n')

   // Wait for 2 minutes
   await new Promise(resolve => setTimeout(resolve, 120000))

   await browser.close()
   console.log('👋 Browser closed.')
}

findSelectors().catch(console.error)
