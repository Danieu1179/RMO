# Login com Google (OAuth) — RMO

## Como ficou o código

| O que | Onde |
|---|---|
| Botão "Continuar com Google" (login e cadastro) | `login.html`, `cadastro.html` |
| Chamada única do OAuth | `RMO.auth.signInWithGoogle(página)` em `assets/js/rmo-core.js` |
| Tradução dos erros para português | `RMO.auth.describeOAuthError()` |
| Erro que volta na URL (`?error=...`) | `RMO.auth.consumeOAuthError()` |
| Página de retorno opcional | `auth-callback.html?next=...` |

**Destino depois de entrar com Google**

- Em `login.html`: vai para `?next=` (o padrão é `dashboard.html`).
- Em `cadastro.html`: vai para `teste-vocacional.html` (primeira etapa da jornada).

O botão mostra "Abrindo o Google…" e fica desabilitado enquanto a navegação acontece.

---

## O que você precisa fazer (só dá para fazer no painel — é a sua conta)

### 1. Google Cloud Console

1. Acesse <https://console.cloud.google.com> e escolha (ou crie) um projeto.
2. **APIs e serviços → Tela de consentimento OAuth**: tipo **Externo**, preencha nome do app (RMO), e-mail de suporte e e-mail do desenvolvedor.
3. **Escopos**: `openid`, `.../auth/userinfo.email` e `.../auth/userinfo.profile`.
4. **APIs e serviços → Credenciais → Criar credenciais → ID do cliente OAuth → Aplicativo da Web**.
5. Em **Origens JavaScript autorizadas**, adicione os endereços onde o site roda:
   - `https://danieu1179.github.io`
   - `http://127.0.0.1:56460` (teste local)
   - o domínio próprio, se houver
6. Em **URIs de redirecionamento autorizados**, coloque **o endereço do Supabase**, não o do site:
   - `https://iazdlvhozeczctrexrzz.supabase.co/auth/v1/callback`
7. Salve e copie o **Client ID** e o **Client Secret**.

### 2. Painel do Supabase

1. Projeto → **Authentication → Sign In / Providers → Google**: ative e cole o Client ID e o Client Secret.
2. Copie o **Callback URL** que a página do Google mostra e confirme que é igual ao passo 6 acima.
3. Projeto → **Authentication → URL Configuration**:
   - **Site URL**: `https://danieu1179.github.io/RMO/`
   - **Redirect URLs** (adicione todas):
     - `https://danieu1179.github.io/RMO/dashboard.html`
     - `https://danieu1179.github.io/RMO/teste-vocacional.html`
     - `https://danieu1179.github.io/RMO/auth-callback.html`
     - `http://127.0.0.1:56460/dashboard.html`
     - `http://127.0.0.1:56460/teste-vocacional.html`
     - `http://127.0.0.1:56460/auth-callback.html`

> O Supabase recusa o retorno para endereços que não estejam nessa lista — é a causa mais comum do erro "redirect not allowed".

### 3. Tabela de perfis

Quem entra pelo Google não passa pelo formulário de cadastro, então o perfil é criado no primeiro acesso. Garanta que a tabela `profiles` exista com `id uuid primary key references auth.users(id)` e RLS ligado (`select`/`insert`/`update` apenas para `auth.uid() = id`).

---

## Como testar

1. Abra o site, clique em **Continuar com Google**.
2. Escolha a conta → o Google volta para o Supabase → o Supabase volta para `dashboard.html` (login) ou `teste-vocacional.html` (cadastro).
3. Se algo falhar, a página mostra a mensagem em português e você continua podendo entrar com e-mail e senha.

## Erros comuns e o que significam

| Mensagem na tela | Causa real |
|---|---|
| "O login com Google ainda não foi ativado no servidor do RMO" | provider Google desligado no Supabase (passo 2.1) |
| "Este endereço do site não está autorizado…" | URL faltando em *Redirect URLs* (passo 2.3) |
| "Não foi possível falar com o servidor" | internet/DNS ou projeto Supabase fora do ar |
| "O Google não devolveu uma sessão válida" | Client Secret errado, ou `redirect_uri_mismatch` no Google |

## Situação do teste feito aqui

O fluxo de código foi verificado: o botão gera a URL correta
(`https://iazdlvhozeczctrexrzz.supabase.co/auth/v1/authorize?provider=google&redirect_to=…`)
e a página de retorno mostra a mensagem certa para o erro devolvido.

**Não foi possível completar um login real com Google daqui**: este ambiente não consegue resolver o domínio `iazdlvhozeczctrexrzz.supabase.co` (outros domínios, como github.com, respondem normalmente). O login com e-mail e senha continua funcionando pelo modo local.
