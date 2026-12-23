/*
  CONFIGURAÇÃO DO CLIENTE
  Para adaptar o site, edite só este arquivo e troque as fotos em imagens/.
  Mantenha as aspas e as vírgulas. Veja o passo a passo no README.md.
*/
window.CONFIG = {
  nome: "Marcenaria Veio",

  // Só números: 55 + DDD + telefone.
  whatsapp: "5551993699000",

  // Aparece em "Atendemos ...".
  cidade: "Dois Irmãos e região",

  prazo: "De 30 a 45 dias úteis",
  garantia: "5 anos",

  rodape: "Site de demonstração. A Marcenaria Veio é fictícia.",

  // Crédito de quem fez o site, no fim do rodapé. Não é dado da marcenaria.
  desenvolvedora: {
    mostrar: true, // false = esconde o trecho "Criado por ... Fale comigo."
    nome: "Yasmin Bohnen",
    whatsapp: "5551993699000",
    mensagem: "Oi! Vi o site de demonstração e quero saber mais.",
  },

  // Prévia do link no WhatsApp e no Google.
  descricao:
    "Troque o acabamento e os puxadores, veja o roupeiro mudar na hora e peça o orçamento pelo WhatsApp.",
  endereco: "https://yas-kbohnen.github.io/site-base-marcenaria/",
  imagemPrevia: "imagens/previa.jpg", // JPG de 1200 x 630 px

  // true = o Google não mostra o site. Use false em um cliente de verdade.
  esconderDoGoogle: true,

  cores: {
    fundo: "#dfe8e1",
    texto: "#17382b", // também é a cor dos botões e da área do pedido
    destaque: "#e9b44c",
    branco: "#ffffff",
  },

  // O primeiro item de cada lista já vem escolhido.
  acabamentos: [
    { nome: "Freijó", cor: "#c08a55" },
    { nome: "Nogueira", cor: "#8a5a3c" },
    { nome: "Branco fosco", cor: "#fbfbf8" },
    { nome: "Verde sálvia", cor: "#8fae98" },
    { nome: "Azul petróleo", cor: "#4d8291" },
  ],

  // "desenho" aceita "barra" ou "cava". O nome é livre.
  puxadores: [
    { nome: "Barra", desenho: "barra" },
    { nome: "Cava", desenho: "cava" },
  ],

  // Fotos quadradas em WebP. "descricaoFoto" é lida para quem não enxerga a imagem.
  projetos: [
    {
      foto: "imagens/projeto-1.webp",
      titulo: "Armário sob a escada",
      local: "Sala com escada",
      descricaoFoto: "Armário de madeira clara sob uma escada com guarda-corpo de vidro, com portas, gavetas e nichos abertos",
    },
    {
      foto: "imagens/projeto-2.webp",
      titulo: "Cozinha planejada",
      local: "Casa térrea",
      descricaoFoto: "Cozinha com armários brancos e detalhes em madeira, forno embutido e janela ao fundo",
    },
    {
      foto: "imagens/projeto-3.webp",
      titulo: "Painel de TV",
      local: "Apartamento",
      descricaoFoto: "Sala com painel ripado de madeira, televisão na parede e móvel baixo com gavetas",
    },
  ],

  // "mensagem" é como o ambiente aparece no texto enviado.
  ambientes: [
    { nome: "Quarto", mensagem: "quarto" },
    { nome: "Cozinha", mensagem: "cozinha" },
    { nome: "Escritório", mensagem: "escritório" },
    { nome: "Outro", mensagem: "outro ambiente" },
  ],
};
