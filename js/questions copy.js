// creating an array and passing the number, questions, options, and answers
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array
}

let questions = [
    {
      numb: 1,
      question:  "Qual era o nome completo de Kimpa Vita?",
      answer: "Dona Beatriz Kimpa Vita",
      options: shuffleArray([
        "Dona Beatriz Kimpa Vita",
        "Kimpa Vita de São José",
        "Kimpa Vita da Silva",
        "Antonia Beatriz Vita"
      ])
    },
    {
      numb: 2,
      question:  "O movimento liderado por Kimpa Vita era conhecido como",
      answer: "Antonianismo",
      options: shuffleArray([
        "Antonianismo",
        "Kimpanismo",
        "Beatrizismo",
        "Kimpa Vita Movement"
      ])
    },
    {
      numb: 3,
      question:  "Qual era o principal objetivo do movimento liderado por Kimpa Vita?",
      answer: "Restauração do reino Kongo",
      options: shuffleArray([
        "Restauração do reino Kongo",
        "Luta por independência política",
        "Promoção da cultura estrangeira",
        "Expansão territorial"
      ])
    },
    {
      numb: 4,
      question:  "Qual é a crença central do Antonianismo?",
      answer: "Kimpa Vita como uma reencarnação de São Antônio",
      options: shuffleArray([
        "Kimpa Vita como uma reencarnação de São Antônio",
        "Adoração de múltiplos deuses",
        "Rejeição de todas as crenças religiosas",
        "Crença na reencarnação"
      ])
    },
    {
      numb: 5,
      question:  "Como Kimpa Vita afirmava ter recebido suas revelações?",
      answer: "Sonhos e visões",
      options: shuffleArray([
        "Sonhos e visões",
        "Estudos acadêmicos",
        "Meditação intensiva",
        "Conversas com líderes religiosos"
      ])
    },
    {
      numb: 6,
      question:  "Qual era a mensagem principal que Kimpa Vita pregava?",
      answer: "A restauração da identidade cultural e religiosa do povo Kongo",
      options: shuffleArray([
        "A restauração da identidade cultural e religiosa do povo Kongo",
        "A necessidade de guerra e conquista",
        "A submissão ao governo colonial",
        "A unificação dos reinos africanos"
      ])
    },
    {
      numb: 7,
      question:  "O que aconteceu com Kimpa Vita no final de sua vida?",
      answer: "Ela foi executada pelas autoridades coloniais",
      options: shuffleArray([
        "Ela foi executada pelas autoridades coloniais",
        "Ela se tornou rainha do Kongo",
        "Ela fugiu para a Europa",
        "Ela se retirou para uma vida monástica"
      ])
    },
    {
      numb: 8,
      question:  "Qual era a relação de Kimpa Vita com São Antônio?",
      answer: "Ela afirmava ser sua irmã",
      options: shuffleArray([
        "Ela afirmava ser sua irmã",
        "Ela negava qualquer conexão",
        "Ela o considerava um rival religioso",
        "Ela alegava ser sua reencarnação"
      ])
    },
    {
      numb: 8,
      question:  "Qual foi o impacto duradouro do movimento de Kimpa Vita?",
      answer: "Resistência anticolonial e na formação da identidade angolana",
      options: shuffleArray([
        "Resistência anticolonial e na formação da identidade angolana",
        "Nenhum impacto significativo",
        "A revitalização da cultura européia na região",
        "A preservação da cultura Kongo"
      ])
    },
    {
      numb: 9,
      question:  "Como o movimento de Kimpa Vita foi recebido pelas autoridades coloniais?",
      answer: "Eles reprimiram violentamente o movimento",
      options: shuffleArray([
        "Eles reprimiram violentamente o movimento",
        "Eles apoiaram abertamente o movimento",
        "Eles ignoraram completamente o movimento",
        "Eles negociaram uma cooperação pacífica"
      ])
    },
    {
      numb: 10,
      question:  "Quem era o rei do Reino do Kongo quando Kimpa Vita iniciou seu movimento?",
      answer: "Rei João II",
      options: shuffleArray([
        "Rei João II",
        "Rei Afonso I",
        "Rei Pedro V",
        "Rei Antônio III"
      ])
    },
    {
      numb: 11,
      question:  "O que levou Kimpa Vita a acreditar que ela era a reencarnação de São Antônio?",
      answer: "Um sonho profético",
      options: shuffleArray([
        "Um sonho profético",
        "Uma visão de um líder espiritual",
        "Um livro religioso",
        "Uma profecia de outro devoto"
      ])
    },
    {
      numb: 12,
      question:  "Além da religião, qual outra área Kimpa Vita influenciou?",
      answer: "Política e governo",
      options: shuffleArray([
        "Política e governo",
        "Ciência e tecnologia",
        "Arte e literatura",
        "Economia e comércio"
      ])
    },
    {
      numb: 13,
      question:  "Como o movimento Antonianista reagiu à morte de Kimpa Vita?",
      answer: "Eles continuaram a seguir suas ideias",
      options: shuffleArray([
        "Eles continuaram a seguir suas ideias",
        "O movimento se desintegrou rapidamente",
        "Eles se converteram ao cristianismo tradicional",
        "Eles abandonaram todas as crenças religiosas"
      ])
    },
    {
      numb: 14,
      question:  "Qual foi a relação de Kimpa Vita com os colonizadores portugueses?",
      answer: "Ela manteve relações diplomáticas",
      options: shuffleArray([
        "Ela manteve relações diplomáticas",
        "Ela colaborou com eles ativamente",
        "Ela tentou expulsá-los violentamente",
        "Ela os ignorou completamente"
      ])
    },
    {
      numb: 15,
      question:  "Além de São Antônio, que outra figura religiosa Kimpa Vita afirmava ser reencarnação?",
      answer: "Santa Catarina de Siena",
      options: shuffleArray([
        "Santa Catarina de Siena",
        "São Francisco de Assis",
        "Santo Agostinho",
        "São Tomás de Aquino"
      ])
    },
    {
      numb: 16,
      question:  "Qual foi o destino dos restos mortais de Kimpa Vita?",
      answer: "Ela foi sepultada no Reino do Kongo",
      options: shuffleArray([
        "Ela foi sepultada no Reino do Kongo",
        "Ela foi enterrada no Vaticano",
        "Seus restos foram cremados",
        "Ela foi enterrada em Angola"
      ])
    },
    {
      numb: 17,
      question:  "Qual foi a principal razão pela qual o movimento Antonianista enfrentou resistência das autoridades coloniais?",
      answer: "Porque questionava a autoridade colonial e o poder da igreja",
      options: shuffleArray([
        "Porque questionava a autoridade colonial e o poder da igreja",
        "Porque eles se recusaram a pagar impostos",
        "Porque eles defendiam a escravidão",
        "Porque eles apoiavam a colonização"
      ])
    },
    {
      numb: 18,
      question:  "Qual era o símbolo central do movimento Antonianista?",
      answer: "Uma cruz de pau",
      options: shuffleArray([
        "Uma cruz de pau",
        "Uma coroa de ouro",
        "Uma cruz cristã",
        "Um livro sagrado"
      ])
    },
    {
      numb: 19,
      question:  "Como Kimpa Vita foi executada pelas autoridades coloniais?",
      answer: "Queimada na fogueira",
      options: shuffleArray([
        "Queimada na fogueira",
        "Enforcada",
        "Afogada",
        "Decapitada"
      ])
    },
    {
      numb: 20,
      question:  "Qual foi o período aproximado em que o movimento liderado por Kimpa Vita ocorreu?",
      answer: "Século XVIII",
      options: shuffleArray([
        "Século XVIII",
        "Século X",
        "Século XV",
        "Século XX"
      ])
    },
    {
      numb: 21,
      question:  "Além de suas atividades religiosas, o que Kimpa Vita também fez?",
      answer: "Atuou como conselheira real",
      options: shuffleArray([
        "Atuou como conselheira real",
        "Foi uma famosa exploradora",
        "Escreveu vários livros sobre política",
        "Foi uma renomada artista plástica"
      ])
    },
    {
      numb: 22,
      question:  "Como Kimpa Vita se referia à rainha Nzinga em suas pregações?",
      answer: "Como uma figura demoníaca",
      options: shuffleArray([
        "Como uma figura demoníaca",
        "Como uma traidora",
        "Como uma líder inspiradora",
        "Como uma santa"
      ])
    }
];