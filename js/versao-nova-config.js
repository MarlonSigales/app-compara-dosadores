/* © 2026 Marlon Soares Sigales (ver LICENSE). O que a versão atualizada recolhe neste aplicativo. */
(() => {
  "use strict";
  VersaoNova.iniciar({
    id: "dosadores", padrao: true, chave: ".link-central", chaveAntes: true, raiz: "#conteudo .pagina.ativa", observar: "#conteudo", profundo: true, depoisDe: "h1", tela: () => (location.hash.replace(/^#\/?/, "").split(/[/?]/)[0] || "inicio"),
    menu: { nav: "#etapas", links: ".sidebar-link", grupo: ".sidebar-grupo", opcionais: [/#curva/, /#graficos/] },
    telas: {
      inicio: { frase: "<b>Comece em “Dosadores e dados”.</b> Para conhecer, abra o exemplo completo no menu.", blocos: [/^Regras que/] }, dosadores: { frase: "<b>Quais dosadores você vai comparar?</b> Cadastre cada um e suba os arquivos." },
      fatores: { frase: "<b>O que quer dizer cada parte do nome dos arquivos?</b>" }, analise: { frase: "<b>Confira a resposta analisada e rode.</b> O teste usual já vem marcado.", blocos: [/^Random Forest/, /^Curva do processo/] }, relatorio: {}
    }
  });
})();
