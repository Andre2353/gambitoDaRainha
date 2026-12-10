# ♛ GAMBITO — Cozinha Artesanal & Tabuleiro

![Expo](https://img.shields.io/badge/Expo-~58.1.1-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![React](https://img.shields.io/badge/React-19.3.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> **Cozinha artesanal & tabuleiro. Faça sua primeira jogada.**

O **Gambito** é um aplicativo mobile de delivery gastronômico desenvolvido com **React Native** e **Expo**, construído em torno da estética e do vocabulário do xadrez clássico. Cada prato recebe uma notação algébrica (`E4`, `D4`, `C5`, `F6`, `G1`, `A2`), o cardápio é dividido nas fases de uma partida (**Aberturas**, **Meio-Jogo** e **Finais**), o checkout exibe a **Súmula da Partida** e o programa de fidelidade (**Clube Gambito**) acompanha a evolução do cliente entre peças do tabuleiro.

---

## Sumário

- [Visão Geral e Funcionalidades](#visão-geral-e-funcionalidades)
- [Fluxo de Navegação](#fluxo-de-navegação)
- [Arquitetura e Estrutura de Pastas](#arquitetura-e-estrutura-de-pastas)
- [Componentes Reutilizáveis](#componentes-reutilizáveis)
- [Identidade Visual e Design System](#identidade-visual-e-design-system)
- [Tecnologias e Dependências](#tecnologias-e-dependências)
- [Como Executar o Projeto](#como-executar-o-projeto)
- [Padrão de Commits](#padrão-de-commits)

---

## Visão Geral e Funcionalidades

O aplicativo conta com **7 telas completas**, interativas e integradas entre si:

### 1. Login e Cadastro (`LoginScreen`)
- Identidade visual com brasão **GAMBITO** (`BrandLogo`) e divisores de tabuleiro (`ChessDivider`).
- Alternância entre abas **Entrar** e **Criar conta**.
- Validação de campos de **E-mail** e **Senha**, com botão para exibir/ocultar senha.
- Atalhos para recuperação de senha, login social (**Google** e **Apple**) e entrada direta via **Explorar cardápio sem cadastro →**.

### 2. Início (`HomeScreen`)
- Cabeçalho com seletor de endereço, logo compacta **GAMBITO** e avatar clicável **LM** (acesso ao perfil).
- **Busca em tempo real** no cardápio e **filtros funcionais por categoria** (`Todos`, `Aberturas`, `Na Brasa`, `Pizzas`).
- Card de destaque **Combo Abertura** (`E4` · `20% OFF`).
- Carrossel horizontal **Lances Novos** (`Pizza Dama`, `Tiramisù`, `Focaccia`).
- Lista vertical **Jogadas da Casa** (`Burger Gambito`, `Pizza Torre`, `Focaccia Alecrim`) com adição rápida à sacola (`+`).

### 3. Cardápio (`MenuScreen`)
- Cabeçalho com contagem de itens e ícone de torre (`14 ITENS ♖`).
- **Busca em tempo real** por prato ou ingrediente.
- **Filtros combináveis** (`Vegetariano`, `Favoritos da casa`, `Até R$ 45`) com suporte a marcar/desmarcar.
- **Abas por fase da partida:** `01 · Aberturas (Entradas)`, `02 · Meio-Jogo (Burgers & Pizzas)` e `03 · Finais`.
- Barra flutuante da sacola (`Ver sacola →`) com contador dinâmico.

### 4. Detalhes do Produto (`DetailsProductScreen`)
- Foto em tela cheia com botões flutuantes de **Voltar (`←`)** e **Favoritar (`♡`/`♥`)** e selo de coordenada.
- Seleção obrigatória de **Ponto da carne** (`Ao ponto`, `Mal passado`, `Bem passado`).
- Seleção opcional de até 3 **Movimentos extras** (`Bacon defumado`, `Queijo extra`, `Picles artesanal`) com soma automática ao preço.
- Campo multilinha de **Observações para a cozinha** e seletor de quantidade (`− 1 +`) com total recalculado em tempo real.

### 5. Sacola e Checkout (`CartScreen`)
- Cabeçalho com identificação da partida (`PARTIDA #E4`) e card de endereço com previsão de entrega.
- Lista de itens (`CardCartItem`) com incremento/decremento de quantidade e remoção automática ao zerar.
- Banner de cupom aplicado (`ABERTURA10` — `10% OFF`).
- **Súmula da Partida** com cálculo dinâmico de `Subtotal`, `Taxa de entrega (R$ 7,90)`, `Desconto` e `Total`.
- Seção de pagamento (`Pix na entrega`) e ação **Fechar Jogada** que confirma o pedido e abre a tela de acompanhamento.

### 6. Seus Pedidos (`OrdersScreen`)
- Alternância entre **Em andamento** e **Anteriores**.
- Card do pedido ativo (`#GM-E402`) com status `Na brasa` e janela de entrega (`20:15 e 20:25`).
- **Mapa estilizado em grade de tabuleiro** com rota em degraus e marcador de torre (`♖`).
- Linha do tempo de etapas: `Abertura confirmada` → `Na brasa` → `A caminho` → `Xeque-mate (Entregue)`.
- **Resumo expansível dos itens**, botão **Falar com a cozinha** e seção **Repetir jogada** (`Pedir novamente`).

### 7. Perfil e Clube Gambito (`ProfileScreen`)
- Acessível diretamente pelo avatar **LM** no cabeçalho da `HomeScreen`.
- Cartão do usuário (`Lucas Mendes`, `lucas@email.com`) com selo de patente (`♖ TORRE`).
- Painel do **Clube Gambito** com pontuação (`640 pts`) e barra de progresso rumo ao nível Rainha.
- Lista de atalhos (endereços, pagamento, favoritos, cupons, notificações) e botão **Sair da conta** retornando ao login.

---

## Fluxo de Navegação

```mermaid
flowchart LR
    Login["LoginScreen"] --> Home["HomeScreen"]
    Home <--> Menu["MenuScreen"]
    Home <--> Orders["OrdersScreen"]
    Menu <--> Orders
    Home --> Details["DetailsProductScreen"]
    Menu --> Details
    Home --> Cart["CartScreen"]
    Menu --> Cart
    Orders --> Cart
    Cart -->|Fechar Jogada| Orders
    Home --> Profile["ProfileScreen"]
    Profile -->|Sair da conta| Login
```

---

## Arquitetura e Estrutura de Pastas

O projeto segue uma arquitetura modular com separação estrita entre **lógica/marcação (`index.js`)** e **estilização (`style.js`)** em todas as telas e componentes, sem dependências externas de navegação ou estado global:

```text
ganbito-da-Rainha/
├── assets/                          # Ícones nativos, splash screen e favicon do Expo
├── src/
│   ├── assets/
│   │   └── images/                  # Fotos locais dos pratos (carregadas via require)
│   │       ├── burger_gambito.jpg
│   │       ├── combo_abertura.jpg
│   │       ├── focaccia.jpg
│   │       ├── pizza_dama.jpg
│   │       └── tiramisu.jpg
│   ├── components/                  # Componentes reutilizáveis (index.js + style.js)
│   │   ├── BrandLogo/
│   │   ├── ButtonOutline/
│   │   ├── ButtonPrimary/
│   │   ├── CardCartItem/
│   │   ├── CardHouseMove/
│   │   ├── CardNewMove/
│   │   ├── CardOffer/
│   │   └── ChessDivider/
│   ├── routes/
│   │   └── router.js                # Gerenciador central de rotas entre telas
│   ├── screens/                     # Telas da aplicação (index.js + style.js)
│   │   ├── CartScreen/
│   │   ├── DetailsProductScreen/
│   │   ├── HomeScreen/
│   │   ├── LoginScreen/
│   │   ├── MenuScreen/
│   │   ├── OrdersScreen/
│   │   └── ProfileScreen/
│   ├── themes/
│   │   └── colors.js                # Tokens centralizados de cores
│   ├── App.js                       # Componente raiz (StatusBar + AppRouter)
│   └── index.js                     # Registro de entrada do Expo
├── app.json                         # Configurações do aplicativo Expo
└── package.json                     # Dependências e scripts
```

---

## Componentes Reutilizáveis

| Componente | Localização | Responsabilidade |
| --- | --- | --- |
| `BrandLogo` | `src/components/BrandLogo/` | Brasão **GAMBITO** (escudo verde, moldura e coroa `♛` em dourado) nas variantes `pequeno` e `grande`. |
| `ChessDivider` | `src/components/ChessDivider/` | Faixa divisória quadriculada inspirada em tabuleiro de xadrez. |
| `ButtonPrimary` | `src/components/ButtonPrimary/` | Botão principal em pílula (`#163C2E`) para ações primárias. |
| `ButtonOutline` | `src/components/ButtonOutline/` | Botão secundário com borda e suporte a ícone opcional (ex.: Google/Apple). |
| `CardOffer` | `src/components/CardOffer/` | Card de destaque de oferta com foto, selo de coordenada, selo de desconto e preço. |
| `CardNewMove` | `src/components/CardNewMove/` | Card compacto vertical para o carrossel horizontal **Lances Novos**. |
| `CardHouseMove` | `src/components/CardHouseMove/` | Card horizontal de prato com nota (`★`), descrição, preço e botão `+`. |
| `CardCartItem` | `src/components/CardCartItem/` | Item da sacola com miniatura, detalhes, subtotal e controle `− 1 +`. |

---

## Identidade Visual e Design System

Todos os tokens de cor ficam centralizados em `src/themes/colors.js`:

| Token | Hex | Uso principal |
| --- | --- | --- |
| `background` | `#F6F2EA` | Fundo principal (pergaminho/creme suave) |
| `surface` | `#FFFFFF` | Superfície de cards, inputs e barra inferior |
| `primary` | `#163C2E` | Verde floresta profundo (CTAs, brasão, destaques ativos) |
| `primarySoft` | `#E5EFEA` | Fundo de badges de status e cupom aplicado |
| `gold` | `#C69C53` | Dourado antigo (coroa, moldura do brasão, anel do avatar) |
| `tabActive` | `#1A1916` | Chips e abas selecionadas |
| `tabBackground` | `#EAE4D7` | Contêiner de abas segmentadas |
| `border` | `#E4DED2` | Bordas sutis de cards e divisores |

A tipografia combina títulos **serifados editoriais** (`Georgia` no iOS / `serif` no Android) com textos funcionais sem serifa para legibilidade em preços, descrições e controles.

---

## Tecnologias e Dependências

Projeto enxuto, utilizando exclusivamente a base oficial **React Native + Expo**:

- **React** `19.3.0`
- **React Native** `0.88.1`
- **Expo** `~58.1.1`
- **Expo Status Bar** `~58.0.5`
- **JavaScript** (ES6+)

---

## Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (LTS recomendado)
- Aplicativo **Expo Go** no celular (Android/iOS) ou emulador configurado

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Andre2353/gambitoDaRainha.git

# 2. Acesse a pasta do projeto
cd gambitoDaRainha

# 3. Instale as dependências
npm install

# 4. Inicie o servidor do Expo
npm start
```

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o Metro Bundler / Expo Dev Server |
| `npm run android` | Abre o aplicativo diretamente no emulador/dispositivo Android |
| `npm run ios` | Abre o aplicativo no simulador iOS (macOS) |
| `npm run web` | Executa o aplicativo no navegador |
| `npx expo start -c` | Reinicia o Expo limpando o cache do Metro |

---

## Padrão de Commits

O histórico do repositório segue **Conventional Commits**:

- `feat:` novas telas, componentes ou funcionalidades
- `fix:` correções de bugs ou imports
- `style:` melhorias de identidade visual, layout e tipografia
- `chore:` configurações iniciais e manutenção de estrutura
- `docs:` documentação do projeto
