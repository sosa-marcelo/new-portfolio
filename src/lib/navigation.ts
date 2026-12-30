const root = document.documentElement
const system = matchMedia('(prefers-color-scheme:dark)')
const theme = document.querySelector<HTMLButtonElement>('#theme')!
const menu = document.querySelector<HTMLButtonElement>('.menu')!
const nav = document.getElementById('nav')!
function updateTheme() {
  const dark = root.dataset.theme === 'dark'
  theme.setAttribute(
    'aria-label',
    root.lang === 'es'
      ? dark
        ? 'Usar tema claro'
        : 'Usar tema oscuro'
      : dark
        ? 'Light mode'
        : 'Dark mode',
  )
}
updateTheme()
system.onchange = () => {
  try {
    if (localStorage.getItem('ms-theme')) return
  } catch {}
  root.dataset.theme = system.matches ? 'dark' : 'light'
  updateTheme()
}
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('ms-theme', root.dataset.theme)
  } catch {}
  updateTheme()
}
document.querySelectorAll<HTMLAnchorElement>('.language').forEach(
  (a) =>
    (a.onclick = () => {
      try {
        localStorage.setItem('ms-lang', a.hreflang)
      } catch {}
    }),
)
function toggle(open: boolean) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.querySelector('path')?.setAttribute('d', open ? 'M5 5L19 19M5 19L19 5' : 'M2 8H22 M2 16H22')
}
menu.onclick = () => {
  toggle(!nav.classList.contains('open'))
  if (nav.classList.contains('open')) nav.querySelector('a')?.focus()
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
for (const event of ['click', 'focusin'])
  document.addEventListener(event, (e) => {
    if (e.target instanceof Element && !e.target.closest('header')) toggle(false)
  })
