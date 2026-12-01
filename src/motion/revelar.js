// Revelação na rolagem: todo elemento com [data-revelar] sobe e aparece quando entra na tela (uma vez só).
// O estilo (de onde parte, a curva, o atraso por --atraso) está em componentes.css. Com movimento reduzido ou sem
// IntersectionObserver, tudo já aparece.
export function criarRevelar({ reduzido }) {
  const alvos = document.querySelectorAll('[data-revelar]')
  if (!alvos.length) return
  if (reduzido || !('IntersectionObserver' in window)) {
    alvos.forEach((el) => el.classList.add('revelado'))
    return
  }
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue
        e.target.classList.add('revelado')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  )
  alvos.forEach((el) => io.observe(el))
}
