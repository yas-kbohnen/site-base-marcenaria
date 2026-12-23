# site-base-marcenaria

Site de página única para marcenarias. A pessoa escolhe o acabamento e o puxador, vê o roupeiro mudar e envia o pedido de orçamento pelo WhatsApp.

A Marcenaria Veio é fictícia. Cidade, prazo e garantia são exemplos. O número de WhatsApp é real e serve só para testes: troque-o ao adaptar o site.

Feito em HTML, CSS e JavaScript puros, sem framework e sem dependências. Para ver no computador, abra o `index.html` no navegador.

## Adaptar para um novo cliente

Você só mexe no `config.js` e nas fotos.

### 1. Copie o repositório

Crie um repositório novo com uma cópia destes arquivos.

### 2. Edite o `config.js`

| Campo | O que colocar |
| --- | --- |
| `nome` | Nome da marcenaria |
| `whatsapp` | 55 + DDD + telefone, só números. Ex.: `"55DDNNNNNNNNN"` |
| `cidade` | Completa a frase "Atendemos ..." |
| `prazo` | Completa "..., a contar da aprovação do projeto." |
| `garantia` | Completa "..., incluindo ajustes de portas e gavetas." |
| `rodape` | Texto do rodapé. **Troque o aviso de demonstração** |
| `desenvolvedora` | Crédito de quem fez o site: nome, WhatsApp e mensagem. Não é dado da marcenaria. Use `mostrar: false` para esconder |
| `descricao` | Texto da prévia do link no WhatsApp e no Google |
| `endereco` | Endereço do site, com `https://` e `/` no fim |
| `esconderDoGoogle` | `false` para um cliente de verdade |
| `cores` | Cores do site. Mantenha `texto` escuro e `fundo`, `destaque` e `branco` claros, para a leitura continuar fácil |
| `acabamentos` | Nome e cor de cada opção. A primeira já vem escolhida |
| `puxadores` | Nome livre. `desenho` aceita `"barra"` ou `"cava"` |
| `projetos` | Foto, título, local e descrição da foto |
| `ambientes` | Opções do formulário |

Mantenha as aspas e as vírgulas. Se a página aparecer sem textos, quase sempre falta uma delas.

### 3. Troque as fotos em `imagens/`

| Arquivo | Formato |
| --- | --- |
| `projeto-1.webp`, `projeto-2.webp`, `projeto-3.webp` | WebP quadrado, 900 x 900 px, até uns 150 KB |
| `previa.jpg` | JPG de 1200 x 630 px, até uns 300 KB |
| `favicon.svg` | Ícone da aba (opcional) |

As fotos atuais são exemplos da demonstração: não as use no site de um cliente. Ao trocá-las, atualize também `descricaoFoto` no `config.js`. O [Squoosh](https://squoosh.app) converte fotos para WebP no navegador.

### 4. Publique no GitHub Pages

1. No repositório, abra **Settings > Pages**.
2. Em **Source**, escolha **GitHub Actions**.
3. Envie as mudanças para a branch `main`. Se elas já estiverem lá, abra **Actions > Publicar site > Run workflow**.

No plano gratuito do GitHub, o Pages só funciona em repositórios públicos.

### 5. Confira

- [ ] O botão abre a conversa com o número certo
- [ ] O "Fale comigo" do rodapé abre a conversa com quem fez o site, ou está escondido
- [ ] Nome, cidade, prazo, garantia e rodapé são do cliente
- [ ] O link enviado no WhatsApp mostra título e imagem (o WhatsApp guarda prévias antigas; para testar de novo, acrescente `?v=2` ao link)

## Por que existe um script de prévia

O WhatsApp lê a página sem executar JavaScript, então não enxerga o `config.js`. Por isso, `ferramentas/atualizar-previa.js` copia nome, descrição, imagem e a regra do Google para o começo do `index.html`. A publicação pelo GitHub Actions faz isso sozinha.

Se preferir publicar direto da branch, rode antes, com o Node.js instalado:

```bash
node ferramentas/atualizar-previa.js
```

## Arquivos

```
index.html                       estrutura, textos fixos e desenho do roupeiro
config.js                        dados do cliente
css/estilo.css                   visual
js/site.js                       seletor, resumo, validação e envio
fontes/                          Outfit e sua licença (SIL OFL)
imagens/                         fotos, prévia e ícone
ferramentas/atualizar-previa.js  prévia do link
.github/workflows/publicar.yml   publicação no GitHub Pages
```

## Privacidade

O site não guarda nem envia dados para nenhum servidor próprio. O nome, o ambiente e a medida só saem da página no link do WhatsApp, quando a pessoa aperta o botão.
