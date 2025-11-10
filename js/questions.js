// creating an array and passing the number, questions, options, and answers
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array
}


let questions = {
  "Informática": [
  {
    "numb": 1,
    "question": "O que é um sistema operacional?",
    "options": ["Um programa de edição de texto", "Um tipo de hardware", "Um software que gerencia os recursos do computador", "Um antivírus"],
    "answer": "Um software que gerencia os recursos do computador"
  },
  {
    "numb": 2,
    "question": "Qual desses é um sistema operacional?",
    "options": ["Microsoft Word", "Google Chrome", "Windows", "Photoshop"],
    "answer": "Windows"
  },
  {
    "numb": 3,
    "question": "O que é a função do mouse?",
    "options": ["Armazenar arquivos", "Exibir imagens", "Mover o cursor e interagir com a interface gráfica", "Aumentar o volume"],
    "answer": "Mover o cursor e interagir com a interface gráfica"
  },
  {
    "numb": 4,
    "question": "Qual dispositivo é usado para digitar textos?",
    "options": ["Monitor", "Teclado", "Mouse", "Impressora"],
    "answer": "Teclado"
  },
  {
    "numb": 5,
    "question": "O que é um navegador de internet?",
    "options": ["Um programa para desenhar", "Um programa para acessar sites na internet", "Um antivírus", "Um editor de texto"],
    "answer": "Um programa para acessar sites na internet"
  },
  {
      "numb": 6,
      "question": "O que significa a sigla CPU?",
      "options": ["Central de Processamento Universal", "Centro de Programas Úteis", "Unidade Central de Processamento", "Computador Pessoal Universal"],
      "answer": "Unidade Central de Processamento"
    },
    {
      "numb": 7,
      "question": "Para que serve o programa Microsoft Excel?",
      "options": ["Editar vídeos", "Criar planilhas e fazer cálculos", "Navegar na internet", "Escrever textos longos"],
      "answer": "Criar planilhas e fazer cálculos"
    },
    {
      "numb": 8,
      "question": "Qual a função do botão direito do mouse?",
      "options": ["Selecionar texto", "Abrir menu de contexto com opções", "Fechar o programa", "Ampliar a tela"],
      "answer": "Abrir menu de contexto com opções"
    },
    {
      "numb": 9,
      "question": "O que é um arquivo PDF?",
      "options": ["Um tipo de vírus", "Um formato de vídeo", "Um tipo de documento portátil", "Um programa de planilha"],
      "answer": "Um tipo de documento portátil"
    },
    {
      "numb": 10,
      "question": "Qual destes é um exemplo de hardware?",
      "options": ["Google Drive", "Sistema Operacional", "Teclado", "Planilha Excel"],
      "answer": "Teclado"
    }
  ],  
  "Construção Civil": [
    {
      "numb": 1,
      "question": "Qual profissional é responsável por projetar uma edificação?",
      "options": ["Pedreiro", "Engenheiro Civil", "Eletricista", "Pintor"],
      "answer": "Engenheiro Civil"
    },
    {
      "numb": 2,
      "question": "O que é um alicerce?",
      "options": ["Parte da cobertura", "Estrutura de madeira", "Parte da fundação que sustenta a construção", "Tipo de revestimento"],
      "answer": "Parte da fundação que sustenta a construção"
    },
    {
      "numb": 3,
      "question": "Qual material é comumente usado para levantar paredes?",
      "options": ["Areia", "Tijolo", "Cimento", "Cal"],
      "answer": "Tijolo"
    },
    {
      "numb": 4,
      "question": "O que é um nível de mangueira usado para?",
      "options": ["Verificar profundidade de estacas", "Medição de altura em paredes", "Misturar argamassa", "Medir tensão elétrica"],
      "answer": "Medição de altura em paredes"
    },
    {
      "numb": 5,
      "question": "Qual é a função do cimento na construção?",
      "options": ["Pintar paredes", "Dar acabamento em portas", "Agir como aglomerante em concretos e argamassas", "Impermeabilizar paredes"],
      "answer": "Agir como aglomerante em concretos e argamassas"
    },
    {
      "numb": 6,
      "question": "O que é uma laje?",
      "options": ["Piso de madeira", "Cobertura feita de telha", "Estrutura horizontal de concreto que forma pisos ou tetos", "Revestimento de parede"],
      "answer": "Estrutura horizontal de concreto que forma pisos ou tetos"
    },
    {
      "numb": 7,
      "question": "Para que serve a trena?",
      "options": ["Cortar madeira", "Medir distâncias", "Nivela superfícies", "Verificar verticalidade"],
      "answer": "Medir distâncias"
    },
    {
      "numb": 8,
      "question": "Qual a principal função da argamassa?",
      "options": ["Colar blocos ou revestimentos", "Impermeabilizar fundações", "Dar brilho ao piso", "Isolar eletricamente paredes"],
      "answer": "Colar blocos ou revestimentos"
    },
    {
      "numb": 9,
      "question": "O que é EPI na construção civil?",
      "options": ["Equipamento de Pintura Interna", "Estudo de Projeto Inicial", "Equipamento de Proteção Individual", "Engenharia de Processos Industriais"],
      "answer": "Equipamento de Proteção Individual"
    },
    {
      "numb": 10,
      "question": "O que é planta baixa?",
      "options": ["Desenho da fachada", "Vista superior da construção com detalhes de cômodos e medidas", "Imagem aérea da obra", "Foto da estrutura pronta"],
      "answer": "Vista superior da construção com detalhes de cômodos e medidas"
    }
  ],
  "Eletrônica": [
    {
      "numb": 1,
      "question": "O que é a corrente elétrica?",
      "options": ["Movimento de luz em um circuito", "Fluxo de elétrons em um condutor", "Força que mantém os fios unidos", "Energia armazenada na bateria"],
      "answer": "Fluxo de elétrons em um condutor"
    },
    {
      "numb": 2,
      "question": "Qual unidade é usada para medir a tensão elétrica?",
      "options": ["Ampère", "Ohm", "Volt", "Watt"],
      "answer": "Volt"
    },
    {
      "numb": 3,
      "question": "Qual componente limita a passagem de corrente elétrica?",
      "options": ["Resistor", "Capacitor", "Transistor", "Diodo"],
      "answer": "Resistor"
    },
    {
      "numb": 4,
      "question": "Para que serve o multímetro?",
      "options": ["Medir distância", "Verificar nível de óleo", "Medir tensão, corrente e resistência", "Testar sinal de TV"],
      "answer": "Medir tensão, corrente e resistência"
    },
    {
      "numb": 5,
      "question": "O que é um LED?",
      "options": ["Tipo de transistor", "Sensor de calor", "Diodo emissor de luz", "Fonte de energia"],
      "answer": "Diodo emissor de luz"
    },
    {
      "numb": 6,
      "question": "Qual componente armazena carga elétrica temporariamente?",
      "options": ["Resistor", "Capacitor", "Relé", "Transformador"],
      "answer": "Capacitor"
    },
    {
      "numb": 7,
      "question": "O que é um circuito em série?",
      "options": ["Todos os componentes ligados em paralelo", "Componentes ligados em linha única", "Circuito com fonte alternada", "Sistema com vários fios coloridos"],
      "answer": "Componentes ligados em linha única"
    },
    {
      "numb": 8,
      "question": "O que faz um transformador?",
      "options": ["Amplifica sinal de rádio", "Converte corrente alternada em contínua", "Aumenta ou diminui a tensão elétrica", "Armazena energia solar"],
      "answer": "Aumenta ou diminui a tensão elétrica"
    },
    {
      "numb": 9,
      "question": "Qual é a unidade de resistência elétrica?",
      "options": ["Volt", "Watt", "Ohm", "Farad"],
      "answer": "Ohm"
    },
    {
      "numb": 10,
      "question": "Qual dos seguintes é um componente semicondutor?",
      "options": ["Fusível", "Transistor", "Capacitor", "Bobina"],
      "answer": "Transistor"
    }
  ]
}




