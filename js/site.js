(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const minusculas = (texto) => texto.toLocaleLowerCase("pt-BR");

  // Junta espaços repetidos e tira o ponto final, que a mensagem já coloca.
  const limpar = (texto) => texto.replace(/\s+/g, " ").replace(/[\s.]+$/, "").trim();

  const linkWhatsApp = (numero, texto) =>
    `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;

  const escolha = {
    acabamento: CONFIG.acabamentos[0],
    puxador: CONFIG.puxadores[0],
  };

  /* ---------- Conteúdo vindo do config.js ---------- */

  function criar(tag, propriedades = {}, ...filhos) {
    const elemento = Object.assign(document.createElement(tag), propriedades);
    elemento.append(...filhos);
    return elemento;
  }

  function preencherTextos() {
    document.querySelectorAll("[data-config]").forEach((elemento) => {
      elemento.textContent = CONFIG[elemento.dataset.config];
    });
  }

  function montarProjetos() {
    $("lista-projetos").append(
      ...CONFIG.projetos.map((projeto) => {
        // "loading" precisa vir antes de "src" para o adiamento valer.
        const foto = criar("img", {
          loading: "lazy",
          decoding: "async",
          width: 900,
          height: 900,
          alt: projeto.descricaoFoto,
          src: projeto.foto,
        });
        const legenda = criar(
          "figcaption",
          {},
          criar("strong", { textContent: projeto.titulo }),
          criar("span", { textContent: projeto.local })
        );
        return criar("figure", {}, foto, legenda);
      })
    );
  }

  function montarAmbientes() {
    $("ambiente").append(...CONFIG.ambientes.map((a) => new Option(a.nome, a.mensagem)));
  }

  function montarCredito() {
    const { mostrar, nome, whatsapp, mensagem } = CONFIG.desenvolvedora;
    if (!mostrar) return;
    $("credito-nome").textContent = nome;
    $("credito-link").href = linkWhatsApp(whatsapp, mensagem);
    $("credito").hidden = false;
  }

  /* ---------- Seletor ---------- */

  function montarOpcoes(lista, tipo, criarBotao) {
    const itens = CONFIG[lista];
    const botoes = itens.map(criarBotao);

    botoes.forEach((botao, i) => {
      botao.type = "button";
      botao.setAttribute("aria-pressed", String(i === 0));
      botao.addEventListener("click", () => {
        escolha[tipo] = itens[i];
        botoes.forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
        atualizar();
      });
    });
    $(lista).append(...botoes);
  }

  function criarAmostra({ nome, cor }) {
    const botao = criar("button", { className: "amostra", title: nome });
    botao.setAttribute("aria-label", nome);
    botao.style.setProperty("--cor", cor);
    return botao;
  }

  /* ---------- Desenho, resumo e mensagem ---------- */

  function montarMensagem(nome) {
    const medida = limpar($("medida").value);
    const parede = medida ? `, parede de ${medida}` : "";
    return (
      `Oi! Sou ${nome}. Quero um orçamento para ${$("ambiente").value}${parede}. ` +
      `Gostei do acabamento ${minusculas(escolha.acabamento.nome)} ` +
      `com puxador ${minusculas(escolha.puxador.nome)}.`
    );
  }

  function atualizar() {
    const { acabamento, puxador } = escolha;
    const descricao = `acabamento ${minusculas(acabamento.nome)}, puxador ${minusculas(puxador.nome)}`;

    document.documentElement.style.setProperty("--acabamento", acabamento.cor);
    document.querySelectorAll("[data-desenho]").forEach((desenho) => {
      desenho.toggleAttribute("hidden", desenho.dataset.desenho !== puxador.desenho);
    });
    $("roupeiro").setAttribute("aria-label", `Roupeiro de quatro portas com nichos e gavetas, ${descricao}`);

    $("nome-acabamento").textContent = acabamento.nome;
    $("resumo").textContent = `Roupeiro de quatro portas, ${descricao}.`;
    $("mensagem").textContent = montarMensagem(limpar($("nome").value) || "[seu nome]");
  }

  /* ---------- Pedido ---------- */

  function validarNome() {
    const letras = $("nome").value.match(/\p{L}/gu) || [];
    const valido = letras.length >= 2;
    $("erro-nome").textContent = valido ? "" : "Escreva o seu nome para a gente saber com quem fala.";
    $("nome").setAttribute("aria-invalid", String(!valido));
    return valido;
  }

  function enviar(evento) {
    evento.preventDefault();
    if (!validarNome()) {
      $("nome").focus();
      return;
    }
    const mensagem = montarMensagem(limpar($("nome").value));
    window.open(linkWhatsApp(CONFIG.whatsapp, mensagem), "_blank", "noopener");
  }

  /* ---------- Início ---------- */

  preencherTextos();
  montarProjetos();
  montarAmbientes();
  montarCredito();
  montarOpcoes("acabamentos", "acabamento", criarAmostra);
  montarOpcoes("puxadores", "puxador", ({ nome }) => criar("button", { className: "pilula", textContent: nome }));

  $("formulario").addEventListener("input", (evento) => {
    // Depois de um erro, o aviso some assim que o nome fica válido.
    if (evento.target === $("nome") && $("nome").getAttribute("aria-invalid") === "true") validarNome();
    atualizar();
  });
  $("formulario").addEventListener("submit", enviar);

  atualizar();
})();
