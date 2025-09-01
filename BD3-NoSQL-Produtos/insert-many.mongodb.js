/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DO BANCO DE DADOS*/
const database = 'BD3-NoSQL-Produtos';

/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DA COLEÇÃO DE AQRQUIVOS*/
const collection = 'bd3-nosql-atv7';

/* DEFINE O BANCO DE DADOS QUE SERA UTILIZADO, CASO NÃO EXISTA SERA CRIADO */
use(database);

/* EMXEMPLO DE INSERÇÃO DE DADOS COM insertMany:*/
db['bd3-nosql-atv7'].insertMany(
    [
      {
        "nome": "Memória RAM 16GB DDR4",
        "descricao": "Módulo de memória RAM de alta performance para jogos e aplicações pesadas.",
        "preco": 450.50
      },
      {
        "nome": "SSD 500GB NVMe",
        "descricao": "Armazenamento de estado sólido ultrarrápido para o sistema operacional e jogos.",
        "preco": 320.00
      },
      {
        "nome": "Placa-mãe B550",
        "descricao": "Placa-mãe para processadores AMD Ryzen, com suporte a PCIe 4.0.",
        "preco": 789.90
      },
      {
        "nome": "Fonte de Alimentação 600W",
        "descricao": "Fonte de energia certificada 80 Plus Bronze, ideal para PCs de médio porte.",
        "preco": 280.00
      },
      {
        "nome": "Processador Core i5-12400F",
        "descricao": "Processador Intel de 12ª geração com ótimo desempenho para jogos e tarefas diárias.",
        "preco": 950.00
      },
      {
        "nome": "Cooler para Processador",
        "descricao": "Solução de resfriamento para CPU, com dissipador e ventoinha silenciosa.",
        "preco": 125.00
      },
      {
        "nome": "Gabinete Gamer ATX",
        "descricao": "Gabinete com painel lateral de vidro temperado e ótima circulação de ar.",
        "preco": 380.00
      },
      {
        "nome": "Kit Teclado e Mouse sem Fio",
        "descricao": "Conjunto de periféricos sem fio para maior praticidade no dia a dia.",
        "preco": 160.00
      },
      {
        "nome": "Placa de Vídeo GTX 1650",
        "descricao": "Placa de vídeo de entrada para rodar jogos populares em Full HD.",
        "preco": 850.00
      },
      {
        "nome": "Monitor 24 polegadas Full HD",
        "descricao": "Monitor com tela IPS, 75Hz de taxa de atualização e design sem bordas.",
        "preco": 670.00
      }
    ]
);