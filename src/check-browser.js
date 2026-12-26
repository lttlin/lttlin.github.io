// Run via playwright-cli run-code with the local site open at its root.
// Fresh contexts keep these test bookmarks out of the current browser session.
async page => {
  const origin = await page.evaluate(() => location.origin)
  if (!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin)) {
    throw Error('Open the local preview on a loopback address first.')
  }
  const passed = []
  for (const zh of [false, true]) {
    for (const mode of ['normal', 'blocked', 'quota']) {
      const context = await page.context().browser().newContext({
        viewport: { width: mode === 'normal' ? 1200 : 320, height: 850 },
        reducedMotion: 'reduce'
      })
      const home = origin + (zh ? '/zh/' : '/')
      const other = origin + (zh ? '/' : '/zh/')
      const project = 'RidgePostmark'
      const guide = 'tools/' + project.toLowerCase() + '/'
      const errors = []
      const check = (ok, message) => {
        if (!ok) throw Error(mode + ' ' + home + ' ' + message)
      }
      try {
        await context.route('**/*', route => {
          if (route.request().url().startsWith(origin + '/')) return route.continue()
          errors.push('external request')
          return route.abort()
        })
        await context.addInitScript(policy => {
          if (policy === 'blocked') {
            Object.defineProperty(window, 'localStorage', {
              get() { throw new DOMException('Blocked', 'SecurityError') }
            })
          }
          if (policy === 'quota') {
            Storage.prototype.setItem = () => { throw new DOMException('Full', 'QuotaExceededError') }
          }
        }, mode)
        const browser = await context.newPage()
        browser.setDefaultTimeout(5000)
        browser.on('pageerror', error => errors.push(error.message))
        const find = selector => browser.locator(selector)
        const card = find('[data-project="' + project + '"]')
        const saved = find('[data-view="saved"]')
        const visible = find('article:not([hidden])')
        const input = find('input[type=search]')
        await browser.goto(home)
        await browser.keyboard.press('/')
        check(await input.evaluate(el => el === document.activeElement), 'search focus')
        await input.fill(zh ? 'postcards' : '明信片')
        check(await visible.count() === 1 && await card.isVisible(), 'bilingual search')
        check(browser.url() === home, 'query in address')
        await input.press('Escape')
        await find('[data-view="art"]').click()
        const preview = card.locator('[data-preview]')
        const dialog = find('.viewer')
        const current = find('#viewer-name')
        const zoom = dialog.locator('.zoom')
        const filtered = await visible.evaluateAll(list => list.map(item => item.dataset.project))
        check(filtered.length > 1 && filtered.includes(project), 'art projects')
        await preview.press('Enter')
        check(await dialog.isVisible() && await current.innerText() === project, 'preview opens')
        check(await find('.viewer-guide').getAttribute('href') === home + guide + '#art', 'guide category')
        await browser.keyboard.press('ArrowLeft')
        const previous = filtered.at(filtered.indexOf(project) - 1)
        check(await current.innerText() === previous, 'previous project wraps in results')
        await dialog.locator('[data-step="1"]').click()
        check(await current.innerText() === project, 'next project')
        const image = zoom.locator('img')
        const suffix = zh ? '.zh.png' : '.png'
        check(await image.getAttribute('src') === '/assets/examples/' + project + suffix, 'example image')
        await find('[data-example=no]').click()
        check(await image.getAttribute('src') === '/assets/' + project + suffix, 'workspace image')
        await find('[data-example=yes]').click()
        await image.evaluate(el => el.decode())
        await zoom.press('Enter')
        check(await zoom.getAttribute('aria-pressed') === 'true', 'magnify screenshot')
        await browser.keyboard.press('ArrowRight')
        check(await current.innerText() === project, 'pan without changing project')
        await browser.keyboard.press('Escape')
        check(await dialog.isVisible() && await zoom.getAttribute('aria-pressed') === 'false', 'fit screenshot')
        await browser.keyboard.press('Escape')
        await dialog.waitFor({state:'hidden'})
        await browser.waitForFunction(() => document.activeElement.hasAttribute('data-preview'))
        check(await preview.evaluate(el => el === document.activeElement), 'preview focus restored')
        check(browser.url() === home + '#art', 'preview keeps filter')

        const bookmark = card.locator('[data-save]')
        await bookmark.press('Space')
        check(await bookmark.getAttribute('aria-pressed') === 'true', 'save')
        check(await find('.storage-note').isVisible() === (mode !== 'normal'), 'temporary storage notice')
        await saved.click()
        check(await visible.count() === 1 && await card.isVisible(), 'filter by saved')
        await preview.click()
        check(await dialog.isVisible() && !await find('.browse').isVisible(), 'single saved item')
        check(await find('.viewer-guide').getAttribute('href') === home + guide + '#saved', 'saved preview')
        await dialog.locator('.dismiss').click()

        if (mode === 'normal') {
          await card.locator('[data-guide]').click()
          await browser.waitForURL(home + guide + '#saved')
          await find('nav [hreflang]').click()
          await browser.waitForURL(other + guide + '#saved')
          check(await find('.go [data-save]').getAttribute('aria-pressed') === 'true', 'guide bookmark')
          await find('.back').click()
          await browser.waitForURL(other + '#saved')
          check(await visible.count() === 1 && await card.isVisible(), 'return from guide')
        }
        await bookmark.press('Enter')
        check(await visible.count() === 0, 'remove final saved project')
        check(await find('.empty button').evaluate(el => el === document.activeElement), 'empty state focus')
        await find('.empty button').click()
        check(await visible.count() === await find('article').count(), 'restore gallery')
        check(!errors.length, errors[0])
        passed.push({ lang: zh ? 'zh' : 'en', mode, ok: true })
      } finally {
        await context.close()
      }
    }
  }
  return passed
}
