const { createProduct, Product } = require("./product");

// importando somente o arquivo e executando o quê está dentro do arquivo.
require("./hello");

const product = createProduct(1, "PC", 2000);
const product2 = new Product(2, "PC GAMER", 3000);

console.log(product.getInfo());
console.log(product2.getInfo());
