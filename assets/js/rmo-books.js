/* ==========================================================================
   RMO — Biblioteca de conteúdos
   Fichas de leitura montadas a partir dos livros da pasta E:/livros.
   Cada ficha traz: o tema, as ideias centrais (com paráfrase do livro),
   um exercício prático, uma frase curta de destaque e a dimensão do teste
   vocacional com que a obra conversa.

   O texto é paráfrase e síntese: nenhuma passagem longa é copiada.
   ========================================================================== */
(function (global) {
  'use strict';

  /* cores por dimensão — os nomes vêm de rmo-quiz-data.js (fonte única) */
  const DIM_COLORS = {
    linguistic:   '#7B6FEF',
    logical:      '#3B82F6',
    spatial:      '#2EC4A9',
    musical:      '#EC4899',
    bodily:       '#F59E0B',
    interpersonal:'#F06060',
    intrapersonal:'#8B5CF6',
    naturalist:   '#22C55E'
  };

  /** Nome e cor de uma dimensão, lendo o quiz quando ele estiver carregado */
  function dimInfo(id) {
    const quiz = global.RMOQuiz;
    let name = id, color = DIM_COLORS[id] || '#5B4FD9';
    if (quiz && quiz.dimensions && quiz.dimensions[id]) {
      const d = quiz.dimensions[id];
      name = d.name || name;
      color = d.color || color;
    }
    return { id, name, color };
  }

  /* categorias da biblioteca */
  const CATEGORIES = [
    { id: 'autoconhecimento', label: 'Autoconhecimento', color: '#8B5CF6' },
    { id: 'habitos',          label: 'Hábitos e mente',  color: '#5B4FD9' },
    { id: 'comunicacao',      label: 'Comunicação',      color: '#F06060' },
    { id: 'lideranca',        label: 'Liderança',        color: '#2EC4A9' },
    { id: 'estudo',           label: 'Estudo e memória', color: '#F59E0B' }
  ];

  const BOOKS = [
    {
      id: 'coragem-de-ser-voce-mesmo',
      file: 'assets/livros/a-coragem-de-ser-voce-mesmo.pdf',
      title: 'A coragem de ser você mesmo',
      subtitle: 'A busca pelo verdadeiro pertencimento e a coragem de ficar só',
      author: 'Brené Brown',
      year: 2021,
      original: 'Braving the Wilderness',
      category: 'autoconhecimento',
      dims: ['intrapersonal', 'interpersonal'],
      minutes: 9,
      level: 'Acessível',
      color: '#8B5CF6',
      pitch: 'Pertencer de verdade não é ser igual a todo mundo: é manter a própria voz dentro do grupo.',
      why: 'Para quem sente que precisa escolher entre ser aceito e ser honesto consigo. Atravessa a fase de escolha de curso e de grupo, quando a pressão para "se encaixar" é mais forte.',
      ideas: [
        {
          title: 'Pertencimento não é o mesmo que se encaixar',
          text: 'Encaixar-se é se moldar ao que o grupo espera, e isso custa caro: a pessoa começa a se avaliar pelos olhos dos outros. Pertencer é outra coisa — é ser aceito sem abrir mão de quem você é. Brown mostra que a segunda versão exige coragem, porque quase sempre começa com um período de solidão.'
        },
        {
          title: 'A coragem de ficar só é uma habilidade',
          text: 'Ficar só com os próprios pensamentos assusta, e por isso muita gente troca a própria opinião pela do grupo. A autora trata essa coragem como treino: suportar o desconforto de discordar sem se afastar das pessoas, sem agredir e sem se calar.'
        },
        {
          title: 'Confiança se constrói em pequenos gestos',
          text: 'Brown descreve sete elementos que sustentam a confiança — como ser confiável, aceitar os limites do outro e não julgar. A ideia central: confiança não é um sentimento que aparece pronto, é o resultado de gestos repetidos e pequenos.'
        },
        {
          title: 'Debater ideias sem destruir pessoas',
          text: 'Um dos capítulos trata de como discutir posições diferentes sem humilhar quem pensa diferente. A proposta é separar a crítica à ideia do ataque à pessoa — o que vale tanto numa sala de aula quanto num grupo de amigos ou numa entrevista de emprego.'
        },
        {
          title: 'Bravejar junto: força e gentileza ao mesmo tempo',
          text: 'A imagem final do livro é "costas fortes, fronte suave, coração indomado": firmeza nos próprios valores, delicadeza no trato com as pessoas e coragem para não desistir do que se acredita.'
        }
      ],
      exercise: {
        title: 'Inventário de encaixe x pertencimento',
        text: 'Liste três situações recentes em que você mudou de opinião só para não destoar do grupo. Para cada uma, escreva o que você realmente pensava. Depois escolha a mais leve e conte essa opinião em voz alta para alguém de confiança, sem se justificar.'
      },
      quote: 'Pertencer de verdade começa quando você para de se moldar para caber.',
      careers: ['Psicologia', 'Recursos Humanos', 'Pedagogia', 'Assistência Social', 'Jornalismo']
    },
    {
      id: 'poder-do-habito',
      file: 'assets/livros/o-poder-do-habito.pdf',
      title: 'O Poder do Hábito',
      subtitle: 'Por que fazemos o que fazemos e como mudar',
      author: 'Charles Duhigg',
      year: 2012,
      original: 'The Power of Habit',
      category: 'habitos',
      dims: ['intrapersonal', 'logical'],
      minutes: 12,
      level: 'Intermediário',
      color: '#5B4FD9',
      pitch: 'Todo hábito tem três partes — deixa, rotina e recompensa — e é por elas que se muda o resto.',
      why: 'A rotina de estudo não depende só de vontade: depende de gatilhos e recompensas. Para quem estuda, procrastina e não entende por quê.',
      ideas: [
        {
          title: 'O loop do hábito',
          text: 'Duhigg populariza o ciclo formado por uma deixa (o gatilho que dispara a ação), uma rotina (o comportamento em si) e uma recompensa (o alívio ou prazer que vem depois). O cérebro aprende o ciclo e passa a executá-lo sem gastar atenção — é isso que torna um hábito tão automático e tão difícil de perceber.'
        },
        {
          title: 'Não se apaga um hábito: troca-se a rotina',
          text: 'A conclusão mais útil do livro: a deixa e a recompensa costumam continuar as mesmas; o que se muda é a rotina do meio. Quem quer parar de procrastinar precisa descobrir qual recompensa a fuga está entregando — descanso, alívio da ansiedade, sensação de controle — e oferecer outro caminho para ela.'
        },
        {
          title: 'A regra de ouro da mudança',
          text: 'Para trocar uma rotina é preciso manter a deixa e a recompensa, e substituir só o comportamento. Duhigg conta o caso de pessoas que pararam de roer as unhas ou de comprar por impulso anotando o gatilho e testando substituições até achar uma que entregasse a mesma recompensa.'
        },
        {
          title: 'Hábitos-chave puxam os outros',
          text: 'Alguns hábitos funcionam como pedras angulares: mexer neles reorganiza uma porção da vida. Começar a registrar o que se faz no dia costuma afetar alimentação, sono e estudo ao mesmo tempo — não porque a pessoa "ficou disciplinada", mas porque o registro cria pontos de decisão.'
        },
        {
          title: 'Vontade é um músculo que se cansa',
          text: 'O livro mostra que a força de vontade se esgota ao longo do dia e que ambientes com muitas decisões pequenas consomem essa reserva. Por isso transformar decisões em hábitos é mais eficiente do que confiar no esforço constante.'
        }
      ],
      exercise: {
        title: 'Desmonte um hábito em três partes',
        text: 'Escolha um hábito que atrapalha seus estudos (ex.: pegar o celular no meio da tarefa). Anote, por três dias: o que aconteceu antes (deixa), o que você fez (rotina) e o que sentiu depois (recompensa). No quarto dia, troque só a rotina por algo que entregue a mesma recompensa.'
      },
      quote: 'Você não elimina um hábito — você o substitui.',
      careers: ['Psicologia', 'Educação Física', 'Gestão', 'Neurociência', 'Design de comportamento']
    },
    {
      id: 'quebrando-o-habito-de-ser-voce-mesmo',
      file: 'assets/livros/quebrando-o-habito-de-ser-voce-mesmo.pdf',
      title: 'Quebrando o hábito de ser você mesmo',
      subtitle: 'Como desconstruir a sua mente e criar uma nova',
      author: 'Joe Dispenza',
      year: 2018,
      original: 'Breaking the Habit of Being Yourself',
      category: 'habitos',
      dims: ['intrapersonal', 'naturalist'],
      minutes: 14,
      level: 'Avançado',
      color: '#6D28D9',
      pitch: 'A maior parte do que você chama de personalidade é hábito repetido — e hábito se pode treinar de novo.',
      why: 'Para quem acredita que "não nasceu para estudar" ou "não tem jeito". O livro argumenta que pensamento repetido vira padrão cerebral, e padrão cerebral se treina.',
      ideas: [
        {
          title: 'Personalidade como hábito',
          text: 'Dispenza parte de uma ideia provocativa: grande parte do que chamamos de personalidade é um conjunto de pensamentos, emoções e reações repetidos até virar automático. Se é hábito, é treinável — e a mudança passa por quebrar a repetição, não por esperar força de vontade.'
        },
        {
          title: 'Pensamento e sentimento em ciclo',
          text: 'O livro descreve um ciclo em que o pensamento gera a emoção e a emoção reforça o pensamento. Quando esse circuito se repete, ele se torna o "estado de ser" padrão, e a pessoa passa a agir para confirmar o que já sente. Sair do ciclo exige uma pausa consciente entre o gatilho e a reação.'
        },
        {
          title: 'Ambiente, corpo e tempo',
          text: 'Os três "inimigos" citados na obra: o ambiente que nos condiciona, o corpo que pede a emoção de sempre e o tempo, que nos faz prever o amanhã com base no ontem. A proposta é criar um intervalo em que a pessoa aja diferente do previsto — o que o autor chama de viver no desconhecido.'
        },
        {
          title: 'Neuroplasticidade e prática mental',
          text: 'Dispenza reúne pesquisas sobre neuroplasticidade para sustentar que ensaiar mentalmente uma ação muda o cérebro de modo parecido com a execução real. É a base do treino de visualização: imaginar com detalhe, repetidamente, o comportamento que se quer instalar.'
        },
        {
          title: 'Meditação como treino de atenção',
          text: 'O autor propõe uma prática meditativa de observação de pensamentos, para que a pessoa note o padrão sem ser arrastada por ele. O ponto prático não é espiritual: é perceber o automatismo antes de agir.'
        }
      ],
      exercise: {
        title: 'Ensaio mental de 5 minutos',
        text: 'Escolha um comportamento que quer instalar (ex.: sentar para estudar sem abrir o celular). Antes de dormir, feche os olhos e imagine a cena inteira por 5 minutos: o lugar, o som, o gesto de deixar o celular longe, a primeira página. Repita por duas semanas e anote o que mudou.'
      },
      quote: 'Se você ensaiar o mesmo pensamento todo dia, ele se torna a sua personalidade.',
      careers: ['Neurociência', 'Psicologia', 'Medicina', 'Educação', 'Esporte de alto rendimento']
    },
    {
      id: 'um-novo-mundo',
      file: 'assets/livros/um-novo-mundo.pdf',
      title: 'Um Novo Mundo',
      subtitle: 'O desabrochar da consciência humana',
      author: 'Eckhart Tolle',
      year: 2005,
      original: 'A New Earth',
      category: 'autoconhecimento',
      dims: ['intrapersonal', 'naturalist'],
      minutes: 11,
      level: 'Avançado',
      color: '#8B5CF6',
      pitch: 'A maior parte do sofrimento vem de uma narrativa sobre você que insiste em se defender.',
      why: 'Para quem vive comparando-se e ansioso pelo futuro. Ajuda a separar "eu fracassei nesta prova" de "eu sou um fracasso" — distinção que muda a relação com o erro.',
      ideas: [
        {
          title: 'O ego é uma construção, não uma essência',
          text: 'Tolle usa "ego" para nomear a identidade que se forma por identificação com coisas: o que eu tenho, o que eu faço, o que os outros acham de mim. Essa identidade precisa ser defendida o tempo todo, e é daí que vem boa parte da ansiedade e da comparação.'
        },
        {
          title: 'As palavras não são a coisa',
          text: 'O autor alerta que nomear algo não é conhecê-lo. Quando confundimos o rótulo com a realidade, perdemos a capacidade de olhar de novo — e isso vale para pessoas, inclusive para nós mesmos.'
        },
        {
          title: 'Estar presente como prática',
          text: 'A proposta central é treinar a atenção para o momento presente, em vez de viver no passado (que já passou) ou no futuro (que ainda não existe). Não se trata de abandonar planos, mas de não morar na antecipação.'
        },
        {
          title: 'A dor acumulada e como ela se repete',
          text: 'Tolle descreve o "corpo de dor": emoções antigas não resolvidas que voltam em situações parecidas. Reconhecer o padrão, em vez de agir a partir dele, é o que interrompe a repetição.'
        },
        {
          title: 'Aceitação sem passividade',
          text: 'Aceitar não é concordar com tudo: é parar de gastar energia negando o que já aconteceu, para poder agir sobre o que ainda pode mudar.'
        }
      ],
      exercise: {
        title: 'De "eu sou" para "eu fiz"',
        text: 'Durante uma semana, toda vez que se pegar dizendo "eu sou um fracasso / burro / ruim nisso", reescreva a frase como um fato datado: "eu fui mal nesta prova porque não revisei". Anote as duas versões lado a lado e observe qual delas leva a uma ação.'
      },
      quote: 'Você não é os seus pensamentos; você é quem os percebe.',
      careers: ['Filosofia', 'Psicologia', 'Psiquiatria', 'Escrita', 'Educação']
    },
    {
      id: 'monge-e-o-executivo',
      file: 'assets/livros/o-monge-e-o-executivo.pdf',
      title: 'O Monge e o Executivo',
      subtitle: 'Uma história sobre a essência da liderança',
      author: 'James C. Hunter',
      year: 1998,
      original: 'The Servant',
      category: 'lideranca',
      dims: ['interpersonal', 'linguistic'],
      minutes: 8,
      level: 'Acessível',
      color: '#2EC4A9',
      pitch: 'Liderar não é mandar: é servir às pessoas que estão sob a sua responsabilidade.',
      why: 'Trabalho em grupo, monitoria, estágio, primeiro emprego: o livro dá vocabulário para a diferença entre autoridade e poder.',
      ideas: [
        {
          title: 'Poder x autoridade',
          text: 'O livro retoma a distinção clássica de Max Weber: poder é a capacidade de coagir alguém a fazer a sua vontade por posição ou força; autoridade é a influência que a pessoa conquista por quem ela é e por como trata os outros. Quem só tem poder precisa estar presente para ser obedecido.'
        },
        {
          title: 'Liderança é servir',
          text: 'A tese central: liderar é identificar e atender as necessidades legítimas das pessoas, não satisfazer todos os desejos. Servir exige saber a diferença entre o que a pessoa quer agora e o que ela precisa para crescer.'
        },
        {
          title: 'O velho paradigma',
          text: 'O protagonista começa pensando em liderança como controle e status. O livro mostra como esse modelo se esgota: gera obediência e desgaste, não comprometimento.'
        },
        {
          title: 'Amor como comportamento, não sentimento',
          text: 'O autor define amor, no contexto da liderança, como um conjunto de comportamentos observáveis — paciência, gentileza, honestidade, compromisso, autossacrifício. Não é afeto, é prática.'
        },
        {
          title: 'A escolha e a recompensa',
          text: 'Os dois últimos capítulos tratam da decisão diária de agir assim e do retorno que vem com o tempo: confiança, ambiente seguro e pessoas que querem ficar.'
        }
      ],
      exercise: {
        title: 'Um gesto de autoridade por dia',
        text: 'Durante uma semana, escolha uma pessoa com quem você convive (grupo de trabalho, turma, casa) e faça um gesto concreto de serviço: ouvir sem interromper, reconhecer um esforço em público, assumir uma tarefa chata. Anote o que mudou na conversa seguinte.'
      },
      quote: 'Autoridade se conquista; poder se impõe.',
      careers: ['Gestão', 'Administração', 'Recursos Humanos', 'Educação', 'Enfermagem']
    },
    {
      id: 'linguagem-corporal',
      file: 'assets/livros/linguagem-corporal.pdf',
      title: 'Desvendando os segredos da linguagem corporal',
      subtitle: 'Como o corpo fala antes das palavras',
      author: 'Allan e Barbara Pease',
      year: 2004,
      original: 'The Definitive Book of Body Language',
      category: 'comunicacao',
      dims: ['interpersonal', 'bodily'],
      minutes: 7,
      level: 'Acessível',
      color: '#F06060',
      pitch: 'Gestos contam uma história — mas só fazem sentido em conjunto e no contexto.',
      why: 'Entrevistas, apresentações e trabalho em equipe: aprender a ler o que o corpo diz e a controlar o que o seu diz sem querer.',
      ideas: [
        {
          title: 'A maior parte da comunicação não é verbal',
          text: 'Os autores defendem que expressões faciais e movimentos do corpo carregam a maior parte da mensagem. O ponto prático: quando palavra e corpo se contradizem, as pessoas tendem a acreditar no corpo.'
        },
        {
          title: 'Gestos vêm em conjunto',
          text: 'Um gesto isolado não significa nada. Braços cruzados podem ser frio, costume ou defesa — só o conjunto (postura, rosto, contexto) permite interpretar. O livro insiste nesse aviso para evitar leituras simplistas.'
        },
        {
          title: 'Território e espaço pessoal',
          text: 'Há distâncias confortáveis para conversa íntima, social e pública, e elas variam com cultura e vínculo. Invadir o espaço do outro gera desconforto mesmo sem palavra alguma.'
        },
        {
          title: 'Mãos e rosto',
          text: 'A palma aberta costuma transmitir honestidade; mãos escondidas, tensão. As mãos no rosto aparecem quando há dúvida ou desconforto. O aperto de mão é descrito como um dos primeiros sinais que a pessoa registra sobre você.'
        },
        {
          title: 'Postura e abertura',
          text: 'Posturas abertas favorecem a conversa; posturas fechadas (braços e pernas cruzados, corpo virado para a saída) indicam resistência ou pressa. Ajustar a própria postura costuma mudar o tom da interação.'
        }
      ],
      exercise: {
        title: 'Observação sem julgamento',
        text: 'Assista a 10 minutos de uma entrevista ou aula em vídeo sem som. Anote três momentos em que o corpo do entrevistado mudou. Depois assista com som e verifique se a mudança coincidiu com uma pergunta difícil, uma pausa ou um assunto novo.'
      },
      quote: 'Um gesto isolado não diz nada; o conjunto diz quase tudo.',
      careers: ['Comunicação Social', 'Relações Públicas', 'Direito', 'Vendas', 'Teatro']
    },
    {
      id: 'mais-esperto-que-o-diabo',
      file: 'assets/livros/mais-esperto-que-o-diabo.pdf',
      title: 'Mais Esperto que o Diabo',
      subtitle: 'A liberdade de escolher os próprios pensamentos',
      author: 'Napoleon Hill',
      year: 1938,
      original: 'Outwitting the Devil',
      category: 'habitos',
      dims: ['intrapersonal', 'linguistic'],
      minutes: 10,
      level: 'Intermediário',
      color: '#3B2FB5',
      pitch: 'O maior obstáculo entre você e o que quer é o piloto automático que você não questiona.',
      why: 'Escrito como entrevista, o livro é uma conversa sobre indecisão, procrastinação e medo de opinar — os mesmos freios que aparecem na hora de escolher uma carreira.',
      ideas: [
        {
          title: 'O "derrotismo" como hábito',
          text: 'Hill usa a palavra "drifting" para o hábito de deixar a vida correr sem direção, aceitando as circunstâncias em vez de decidir. Não é preguiça declarada: é a ausência de decisão, que se instala aos poucos.'
        },
        {
          title: 'Indecisão é a raiz',
          text: 'O livro aponta a indecisão como o hábito que abre espaço para todos os outros medos. A recomendação prática é decidir com o que se sabe hoje, em vez de esperar certeza total — que nunca chega.'
        },
        {
          title: 'Pensamento tem consequência',
          text: 'A obra defende que o pensamento dominante molda o comportamento e, por consequência, o resultado. A ideia não é mágica: quem se repete "não vou conseguir" evita as situações em que poderia conseguir.'
        },
        {
          title: 'A força da adversidade',
          text: 'Hill insiste que as dificuldades podem funcionar como treino, não como sentença. O critério é o que a pessoa faz com o fracasso: investiga a causa ou o transforma em identidade.'
        },
        {
          title: 'Definir um propósito',
          text: 'A saída proposta é ter um objetivo definido e mensurável, e revisar as decisões diárias à luz dele. Sem alvo, qualquer caminho parece igualmente válido.'
        }
      ],
      exercise: {
        title: 'A decisão pendente',
        text: 'Faça a lista das decisões que você está adiando (curso, área, projeto, conversa). Escolha a que mais pesa, defina uma data para decidir e escreva a menor ação possível para começar hoje — um e-mail, uma pergunta, uma pesquisa de 20 minutos.'
      },
      quote: 'A indecisão é o terreno onde todos os medos crescem.',
      careers: ['Administração', 'Empreendedorismo', 'Marketing', 'Direito', 'Gestão de projetos']
    },
    {
      id: 'dez-habitos-da-memorizacao',
      file: 'assets/livros/os-10-habitos-da-memorizacao.pdf',
      title: 'Os 10 hábitos da memorização',
      subtitle: 'Como desenvolver e manter uma memória poderosa',
      author: 'Renato Alves',
      year: 2009,
      original: 'Os 10 Hábitos da Memorização',
      category: 'estudo',
      dims: ['logical', 'linguistic'],
      minutes: 9,
      level: 'Acessível',
      color: '#F59E0B',
      pitch: 'Memória boa não é dom: é atenção organizada e revisão no tempo certo.',
      why: 'Direto ao ponto para quem estuda para provas: explica por que esquecemos e o que fazer na prática.',
      ideas: [
        {
          title: 'Por que esquecemos',
          text: 'O autor lista causas concretas do esquecimento: falta de atenção na hora de registrar, desorganização, excesso de informação e fadiga mental. A mensagem é que a maioria dos "problemas de memória" é problema de método.'
        },
        {
          title: 'Atenção antes de técnica',
          text: 'Nada se fixa sem atenção. Antes de qualquer truque de memorização, o livro insiste em reduzir distração e registrar a informação com foco — o que hoje significa, quase sempre, deixar o celular longe.'
        },
        {
          title: 'Organização como atalho',
          text: 'Quem organiza o material (por temas, cores, mapas) encontra a informação depois. A memória funciona melhor com estrutura do que com volume.'
        },
        {
          title: 'Menos decoreba, mais compreensão',
          text: 'Um dos hábitos é justamente esse: entender a lógica do conteúdo antes de tentar decorar. O que faz sentido se fixa com menos repetição.'
        },
        {
          title: 'Revisão espaçada',
          text: 'O livro recomenda revisar em intervalos crescentes — logo depois de estudar, no dia seguinte, na semana seguinte. É a mesma ideia hoje chamada de repetição espaçada, uma das técnicas com mais evidência em aprendizagem.'
        }
      ],
      exercise: {
        title: 'Revisão em três tempos',
        text: 'Escolha um conteúdo estudado nesta semana. Revise em três momentos: hoje, em 5 minutos; amanhã, em 3 minutos; daqui a sete dias, em 2 minutos. Antes de cada revisão, tente lembrar sem olhar o material e só depois confira o que faltou.'
      },
      quote: 'A memória não falha por falta de espaço: falha por falta de organização.',
      careers: ['Medicina', 'Direito', 'Engenharia', 'Concurso público', 'Pesquisa acadêmica']
    }
  ];

  const CATEGORY_BY_ID = {};
  CATEGORIES.forEach(c => { CATEGORY_BY_ID[c.id] = c; });

  const BOOK_BY_ID = {};
  BOOKS.forEach(b => { BOOK_BY_ID[b.id] = b; });

  /** Fichas que conversam com uma dimensão do teste */
  function byDimension(dimId) {
    return BOOKS.filter(b => (b.dims || []).indexOf(dimId) !== -1);
  }

  global.RMOBooks = {
    dimInfo: dimInfo,
    CATEGORIES: CATEGORIES,
    BOOKS: BOOKS,
    categoryOf: id => CATEGORY_BY_ID[id] || null,
    bookById: id => BOOK_BY_ID[id] || null,
    byDimension: byDimension,
    total: BOOKS.length
  };
})(typeof window !== 'undefined' ? window : this);
