/* ============================================================================
   RMO · Dados do teste vocacional
   ----------------------------------------------------------------------------
   ⚠️ CONTEÚDO PROVISÓRIO (licenciado do modelo Educa Mais Brasil / Gardner).
   As 32 afirmações abaixo serão substituídas pelas originais do RMO.
   Para trocar: mantenha a estrutura { id, dimension, weight, text } e o
   motor de pontuação continua funcionando sem alteração.

   Escala de resposta (Likert de 4 pontos) e regra de cálculo:
     pontos da dimensão  = Σ (peso da afirmação × peso da alternativa)
     máximo da dimensão  = Σ (peso da afirmação × 4)
     percentual          = pontos ÷ máximo × 100

   Escala de 7 pontos (as mesmas alternativas das afirmações):
     1 Discordo totalmente
     2 Discordo
     3 Discordo em partes
     4 Neutro
     5 Concordo em partes
     6 Concordo
     7 Concordo totalmente
   "Neutro" é o ponto do meio (4 de 7): não soma nem subtrai tendência.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ── Alternativas (mesma escala em todas as perguntas) ─────────────────── */
  const SCALE = [
    { prefix: '1', weight: 1, label: 'Discordo totalmente' },
    { prefix: '2', weight: 2, label: 'Discordo' },
    { prefix: '3', weight: 3, label: 'Discordo em partes' },
    { prefix: '4', weight: 4, label: 'Neutro' },
    { prefix: '5', weight: 5, label: 'Concordo em partes' },
    { prefix: '6', weight: 6, label: 'Concordo' },
    { prefix: '7', weight: 7, label: 'Concordo totalmente' }
  ];

  /* ── As 8 dimensões (inteligências) ────────────────────────────────────── */
  const DIMENSIONS = {
    linguistic: {
      id: 'linguistic',
      name: 'Linguística',
      short: 'Comunicação',
      color: '#5B4FD9',
      summary: 'Capacidade de se comunicar com clareza — falando, escrevendo, contando histórias e convencendo.',
      careers: ['Jornalismo', 'Direito', 'Letras', 'Publicidade e Propaganda', 'Relações Públicas', 'Pedagogia']
    },
    logical: {
      id: 'logical',
      name: 'Lógico-matemática',
      short: 'Raciocínio',
      color: '#2E7DD9',
      summary: 'Facilidade com números, padrões, hipóteses e problemas que pedem raciocínio estruturado.',
      careers: ['Engenharia', 'Ciência da Computação', 'Estatística', 'Ciências Econômicas', 'Física', 'Matemática']
    },
    spatial: {
      id: 'spatial',
      name: 'Espacial',
      short: 'Visual',
      color: '#2EC4A9',
      summary: 'Percepção de formas, cores, proporções e de como as coisas ficam no espaço — criar e visualizar.',
      careers: ['Arquitetura', 'Design Gráfico', 'Design de Interiores', 'Design de Produto', 'Fotografia', 'Cinema']
    },
    bodily: {
      id: 'bodily',
      name: 'Corporal-cinestésica',
      short: 'Movimento',
      color: '#F59E0B',
      summary: 'Aprender fazendo e expressar pelo corpo: coordenação, ritmo, contato físico e destreza.',
      careers: ['Educação Física', 'Fisioterapia', 'Teatro', 'Dança', 'Medicina', 'Psicologia']
    },
    intrapersonal: {
      id: 'intrapersonal',
      name: 'Intrapessoal',
      short: 'Autoconhecimento',
      color: '#8B5CF6',
      summary: 'Entender as próprias emoções, limites e objetivos — e usar isso para decidir e se organizar.',
      careers: ['Psicologia', 'Filosofia', 'Direito', 'Ciências Sociais', 'Relações Internacionais', 'Sociologia']
    },
    interpersonal: {
      id: 'interpersonal',
      name: 'Interpessoal',
      short: 'Pessoas',
      color: '#F06060',
      summary: 'Ler as pessoas, criar empatia, mediar conflitos e trabalhar em grupo com naturalidade.',
      careers: ['Psicologia', 'Gestão de RH', 'Medicina', 'Pedagogia', 'Serviço Social', 'Ciência Política']
    },
    naturalist: {
      id: 'naturalist',
      name: 'Naturalista',
      short: 'Natureza',
      color: '#22C55E',
      summary: 'Interesse pelo mundo natural, por seres vivos, climas e pela relação entre ambiente e sociedade.',
      careers: ['Ciências Biológicas', 'Medicina Veterinária', 'Nutrição', 'Geologia', 'Agronomia', 'Oceanografia']
    },
    musical: {
      id: 'musical',
      name: 'Musical',
      short: 'Música',
      color: '#EC4899',
      summary: 'Sensibilidade para sons, ritmos, timbres e melodias — perceber, criar e reproduzir.',
      careers: ['Música', 'Produção Musical', 'Musicoterapia', 'Produção Audiovisual', 'Canto']
    }
  };

  /* ── 32 afirmações (4 por dimensão; peso 2 nas marcadas) ───────────────── */
  const QUESTIONS = [
    { id: 1,  dimension: 'naturalist',    weight: 1, text: 'Prefiro atividades ao ar livre.' },
    { id: 2,  dimension: 'logical',       weight: 1, text: 'Possuo habilidade e capacidade de entender, criar e sistematizar padrões.' },
    { id: 3,  dimension: 'interpersonal', weight: 2, text: 'Eu me sinto confortável em conviver com grandes grupos.' },
    { id: 4,  dimension: 'intrapersonal', weight: 1, text: 'Tenho facilidade em executar várias tarefas ao mesmo tempo sem necessariamente ter uma rotina.' },
    { id: 5,  dimension: 'spatial',       weight: 1, text: 'Tenho facilidade em correlacionar minhas emoções a imagens, cenários e cores.' },
    { id: 6,  dimension: 'interpersonal', weight: 1, text: 'Costumo interpretar palavras, gestos e objetivos subentendidos em uma conversa.' },
    { id: 7,  dimension: 'bodily',        weight: 1, text: 'Eu me adapto às situações, mesmo que elas sejam complicadas ou delicadas.' },
    { id: 8,  dimension: 'musical',       weight: 2, text: 'Gosto de tocar instrumentos musicais.' },
    { id: 9,  dimension: 'logical',       weight: 1, text: 'Ao construir pensamentos e ideias, costumo fundamentá-los em argumentos concretos.' },
    { id: 10, dimension: 'spatial',       weight: 2, text: 'Consigo visualizar projetos claramente, antes mesmo de fazer os primeiros rascunhos.' },
    { id: 11, dimension: 'bodily',        weight: 1, text: 'Normalmente consigo ler nas entrelinhas o que uma pessoa quer dizer, mas tenho dificuldades em expressar com palavras.' },
    { id: 12, dimension: 'intrapersonal', weight: 2, text: 'Eu me conheço, compreendo minhas emoções e limites.' },
    { id: 13, dimension: 'interpersonal', weight: 1, text: 'Eu me considero muito empático.' },
    { id: 14, dimension: 'spatial',       weight: 1, text: 'Gosto de identificar detalhes, pois valorizo a estética.' },
    { id: 15, dimension: 'intrapersonal', weight: 1, text: 'Valorizo tarefas que possam desenvolver o meu lado pessoal e minhas relações.' },
    { id: 16, dimension: 'logical',       weight: 1, text: 'Eu me interesso por planilhas e gráficos e gosto de explicar aos outros.' },
    { id: 17, dimension: 'intrapersonal', weight: 1, text: 'Mantenho o foco em atividades que possuo maior domínio, mas não deixo de trabalhar pontos de melhoria em mim.' },
    { id: 18, dimension: 'linguistic',    weight: 1, text: 'Eu gosto de escrever e sensibilizar o outro através de palavras.' },
    { id: 19, dimension: 'interpersonal', weight: 1, text: 'Procuro ajudar os outros a resolverem os seus problemas.' },
    { id: 20, dimension: 'linguistic',    weight: 1, text: 'Prefiro expressar o meu ponto de vista de maneira mais ponderada e comedida.' },
    { id: 21, dimension: 'spatial',       weight: 1, text: 'Prefiro atuar na criação ao invés da execução de uma tarefa.' },
    { id: 22, dimension: 'naturalist',    weight: 1, text: 'Eu costumo viajar para lugares que tenham cachoeiras, praias e montanhas.' },
    { id: 23, dimension: 'bodily',        weight: 2, text: 'Frequentemente utilizo o meu corpo para expressar emoções.' },
    { id: 24, dimension: 'linguistic',    weight: 2, text: 'Eu tenho facilidade em negociar, motivar e convencer as pessoas e não me preocupo com o que vão pensar.' },
    { id: 25, dimension: 'naturalist',    weight: 1, text: 'As pessoas do meu convívio me consideram aventureiro.' },
    { id: 26, dimension: 'musical',       weight: 1, text: 'Recebo elogios de amigos por criar melodias que lhes agradam.' },
    { id: 27, dimension: 'bodily',        weight: 1, text: 'Eu aprendo com facilidade e procuro utilizar novas ferramentas para qualquer atividade.' },
    { id: 28, dimension: 'logical',       weight: 2, text: 'Prefiro resolver problemas complexos que envolvam números.' },
    { id: 29, dimension: 'linguistic',    weight: 1, text: 'Gosto de expressar sentimentos verbalmente para as pessoas.' },
    { id: 30, dimension: 'musical',       weight: 1, text: 'Possuo habilidades para reconhecer notas musicais provenientes de qualquer tipo de objeto.' },
    { id: 31, dimension: 'musical',       weight: 1, text: 'Utilizo meu tempo livre para ouvir diferentes músicas e associá-las a outras composições.' },
    { id: 32, dimension: 'naturalist',    weight: 2, text: 'Valorizo áreas do conhecimento que envolvam a natureza.' }
  ];

  /* ── Motor de pontuação ────────────────────────────────────────────────── */
  const engine = {
    dimensions: DIMENSIONS,
    scale: SCALE,
    questions: QUESTIONS,

    /** Respostas no formato { questionId: prefix } → resultado completo */
    score(answers) {
      const maxWeight = SCALE.reduce((m, a) => Math.max(m, a.weight), 1);
      const ids = Object.keys(DIMENSIONS);

      const rows = ids.map(id => {
        const dim = DIMENSIONS[id];
        const items = QUESTIONS.filter(q => q.dimension === id);
        let points = 0;
        let max = 0;

        items.forEach(q => {
          const prefix = answers[q.id];
          const alt = SCALE.find(a => a.prefix === String(prefix));
          const chosen = alt ? alt.weight : 0;
          points += q.weight * chosen;
          max += q.weight * maxWeight;
        });

        const percent = max > 0 ? (points / max) * 100 : 0;
        return {
          id: dim.id,
          name: dim.name,
          short: dim.short,
          color: dim.color,
          summary: dim.summary,
          careers: dim.careers.slice(),
          points,
          max,
          percent: Math.round(percent)
        };
      });

      const sorted = rows.slice().sort((a, b) => b.percent - a.percent || a.name.localeCompare(b.name, 'pt-BR'));

      return {
        finishedAt: new Date().toISOString(),
        total: QUESTIONS.length,
        answered: Object.keys(answers).filter(k => answers[k]).length,
        ranked: sorted,
        top: sorted.slice(0, 3),
        others: sorted.slice(3)
      };
    },

    /** Resultado dominante principal */
    primary(result) {
      return result && result.top && result.top[0] ? result.top[0] : null;
    }
  };

  global.RMOQuiz = engine;
})(window);
