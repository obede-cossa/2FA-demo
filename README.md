# 2FA Demo App

Aplicação de demonstração de autenticação de dois fatores (2FA) usando Next.js, Supabase e Resend.

## 🚀 Funcionalidades

- ✅ Autenticação com email e senha via Supabase Auth
- ✅ Registro de novos usuários
- ✅ Código OTP de 6 dígitos enviado por email
- ✅ Verificação de código OTP com expiração de 5 minutos
- ✅ Conteúdo protegido exibido após autenticação bem-sucedida
- ✅ Row Level Security (RLS) no Supabase para proteção de dados

## 🛠️ Tecnologias

- **Next.js 15** - Framework React
- **Supabase** - Autenticação e banco de dados PostgreSQL
- **Resend** - Envio de emails transacionais
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes de UI

## 📋 Pré-requisitos

1. Conta no [Supabase](https://supabase.com)
2. Conta no [Resend](https://resend.com)
3. Node.js 18+ instalado

## ⚙️ Configuração

### 1. Variáveis de Ambiente

As seguintes variáveis já estão configuradas automaticamente via integração Vercel:

\`\`\`env
# Supabase (já configurado via integração)
SUPABASE_SUPABASE_NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY=
SUPABASE_SUPABASE_SERVICE_ROLE_KEY=

# Resend (adicione manualmente na seção Vars do sidebar)
RESEND_API_KEY=sua_chave_resend_aqui
\`\`\`

### 2. Configurar Resend

1. Acesse [resend.com](https://resend.com) e crie uma conta
2. Vá em **API Keys** e crie uma nova chave
3. Adicione a chave na variável `RESEND_API_KEY`

### 3. Executar Scripts SQL

Os scripts SQL estão na pasta `scripts/`. Execute-os diretamente no :

1. `001_create_otp_table.sql` - Cria a tabela de códigos OTP com RLS



### 4. Criar Usuário

Existem duas formas de criar um usuário:

**Opção 1: Usar a página de registro (Recomendado)**
1. Acesse `/auth/sign-up` na aplicação
2. Preencha email e senha (mínimo 8 caracteres)
3. Clique em "Criar Conta"
4. Faça login com as credenciais criadas

**Opção 2: Criar manualmente no Supabase Dashboard**
1. Acesse o dashboard do Supabase
2. Vá em **Authentication** > **Users**
3. Clique em **Add User** > **Create new user**
4. Preencha email e senha
5. Confirme o email do usuário (ou desabilite confirmação de email nas configurações)

## 🎯 Como Usar

1. **Registro**: Acesse `/auth/sign-up` e crie uma nova conta
2. **Login**: Digite email e senha na página principal
3. **Verificação OTP**: Verifique seu email e digite o código de 6 dígitos
4. **Acesso**: Após verificação, você terá acesso ao conteúdo protegido sobre 2FA

## 📁 Estrutura do Projeto

\`\`\`
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── login/route.ts       # Endpoint de login
│   │       ├── sign-up/route.ts     # Endpoint de registro
│   │       └── verify-otp/route.ts  # Endpoint de verificação OTP
│   ├── auth/
│   │   └── sign-up/page.tsx         # Página de registro
│   ├── page.tsx                     # Página principal
│   └── layout.tsx                   # Layout raiz
├── components/
│   ├── login-form.tsx               # Formulário de login
│   ├── otp-form.tsx                 # Formulário de verificação OTP
│   └── academic-content.tsx         # Conteúdo protegido
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Cliente Supabase (browser)
│   │   ├── server.ts                # Cliente Supabase (server)
│   │   └── middleware.ts            # Middleware Supabase
│   └── email.ts                     # Utilitário de envio de email
├── scripts/
│   ├── 000_create_test_user.sql     # Instruções para criar usuário
│   └── 001_create_otp_table.sql     # Script de criação da tabela OTP
└── middleware.ts                    # Middleware Next.js
\`\`\`

## 🔒 Segurança

- ✅ Senhas gerenciadas pelo Supabase Auth (bcrypt)
- ✅ Row Level Security (RLS) habilitado em todas as tabelas
- ✅ Códigos OTP expiram em 5 minutos
- ✅ Códigos OTP são de uso único (marcados como verificados)
- ✅ Sessões gerenciadas via cookies HTTP-only
- ✅ Middleware protege rotas autenticadas
- ✅ Validação de senha (mínimo 8 caracteres)

## 📧 Personalização do Email

Para personalizar o template do email, edite o arquivo `lib/email.ts`. O template atual inclui:

- Design responsivo
- Código OTP destacado
- Informações de expiração
- Branding customizável

## 🐛 Troubleshooting

### Email não está sendo enviado

1. Verifique se a variável `RESEND_API_KEY` está configurada na seção **Vars** do sidebar
2. Confirme que o domínio está verificado no Resend
3. Verifique os logs do console para erros
4. Para desenvolvimento, o código OTP também é exibido no console

### Erro "Invalid credentials"

1. Confirme que o usuário existe no Supabase (use a página de registro)
2. Verifique se o email foi confirmado (ou desabilite confirmação nas configurações do Supabase)
3. Confirme que a senha está correta

### Erro "Invalid or expired OTP code"

1. Verifique se o código foi digitado corretamente
2. Confirme que não passaram mais de 5 minutos
3. Tente fazer login novamente para gerar um novo código

### Erro no CSS "Missing closing }"

1. Verifique se o arquivo `app/globals.css` está correto
2. Confirme que todas as chaves `{}` estão fechadas corretamente
3. Limpe o cache do navegador e recarregue a página

## 📝 Próximos Passos

- [x] Adicionar página de sign-up
- [ ] Implementar recuperação de senha
- [ ] Adicionar rate limiting
- [ ] Implementar autenticação via OAuth (Google, GitHub)
- [ ] Adicionar autenticação via SMS
- [ ] Implementar autenticação via app authenticator (TOTP)

## 📄 Licença

MIT
