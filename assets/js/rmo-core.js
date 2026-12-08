/* ============================================================================
   RMO · núcleo compartilhado
   ----------------------------------------------------------------------------
   Um único lugar para: configuração do Supabase, sessão, perfis, armazenamento
   local (fallback quando o backend não responde) e utilidades de UI (tema).
   Todas as páginas carregam este arquivo ANTES do próprio script.

   Uso:
     <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
     <script src="assets/js/rmo-core.js"></script>
     <script> const session = await RMO.auth.getSession(); </script>
   ========================================================================== */
(function (global) {
  'use strict';

  /* ── Configuração ─────────────────────────────────────────────────────── */
  const CONFIG = {
    supabaseUrl: 'https://iazdlvhozeczctrexrzz.supabase.co',
    supabaseKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhemRsdmhvemVjemN0cmV4cnp6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1MzM1NjgsImV4cCI6MjA5NjEwOTU2OH0.JvU5nE9UGSbX6YCoy_nB_pGQPww9Z2qYh6aeY-1SfZ0',
    // Onde cada página mora, para redirecionamentos consistentes
    routes: {
      home: 'index.html',
      login: 'login.html',
      signup: 'cadastro.html',
      dashboard: 'dashboard.html',
      profile: 'perfil.html',
      quiz: 'teste-vocacional.html',
      contents: 'conteudos.html',
      recover: 'recuperar-senha.html'
    }
  };

  /* ── Chaves de armazenamento local ────────────────────────────────────── */
  const KEYS = {
    session: 'rmo-session',        // sessão local (modo offline)
    accounts: 'rmo-accounts',      // contas locais (e-mail + hash da senha)
    quiz: 'rmo-quiz-result',       // último resultado do teste
    quizHistory: 'rmo-quiz-history', // histórico de resultados
    quizDraft: 'rmo-quiz-draft',   // respostas em andamento
    profile: 'rmo-profile-local',  // dados de perfil em modo offline
    theme: 'rmo-theme',
    oauthError: 'rmo-oauth-error', // erro vindo do retorno do OAuth
    avatar: 'rmo-avatar'           // foto de perfil (data URL, modo local)
  };

  /* ── Cliente Supabase (tolerante a falhas) ────────────────────────────── */
  let client = null;
  let clientError = null;
  try {
    if (global.supabase && typeof global.supabase.createClient === 'function') {
      client = global.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    } else {
      clientError = 'Biblioteca do Supabase não carregada.';
    }
  } catch (err) {
    clientError = err && err.message ? err.message : String(err);
  }

  /* O cliente é criado na hora em que este arquivo carrega. Se a biblioteca do
     Supabase ainda não estiver pronta (script assíncrono, cache frio), criamos
     o cliente na primeira chamada que precisar dele. */
  function ensureClient() {
    if (client || clientError) return client;
    try {
      if (global.supabase && typeof global.supabase.createClient === 'function') {
        client = global.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
        return client;
      }
    } catch (err) {
      clientError = err && err.message ? err.message : String(err);
    }
    return null;
  }

  /* ── Utilidades ───────────────────────────────────────────────────────── */
  const util = {
    /** Hash simples (FNV-1a + sal) só para o modo local; NÃO é segurança real. */
    hash(text) {
      const salted = 'rmo::' + String(text);
      let h = 0x811c9dc5;
      for (let i = 0; i < salted.length; i++) {
        h ^= salted.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return (h >>> 0).toString(16).padStart(8, '0') + salted.length.toString(16);
    },
    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
    },
    /** Plural simples: plural(1,'etapa') -> "1 etapa"; plural(3,'etapa') -> "3 etapas" */
    plural(n, singular, pluralForm) {
      return n + ' ' + (Number(n) === 1 ? singular : (pluralForm || singular + 's'));
    },
    /** Força da senha: 0 a 4 */
    passwordStrength(pwd) {
      const v = String(pwd || '');
      let score = 0;
      if (v.length >= 8) score++;
      if (v.length >= 12) score++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
      if (/\d/.test(v) && /[^A-Za-z0-9]/.test(v)) score++;
      return Math.min(score, 4);
    },
    initials(name, fallback) {
      const n = String(name || '').trim();
      if (!n) return (fallback || '?').slice(0, 1).toUpperCase();
      return n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    },
    readJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) { return fallback; }
    },
    writeJSON(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (_) { return false; }
    },
    remove(key) { try { localStorage.removeItem(key); } catch (_) {} },
    redirect(page) { window.location.href = CONFIG.routes[page] || page; },
    /** URL absoluta e limpa de uma página (sem query/hash) — usada no OAuth */
    publicUrl(page) {
      const file = CONFIG.routes[page] || page;
      return window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + file;
    },
    /** Redireciona para o login guardando o destino (?next=...) */
    toLogin(reason) {
      const next = encodeURIComponent(window.location.pathname.split('/').pop() + window.location.search);
      window.location.href = CONFIG.routes.login + '?next=' + next + (reason ? '&motivo=' + encodeURIComponent(reason) : '');
    }
  };

  /* ── Contas locais (modo offline) ─────────────────────────────────────── */
  const localAuth = {
    accounts() { return util.readJSON(KEYS.accounts, []) || []; },
    saveAccounts(list) { util.writeJSON(KEYS.accounts, list); },

    signUp({ email, password, firstName, lastName }) {
      const mail = String(email).trim().toLowerCase();
      const list = localAuth.accounts();
      if (list.some(a => a.email === mail)) {
        return { error: { message: 'Este e-mail já está cadastrado. Tente fazer login.' } };
      }
      const account = {
        id: 'local-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        email: mail,
        passwordHash: util.hash(password),
        first_name: firstName || '',
        last_name: lastName || '',
        created_at: new Date().toISOString()
      };
      list.push(account);
      localAuth.saveAccounts(list);
      return { data: { user: publicUser(account) }, error: null };
    },

    signIn({ email, password }) {
      const mail = String(email).trim().toLowerCase();
      const account = localAuth.accounts().find(a => a.email === mail);
      if (!account || account.passwordHash !== util.hash(password)) {
        return { error: { message: 'E-mail ou senha incorretos. Verifique e tente novamente.' } };
      }
      return { data: { user: publicUser(account) }, error: null };
    },

    signOut() { util.remove(KEYS.session); },

    currentSession() {
      const s = util.readJSON(KEYS.session, null);
      if (!s || !s.user) return null;
      if (s.expires_at && Date.now() > s.expires_at) { util.remove(KEYS.session); return null; }
      return s;
    },

    openSession(user, remember) {
      const session = {
        mode: 'local',
        user,
        expires_at: remember ? Date.now() + 1000 * 60 * 60 * 24 * 30 : Date.now() + 1000 * 60 * 60 * 12
      };
      util.writeJSON(KEYS.session, session);
      return session;
    }
  };

  function publicUser(account) {
    return {
      id: account.id,
      email: account.email,
      user_metadata: {
        first_name: account.first_name,
        last_name: account.last_name,
        full_name: [account.first_name, account.last_name].filter(Boolean).join(' ')
      }
    };
  }

  /* ── API de autenticação unificada ────────────────────────────────────── */
  const auth = {
    config: CONFIG,
    keys: KEYS,
    client,

    /** true quando o Supabase respondeu e o backend está configurado */
    get backendAvailable() {
      return !!client && !clientError;
    },

    get backendError() { return clientError; },

    /** true quando o Supabase respondeu nesta sessão do navegador */
    get backendReachable() {
      try { return sessionStorage.getItem('rmo-backend-ok') === '1'; } catch (_) { return false; }
    },

    markBackendReachable() {
      try { sessionStorage.setItem('rmo-backend-ok', '1'); } catch (_) {}
    },

    /**
     * Entra no modo local só quando o backend é comprovadamente inalcançável
     * (sem rede/DNS). Antes disso, tentamos o Supabase mesmo que a página
     * anterior tenha caído para o modo local — senão um acesso antigo no
     * modo local nunca mais chega à nuvem.
     */
    get useLocal() {
      return !client || auth.backendReachable === false && auth._forceLocal === true;
    },

    _forceLocal: false,

    /** Sessão atual, seja do Supabase ou do modo local. */
    async getSession() {
      if (ensureClient()) {
        try {
          const { data, error } = await client.auth.getSession();
          if (!error && data && data.session) {
            return { mode: 'supabase', session: data.session, user: data.session.user };
          }
        } catch (_) { /* cai para o modo local */ }
      }
      const local = localAuth.currentSession();
      if (local) return { mode: 'local', session: local, user: local.user };
      return null;
    },

    /** Exige sessão; se não houver, manda para o login. */
    async requireSession() {
      const s = await auth.getSession();
      if (!s) { util.toLogin(); return null; }
      return s;
    },

    async signUp({ email, password, firstName, lastName }) {
      if (ensureClient()) {
        try {
          const { data, error } = await client.auth.signUp({
            email,
            password,
            options: {
              data: {
                first_name: firstName || '',
                last_name: lastName || '',
                full_name: [firstName, lastName].filter(Boolean).join(' ')
              }
            }
          });
          if (error) {
            const msgs = {
              'User already registered': 'Este e-mail já está cadastrado. Tente fazer login.',
              'Password should be at least 6 characters': 'A senha precisa ter no mínimo 8 caracteres.'
            };
            const known = msgs[error.message];
            // Falha de rede/backend ou limite de envio de e-mail do Supabase:
            // cai no modo local para o cadastro não travar
            if (!known && /fetch|network|Failed to fetch|timeout|rate limit|too many requests|email.*limit/i.test(error.message || '')) {
              throw new Error('network');
            }
            return { error: { message: known || error.message } };
          }
          // Sessão já aberta (confirmação de e-mail desativada no projeto)
          if (data && data.session) {
            return { data: { user: data.user, needsConfirmation: false }, error: null };
          }
          return { data: { user: data && data.user, needsConfirmation: true }, error: null };
        } catch (_) { /* segue para o modo local */ }
      }
      const local = localAuth.signUp({ email, password, firstName, lastName });
      if (local.error) return local;
      /* o cadastro local já abre a sessão: o usuário segue logado para o teste */
      localAuth.openSession(local.data.user, true);
      return { data: { user: local.data.user, needsConfirmation: false, local: true }, error: null };
    },

    async signIn({ email, password, remember }) {
      if (ensureClient()) {
        try {
          const { data, error } = await client.auth.signInWithPassword({ email, password });
          if (!error && data && data.session) {
            auth.markBackendReachable();
            return { data: { user: data.user, local: false }, error: null };
          }
          if (error) {
            const known = error.message === 'Invalid login credentials'
              ? 'E-mail ou senha incorretos. Verifique e tente novamente.'
              : (error.message === 'Email not confirmed'
                ? 'Você precisa confirmar seu e-mail antes de entrar.'
                : null);
            if (!known && /fetch|network|Failed to fetch|timeout/i.test(error.message || '')) {
              throw new Error('network');
            }
            /* Resposta real do servidor: conta da nuvem não existe/está errada.
               Não caímos para o modo local para não mascarar o erro. */
            auth.markBackendReachable();
            return { error: { message: known || error.message, code: error.message } };
          }
        } catch (_) { /* backend inalcançável: segue para o modo local */ }
      }
      const local = localAuth.signIn({ email, password });
      if (local.error) return local;
      localAuth.openSession(local.data.user, remember !== false);
      return { data: { user: local.data.user, local: true }, error: null };
    },

    /**
     * Login/cadastro com Google.
     * O usuário sai para a tela do Google e volta para `page` (padrão: dashboard).
     * Exige o provider Google habilitado no painel do Supabase e a URL de
     * retorno cadastrada em Authentication > URL Configuration.
     */
    async signInWithGoogle(page) {
      if (!client) {
        return { error: { message: 'Conexão com o servidor indisponível. Use e-mail e senha.' } };
      }
      const redirectTo = util.publicUrl(page || 'dashboard');
      try {
        const { error } = await client.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo, queryParams: { prompt: 'select_account' } }
        });
        if (!error) return { error: null, redirecting: true };
        return { error: { message: auth.describeOAuthError(error) } };
      } catch (err) {
        return { error: { message: 'Não foi possível abrir a tela do Google. Verifique sua conexão e tente novamente.' } };
      }
    },

    /** Traduz os erros mais comuns do OAuth para uma frase clara */
    describeOAuthError(error) {
      const raw = String((error && (error.message || error.error_description)) || '');
      if (/provider is not enabled|Unsupported provider/i.test(raw)) {
        return 'O login com Google ainda não foi ativado no servidor do RMO. Use e-mail e senha enquanto isso.';
      }
      if (/redirect.*(not allowed|whitelist)|invalid redirect/i.test(raw)) {
        return 'Este endereço do site não está autorizado a receber o retorno do Google. Avisaremos o suporte técnico.';
      }
      if (/fetch|network|timeout|Failed to fetch/i.test(raw)) {
        return 'Não foi possível falar com o servidor. Verifique sua conexão e tente novamente.';
      }
      return raw || 'Não foi possível entrar com o Google. Tente novamente.';
    },

    /** Lê o erro deixado na URL no retorno do OAuth (uma vez só) */
    consumeOAuthError() {
      let msg = null;
      try {
        const q = new URLSearchParams(window.location.search);
        const hash = new URLSearchParams(String(window.location.hash || '').replace(/^#/, ''));
        const raw = q.get('error_description') || q.get('error') || hash.get('error_description') || hash.get('error');
        if (raw) msg = auth.describeOAuthError({ message: decodeURIComponent(raw).replace(/\+/g, ' ') });
        const stored = util.readJSON(KEYS.oauthError, null);
        if (!msg && stored && stored.message) msg = stored.message;
      } catch (_) {}
      util.remove(KEYS.oauthError);
      if (msg && window.history && window.history.replaceState) {
        // limpa ?error=... da barra de endereço sem recarregar
        const clean = window.location.pathname + window.location.hash.replace(/[#&](error|error_description|error_code)=[^&]*/g, '');
        try { window.history.replaceState({}, document.title, clean); } catch (_) {}
      }
      return msg;
    },

    /** Guarda um erro para mostrar depois do redirecionamento */
    stashOAuthError(message) {
      util.writeJSON(KEYS.oauthError, { message, at: Date.now() });
    },

    async signOut() {
      if (ensureClient()) { try { await client.auth.signOut(); } catch (_) {} }
      localAuth.signOut();
    },

    /** Perfil (tabela `profiles` no Supabase, objeto local no modo offline) */
    async getProfile(userId) {
      if (ensureClient() && userId && String(userId).indexOf('local-') !== 0) {
        try {
          const { data, error } = await client.from('profiles').select('*').eq('id', userId).single();
          if (!error && data) return data;
        } catch (_) {}
      }
      return util.readJSON(KEYS.profile, null);
    },

    async saveProfile(patch) {
      const s = await auth.getSession();
      if (!s) return { error: { message: 'Sessão expirada.' } };
      const payload = Object.assign({}, patch, { updated_at: new Date().toISOString() });

      /* a foto nunca vai para a tabela de perfil: ela vive no armazenamento local
         (ou no Supabase Storage, quando configurado) e é lida por auth.getAvatar */
      const dbPayload = Object.assign({}, payload);
      delete dbPayload.avatar_url;

      if (ensureClient() && s.mode === 'supabase') {
        try {
          const { error } = await client.from('profiles').upsert(Object.assign({ id: s.user.id }, dbPayload));
          if (!error) return { error: null };
        } catch (_) {}
      }
      const current = util.readJSON(KEYS.profile, {}) || {};
      const localPayload = Object.assign({}, payload);
      delete localPayload.avatar_url;
      util.writeJSON(KEYS.profile, Object.assign(current, localPayload));
      return { error: null };
    },

    /* ── Foto de perfil ────────────────────────────────────────────────── */
    /** Guarda a foto (data URL já reduzida) para a conta atual */
    saveAvatar(dataUrl) {
      const s = localAuth.currentSession();
      const key = KEYS.avatar + ':' + (s && s.user ? s.user.id : 'anon');
      return util.writeJSON(key, dataUrl || '');
    },

    /** Foto da conta atual (ou null) */
    getAvatar() {
      const s = localAuth.currentSession();
      const key = KEYS.avatar + ':' + (s && s.user ? s.user.id : 'anon');
      return util.readJSON(key, null);
    },

    /** Remove a foto da conta atual */
    clearAvatar() {
      const s = localAuth.currentSession();
      util.remove(KEYS.avatar + ':' + (s && s.user ? s.user.id : 'anon'));
    },

    /**
     * Lê o arquivo escolhido, recorta no centro em quadrado e reduz para
     * 320px — a foto fica leve o bastante para guardar sem pesar.
     */
    async readAvatarFile(file, size) {
      const px = size || 320;
      const dataUrl = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = reject;
        fr.readAsDataURL(file);
      });
      const img = await new Promise((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = dataUrl;
      });
      const canvas = document.createElement('canvas');
      canvas.width = px; canvas.height = px;
      const ctx = canvas.getContext('2d');
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      ctx.drawImage(img, sx, sy, side, side, 0, 0, px, px);
      return canvas.toDataURL('image/jpeg', 0.85);
    },


    /* ── Teste vocacional ─────────────────────────────────────────────── */
    /** Histórico de resultados (mais recente primeiro; guarda até 20) */
    getQuizHistory() { return util.readJSON(KEYS.quizHistory, []) || []; },

    saveQuizResult(result) {
      util.writeJSON(KEYS.quiz, result);
      const history = auth.getQuizHistory();
      history.unshift(result);
      const kept = history.slice(0, 20);
      util.writeJSON(KEYS.quizHistory, kept);
      auth.saveProfile({
        last_quiz_at: result.finishedAt,
        last_quiz_top: result.top[0] && result.top[0].id,
        tests_done: kept.length
      });
      return true;
    },

    /** Nº de testes já concluídos (nunca menor que 1 se existe resultado) */
    quizCount() {
      const history = auth.getQuizHistory();
      if (history.length) return history.length;
      const last = auth.getQuizResult();
      return last ? (last.mode === 'local' ? 1 : 1) : 0;
    },
    getQuizResult() { return util.readJSON(KEYS.quiz, null); },
    saveQuizDraft(draft) { util.writeJSON(KEYS.quizDraft, draft); },
    getQuizDraft() { return util.readJSON(KEYS.quizDraft, null); },
    clearQuizDraft() { util.remove(KEYS.quizDraft); },
    clearQuiz() { util.remove(KEYS.quiz); util.remove(KEYS.quizDraft); }
  };

  /* ── Tema (compartilhado por todas as páginas) ────────────────────────── */
  const theme = {
    apply() {
      const saved = localStorage.getItem(KEYS.theme);
      if (saved) document.documentElement.setAttribute('data-theme', saved);
    },
    toggle() {
      const html = document.documentElement;
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem(KEYS.theme, next);
      return next;
    },
    bind(button) {
      if (!button) return;
      button.addEventListener('click', () => theme.toggle());
    }
  };

  theme.apply();

  /* ── Exporta ──────────────────────────────────────────────────────────── */
  global.RMO = { auth, util, theme, CONFIG, KEYS };
})(window);
