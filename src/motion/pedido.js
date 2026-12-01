// A tela do app na seção "Para levar" (src/sections/levar.html): demonstração, não faz pedido.
//   .chip           em cada grupo, só um fica marcado (aria-pressed)
//   [data-qtd]      diminui ou aumenta a quantidade (de 1 a 9)
//   .app__sacola    confirma por um instante ("Adicionado")
export function criarPedido(raiz = document) {
  for (const app of raiz.querySelectorAll('[data-pedido]')) {
    app.querySelectorAll('.app__opcoes').forEach((grupo) =>
      grupo.addEventListener('click', (ev) => {
        const chip = ev.target.closest('.chip')
        if (!chip) return
        grupo.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)))
      })
    )

    const saida = app.querySelector('.quantidade output')
    app.querySelectorAll('[data-qtd]').forEach((b) =>
      b.addEventListener('click', () => {
        const n = Math.min(9, Math.max(1, Number(saida.textContent) + Number(b.dataset.qtd)))
        saida.textContent = String(n)
      })
    )

    const sacola = app.querySelector('.app__sacola')
    let espera
    sacola?.addEventListener('click', () => {
      const texto = sacola.dataset.texto ?? (sacola.dataset.texto = sacola.textContent)
      sacola.textContent = 'Adicionado ✓'
      sacola.classList.add('adicionado')
      clearTimeout(espera)
      espera = setTimeout(() => {
        sacola.textContent = texto
        sacola.classList.remove('adicionado')
      }, 1600)
    })
  }
}
