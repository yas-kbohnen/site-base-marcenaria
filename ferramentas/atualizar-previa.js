/*
  Copia nome, descrição, endereço e imagem do config.js para o <head> do index.html.
  É preciso porque o WhatsApp lê o HTML sem executar JavaScript.

  A publicação no GitHub roda este script sozinha. Para rodar à mão:
    node ferramentas/atualizar-previa.js
*/
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const raiz = path.join(__dirname, "..");
const contexto = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(raiz, "config.js"), "utf8"), contexto);
const config = contexto.window.CONFIG;

const escapar = (texto) =>
  String(texto).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Na publicação, o GitHub informa o endereço real do site.
const endereco = (process.env.ENDERECO_DO_SITE || config.endereco).replace(/\/*$/, "/");
const titulo = `${config.nome} | Veja o roupeiro antes de pedir`;
const imagem = new URL(config.imagemPrevia, endereco).href;

const og = (propriedade, valor) => `<meta property="og:${propriedade}" content="${escapar(valor)}">`;
const linhas = [
  `<title>${escapar(titulo)}</title>`,
  `<meta name="description" content="${escapar(config.descricao)}">`,
  config.esconderDoGoogle && `<meta name="robots" content="noindex">`,
  `<meta name="theme-color" content="${escapar(config.cores.fundo)}">`,
  og("type", "website"),
  og("locale", "pt_BR"),
  og("site_name", config.nome),
  og("title", titulo),
  og("description", config.descricao),
  og("url", endereco),
  og("image", imagem),
  og("image:type", "image/jpeg"),
  og("image:width", 1200),
  og("image:height", 630),
  `<meta name="twitter:card" content="summary_large_image">`,
].filter(Boolean);

const arquivo = path.join(raiz, "index.html");
const html = fs.readFileSync(arquivo, "utf8");
const marcas = /(<!-- prévia:início.*?-->)[\s\S]*?(<!-- prévia:fim -->)/;
if (!marcas.test(html)) throw new Error("Não achei as marcas de prévia no index.html.");

fs.writeFileSync(
  arquivo,
  html.replace(marcas, (_, inicio, fim) => [inicio, ...linhas, fim].join("\n  "))
);
console.log(`Prévia atualizada: ${titulo}\n${endereco}`);
