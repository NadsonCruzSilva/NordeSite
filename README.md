<div align="center">

# 🏺 NordeSite

**Template de loja virtual para pequenos negócios do Nordeste**  
Zero dependências · 100% estático · Configuração via arquivo único

[![Deploy no GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=github)](https://pages.github.com)
[![Feito com HTML/CSS/JS](https://img.shields.io/badge/Stack-HTML%20%2F%20CSS%20%2F%20JS-E65100?logo=javascript)](.)
[![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-green)](LICENSE)

</div>

---

## O que é

NordeSite é um template de vitrine digital pensado para artesãos, produtores e pequenos comerciantes que precisam de presença online sem custo de desenvolvimento contínuo. Um único arquivo de configuração define toda a identidade do negócio — nome, cores, produtos, redes sociais e WhatsApp.

**Demonstração:** [Cerâmicas do Seu José](https://nadsoncruzsilva.github.io/NordeSite/) *(substitua pelo link real)*

---

## Funcionalidades

| Recurso | Detalhe |
|---|---|
| 🛍️ Vitrine de produtos | Grid responsivo com filtros por categoria e busca em tempo real |
| 🛒 Carrinho de compras | Adicionar, remover e ajustar quantidades |
| 💬 Checkout por WhatsApp | Pedido formatado enviado direto ao número do lojista |
| 📸 Galeria com lightbox | Exibição de fotos em tela cheia |
| 📍 Mapa integrado | Google Maps embed configurável |
| ⭐ Prova social | Nota e número de avaliações do Google Meu Negócio |
| 📬 Formulário de contato | Integrado ao Formspree (sem backend) |
| 📊 Analytics | Google Analytics 4 opcional |
| 📱 100% responsivo | Mobile-first, funciona em qualquer tela |

---

## Estrutura de arquivos

```
nordesite/
│
├── index.html              # 🏠 Ponto de entrada — estrutura HTML da página
├── README.md               # 📖 Documentação do projeto
│
├── assets/
│   ├── css/
│   │   └── style.css       # 🎨 Estilos e tema visual
│   ├── js/
│   │   ├── dados.js        # ⚙️  CONFIGURAÇÕES DO LOJISTA (editar aqui)
│   │   └── script.js       # ⚙️  Lógica do site (carrinho, filtros, etc.)
│   └── img/
│       └── *.jpeg          # 🖼️  Fotos dos produtos e galeria
│
└── docs/
    ├── guia_planilha.html            # 📊 Manual visual para o empresário
    ├── modelo_planilha_produtos.csv  # 📋 Modelo de catálogo para Google Sheets
    ├── detalhamento_site_nordesite.pdf
    └── proposta_nordesite_ecommerce_br_2026.pdf
```

---

## Configuração rápida

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/nordesite.git
cd nordesite
```

### 2. Edite `dados.js`

Esse é o único arquivo que precisa ser alterado para personalizar o site:

```js
const configuracao = {
    empresa: {
        nome: "Nome do Negócio",
        slogan: "Seu slogan aqui.",
        telefoneWhatsApp: "5571999990000", // DDI + DDD + número
        emailContato: "contato@exemplo.com",
        formspreeId: "SEU_ID_AQUI",        // Criar em formspree.io
        redesSociais: {
            instagram: "https://instagram.com/seu-perfil",
            facebook: ""
        },
        endereco: "Cidade - UF.",
        googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=...",
        googleAnalyticsId: "",             // Ex: G-XXXXXXXXXX
        googleMeuNegocio: {
            ativo: true,
            nota: "4.9",
            totalAvaliacoes: 45,
            link: "https://maps.google.com/"
        },
        sobreCurto: "Texto breve para o hero.",
        sobre: {
            titulo: "Título da seção sobre",
            texto: "Texto completo...",
            imagem: "nome-da-foto.jpg"
        },
        diferenciais: [
            { icone: "heart",   titulo: "Feito à Mão",   texto: "Descrição." },
            { icone: "map-pin", titulo: "Local",         texto: "Descrição." },
            { icone: "truck",   titulo: "Entrega",       texto: "Descrição." }
        ]
    },
    estilo: {
        corPrimaria:   "#E65100",
        corSecundaria: "#F57C00",
        corFundo:      "#FAFAFA",
        corTexto:      "#333333"
    },
    categorias: ["Todos", "Categoria A", "Categoria B"],
    produtos: [
        {
            id: 1,
            nome: "Nome do Produto",
            categoria: "Categoria A",
            preco: 89.90,
            descricao: "Descrição curta do produto.",
            imagem: "foto-produto.jpg"
        }
    ],
    galeria: [
        "foto-galeria-1.jpg",
        "foto-galeria-2.jpg"
    ]
};
```

### 3. Abra no navegador

Sem servidor necessário. Basta abrir `index.html` diretamente no navegador.

---

## Deploy (publicação online)

### Opção A — GitHub Pages (gratuito, recomendado)

1. Faça push do repositório para o GitHub
2. Acesse **Settings → Pages**
3. Em *Branch*, selecione `main` → `/root`
4. O site estará disponível em `https://seu-usuario.github.io/nordesite`

### Opção B — Netlify / Vercel

Conecte o repositório e faça o deploy com um clique. Sem configuração extra necessária — o site é 100% estático.

---

## Gerenciamento do catálogo via Google Sheets *(opcional)*

Para lojistas que preferem editar produtos sem tocar em código, o NordeSite suporta integração com Google Sheets.

```
Empresário edita a planilha  →  Google salva na nuvem  →  Site lê e exibe
```

**Colunas da planilha:**

| Coluna | Obrigatório | Descrição |
|---|:---:|---|
| `id` | ✅ | Número único do produto |
| `nome` | ✅ | Nome exibido na vitrine |
| `categoria` | ✅ | Deve corresponder às categorias configuradas |
| `preco` | ✅ | Use ponto como separador decimal (`89.90`) |
| `descricao` | ✅ | Texto curto do produto |
| `imagem_url` | ✅ | Link público do Google Drive |
| `disponivel` | — | `sim` exibe, `não` oculta sem apagar |
| `destaque` | — | `sim` adiciona badge de destaque |

> **Passo a passo detalhado:** abra `guia_planilha.html` no navegador  
> **Modelo pronto para importar:** `modelo_planilha_produtos.csv`

**Como configurar:**

1. Importe `modelo_planilha_produtos.csv` no Google Sheets
2. Publique a planilha: *Arquivo → Compartilhar → Publicar na Web → CSV*
3. Copie a URL gerada e cole no `dados.js`:

```js
// Em dados.js, adicione dentro de configuracao:
googleSheetsUrl: "https://docs.google.com/spreadsheets/d/SEU_ID/pub?output=csv"
```

---

## Integrações de terceiros

| Serviço | Campo em `dados.js` | Como obter |
|---|---|---|
| **WhatsApp** | `telefoneWhatsApp` | Número no formato DDI+DDD+número |
| **Formspree** | `formspreeId` | Criar conta em [formspree.io](https://formspree.io) → novo formulário → copiar o ID |
| **Google Analytics** | `googleAnalyticsId` | [analytics.google.com](https://analytics.google.com) → criar propriedade GA4 |
| **Google Maps** | `googleMapsEmbedUrl` | Google Maps → Compartilhar → Incorporar mapa → copiar URL do `src` |

---

## Ícones disponíveis para `diferenciais`

Os ícones são renderizados como SVG inline. Valores aceitos no campo `icone`:

| Valor | Ícone |
|---|---|
| `heart` | ❤️ Coração |
| `map-pin` | 📍 Localização |
| `truck` | 🚚 Entrega |

---

## Como contribuir

Contribuições são bem-vindas, especialmente:

- Novos ícones para `diferenciais`
- Suporte a mais integrações de pagamento
- Temas de cores prontos
- Traduções

```bash
# Fork → clone → branch → pull request
git checkout -b feature/minha-melhoria
git commit -m "feat: descrição da melhoria"
git push origin feature/minha-melhoria
```

---

## Licença

Distribuído sob a [Licença MIT](LICENSE). Uso livre para fins comerciais e pessoais.

---

<div align="center">

Feito com 🧡 para o pequeno negócio nordestino · **NordeSite**

</div>
