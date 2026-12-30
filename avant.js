// Un autre site n'a pas le droit d'afficher cette page dans la sienne, pour y faire toucher un bouton par surprise.
if (self !== top) { stop(); document.documentElement.replaceChildren() }
// Avant le premier affichage : le thème et le fond choisis, et l'ouverture animée une fois par lancement, sur téléphone seulement.
try {
  const page = document.documentElement
  page.dataset.theme = localStorage.getItem('theme') || 'auto'
  const fond = localStorage.getItem('fond') || page.dataset.fond
  // Les trois fonds retirés laissent la place à celui qui leur ressemble le plus.
  page.dataset.fond = { lac: 'printemps', portail: 'encre', pagode: 'petite-france' }[fond] || fond
  if (matchMedia('(max-width: 63.99rem)').matches && !sessionStorage.getItem('ouverte')) {
    sessionStorage.setItem('ouverte', '1')
    page.classList.add('ouvre')
  }
} catch { /* Sans stockage : thème de l'appareil, fond d'origine, et pas d'ouverture. */ }
