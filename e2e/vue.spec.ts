import { test, expect } from '@playwright/test'

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test.describe(`Cartelera a ${viewport.width}px`, () => {
    test.use({ viewport })

    test('registra, conserva, autoriza y exporta un combate', async ({ page }, testInfo) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      await page.goto('/')
      await page.getByRole('link', { name: 'Registrar peleadores', exact: true }).click()
      await expect(
        page.getByRole('heading', { name: 'El primer paso está en tu esquina' }),
      ).toBeVisible()

      for (const fighter of [
        { nombre: 'Carlos Mendoza', peso: '72', club: 'Club Central' },
        { nombre: 'Diego Torres', peso: '74', club: 'Club Norte' },
      ]) {
        await page.getByLabel('Nombre completo').fill(fighter.nombre)
        await page.getByLabel('Peso (kg)', { exact: true }).fill(fighter.peso)
        await page.getByLabel('Género', { exact: true }).selectOption('Masculino')
        await page.getByLabel('Nivel de entrenamiento').selectOption('Intermedio')
        await page.getByLabel('Club', { exact: true }).fill(fighter.club)
        await page.getByRole('button', { name: 'Agregar peleador', exact: true }).click()
        await expect(page.getByRole('status')).toContainText(`${fighter.nombre} se agregó`)
      }
      await page.reload()
      await expect(page.getByRole('heading', { name: 'Carlos Mendoza', exact: true })).toBeVisible()
      await expect(page.locator('.page-enter-active')).toHaveCount(0)
      await page.screenshot({ path: testInfo.outputPath('registro.png'), fullPage: true })
      await page.getByRole('link', { name: 'Buscar emparejamientos' }).click()
      await expect(page.getByRole('button', { name: 'Exportar cartelera' })).toBeDisabled()
      await page.getByRole('button', { name: 'Autorizar combate 1', exact: true }).click()
      await expect(
        page.getByRole('button', { name: 'Revocar autorización del combate 1' }),
      ).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator('.page-enter-active')).toHaveCount(0)
      await page.screenshot({ path: testInfo.outputPath('cartelera.png'), fullPage: true })
      const downloadPromise = page.waitForEvent('download')
      await page.getByRole('button', { name: 'Exportar cartelera' }).click()
      const download = await downloadPromise
      expect(download.suggestedFilename()).toMatch(/\.pdf$/i)
      expect(await download.failure()).toBeNull()
      await page.getByRole('button', { name: 'Revocar autorización del combate 1' }).click()
      await expect(page.getByRole('button', { name: 'Exportar cartelera' })).toBeDisabled()
      expect(errors).toEqual([])
    })

    test('valida espacios y protege el registro al eliminar', async ({ page }) => {
      await page.goto('/registro')
      await page.getByLabel('Nombre completo').fill('   ')
      await page.getByLabel('Peso (kg)', { exact: true }).fill('75')
      await page.getByLabel('Género', { exact: true }).selectOption('Femenino')
      await page.getByLabel('Nivel de entrenamiento').selectOption('Debutante')
      await page.getByLabel('Club', { exact: true }).fill('Club Sur')
      await page.getByRole('button', { name: 'Agregar peleador', exact: true }).click()
      await expect(page.getByRole('alert')).toContainText('solo espacios')
      await page.getByLabel('Nombre completo').fill('Ana Pérez')
      await page.getByRole('button', { name: 'Agregar peleador', exact: true }).click()
      page.once('dialog', (dialog) => dialog.dismiss())
      await page.getByRole('button', { name: 'Eliminar a Ana Pérez' }).click()
      await expect(page.getByRole('heading', { name: 'Ana Pérez', exact: true })).toBeVisible()
      page.once('dialog', (dialog) => dialog.accept())
      await page.getByRole('button', { name: 'Eliminar a Ana Pérez' }).click()
      await page.reload()
      await expect(
        page.getByRole('heading', { name: 'El primer paso está en tu esquina' }),
      ).toBeVisible()
    })
  })
}

test('las tres pantallas caben de móvil a escritorio con datos largos', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    localStorage.setItem(
      'boxeadores',
      JSON.stringify([
        {
          id: 1,
          nombre: 'Alejandra María Fernández del Castillo',
          peso: 70,
          genero: 'Femenino',
          nivelEntrenamiento: 'Intermedio',
          club: 'Centro de Entrenamiento y Preparación Deportiva Metropolitana',
        },
        {
          id: 2,
          nombre: 'Valentina Rodríguez',
          peso: 72,
          genero: 'Femenino',
          nivelEntrenamiento: 'Intermedio',
          club: 'Club Norte',
        },
        {
          id: 3,
          nombre: 'NombreSinEspacios'.repeat(8),
          peso: 100,
          genero: 'Masculino',
          nivelEntrenamiento: 'Profesional',
          club: 'ClubSinEspacios'.repeat(8),
        },
      ]),
    )
    localStorage.setItem('contadorId', '4')
  })
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of ['/', '/registro', '/emparejamiento']) {
      await page.goto(route)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('main')).not.toContainText(/boxeador/i)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
      expect(overflow, `Desbordamiento en ${route} a ${width}px`).toBe(false)
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#contenido')).toBeFocused()
})

test('las transiciones resisten navegación rápida, teclado y movimiento reducido', async ({
  page,
}) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  await expect(page.locator('.page-enter-active')).toHaveCount(0)
  await page.evaluate(() => {
    const samples: number[] = []
    Object.assign(window, { fightcoreTransitionSamples: samples })
    document.querySelector('main')!.addEventListener('transitionrun', (event) => {
      if (!(event instanceof TransitionEvent) || event.propertyName !== 'transform') return
      const target = event.target
      if (!(target instanceof HTMLElement) || !target.classList.contains('page-enter-active'))
        return
      const animation = target
        .getAnimations()
        .find((item) => item instanceof CSSTransition && item.transitionProperty === 'transform')
      const frame = (animation?.effect as KeyframeEffect | undefined)?.getKeyframes()[0]
      if (typeof frame?.transform === 'string')
        samples.push(new DOMMatrixReadOnly(frame.transform).m41)
    })
  })
  for (const name of ['Registro', 'Inicio', 'Emparejamiento', 'Registro', 'Inicio']) {
    await nav.getByRole('link', { name, exact: true }).click()
  }
  await expect(page.locator('main h1')).toHaveCount(1)
  await expect(page.locator('main [inert]')).toHaveCount(0)
  await expect(page.locator('main .page-enter-active')).toHaveCount(0)
  const directions = await page.evaluate(
    () => (window as Window & { fightcoreTransitionSamples: number[] }).fightcoreTransitionSamples,
  )
  expect(directions.some((x) => x > 0)).toBe(true)
  expect(directions.some((x) => x < 0)).toBe(true)

  await nav.getByRole('link', { name: 'Registro', exact: true }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveTitle('Registro de peleadores — FightCore')
  await expect(page.locator('#contenido')).toBeFocused()
  await expect(page.locator('.page-enter-active')).toHaveCount(0)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await nav.getByRole('link', { name: 'Emparejamiento', exact: true }).click()
  await expect(page).toHaveTitle('Emparejamientos — FightCore')
  await expect(page.locator('main h1')).toHaveCount(1)
  const duration = await page
    .locator('main > div')
    .evaluate((el) => getComputedStyle(el).transitionDuration)
  expect(duration).toBe('0s')
})
