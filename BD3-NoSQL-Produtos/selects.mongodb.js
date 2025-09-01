/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DO BANCO DE DADOS*/
const database = 'BD3-NoSQL-Produtos';

/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DA COLEÇÃO DE AQRQUIVOS*/
const collection = 'bd3-nosql-atv7';

/* DEFINE O BANCO DE DADOS QUE SERA UTILIZADO, CASO NÃO EXISTA SERA CRIADO */
use(database);

db['bd3-nosql-atv7'].find({ preco: { $gt: 700 } });

db['bd3-nosql-atv7'].find({ preco: { $lt: 450 } });

db['bd3-nosql-atv7'].find({ preco: { $gte: 500, $lte: 950 } });