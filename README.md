# Template Next.js Bloomin

## 🚀 Características

- **Next.js 14** com App Router
- **Tailwind CSS** para estilização
- **Shadcn UI** para componentes acessíveis
- **Swiper.js** para carrosséis responsivos
- **GSAP** para animações suaves e profissionais
- **React Hook Form** com validação Yup
- **TypeScript** para type safety
- **SEO otimizado** com metadados dinâmicos
- **Responsivo** para todos os dispositivos
- **Performance otimizada**
- **WhatsApp flutuante** integrado
- **Scroll to top** automático
- **Animações personalizadas** (Fade, Scale, Slide)

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   │   └── contato/       # API de contato
│   ├── contato/           # Página de contato
│   ├── obrigado/          # Página de sucesso
│   ├── politica-de-privacidade/ # Política de privacidade
│   ├── produtos/          # Páginas de produtos
│   │   └── [slug]/        # Página dinâmica de produto
│   ├── sobre-nos/         # Página sobre a empresa
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes reutilizáveis
│   ├── animations/        # Componentes de animação
│   ├── carousels/         # Componentes de carrossel
│   ├── layout/            # Header e Footer
│   ├── sections/          # Seções da home
│   └── ui/                # Componentes Shadcn UI
├── data/                  # Dados mockados
├── lib/                   # Utilitários e configurações
│   └── hooks/             # Custom hooks
public/                    # Arquivos estáticos
├── images/                # Imagens do site
│   ├── banners/           # Banners do carrossel
│   ├── brand/             # Logos de marcas
│   ├── gallery/           # Galeria de imagens
│   └── logo/              # Logos da empresa
```

## 🛠️ Instalação

### 1. Instalar o pnpm

Este projeto utiliza o **pnpm** como gerenciador de pacotes. Instale-o primeiro:

**Windows:**

```bash
# Usando npm
npm install -g pnpm

# Ou usando PowerShell (como administrador)
iwr https://get.pnpm.io/install.ps1 -useb | iex

# Ou usando Chocolatey
choco install pnpm

# Ou usando Scoop
scoop install pnpm
```

**macOS/Linux:**

```bash
# Usando npm
npm install -g pnpm

# Ou usando curl
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Ou usando Homebrew (macOS)
brew install pnpm
```

### 2. Clone o repositório

```bash
git clone <url-do-repositorio>
cd template-next-bloomin
```

### 3. Instale as dependências

```bash
pnpm install
```

### 4. Configure as variáveis de ambiente

**Windows (não use PowerShell para este comando):**

```cmd
copy .env.example .env.local
```

**macOS/Linux:**

```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` com suas configurações:

```env
# ReCAPTCHA
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=sua_chave_publica
RECAPTCHA_SECRET_KEY=sua_chave_secreta

# Google Analytics
NEXT_PUBLIC_GA_ID=seu_id_ga

# Google Ads
NEXT_PUBLIC_GA_ADS_ID=seu_id_ads

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://seudominio.com
NEXT_PUBLIC_COMPANY_NAME=Sua Agência
NEXT_PUBLIC_COMPANY_EMAIL=contato@suaagencia.com
NEXT_PUBLIC_COMPANY_PHONE=+55 11 99999-9999
NEXT_PUBLIC_COMPANY_WHATSAPP=+5511999999999
NEXT_PUBLIC_COMPANY_ADDRESS=Rua Exemplo, 123 - São Paulo, SP
```

### 5. Execute o projeto

**Para desenvolvimento:**

```bash
pnpm dev
```

O projeto estará disponível em `http://localhost:3000`

**Para produção (build):**

```bash
# Gerar build de produção
pnpm build

# Executar a versão de produção
pnpm start
```

> **Nota:** Execute o comando `pnpm build` sempre antes de fazer deploy para produção ou quando quiser testar a versão otimizada do projeto.

## 📝 Personalização

### 1. Dados da Empresa

Edite o arquivo `lib/site-config.js` para personalizar:

- Nome da empresa
- Informações de contato
- Links das redes sociais
- Navegação do menu

### 2. Produtos e Serviços

Modifique o arquivo `data/products.js` para adicionar/editar seus produtos:

- Título e descrição
- Imagens
- Preços
- Características

### 3. Depoimentos

Atualize o arquivo `data/testimonials.js` com depoimentos reais dos seus clientes.

### 4. Clientes

Edite o arquivo `data/clients.js` para adicionar logos dos seus clientes.

### 5. Cores e Fontes

Personalize as cores no arquivo `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: "hsl(var(--primary))",
    foreground: "hsl(var(--primary-foreground))",
  },
  // ... outras cores
}
```

## 📧 Configuração de E-mail

Para configurar o envio de e-mails, você pode usar:

### SendGrid

```bash
pnpm add @sendgrid/mail
```

### Nodemailer

```bash
pnpm add nodemailer
```

Configure as variáveis de ambiente correspondentes e descomente o código na API route `app/api/contato/route.ts`.

## 🔒 ReCAPTCHA

Para configurar o ReCAPTCHA:

1. Adicione as chaves no arquivo `.env.local`
2. Adicione o script do ReCAPTCHA no layout principal

## 📊 Analytics

O template já está configurado para Google Analytics e Google Ads. Basta adicionar os IDs nas variáveis de ambiente.

## 📱 Responsividade

O template é totalmente responsivo e otimizado para:

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)
