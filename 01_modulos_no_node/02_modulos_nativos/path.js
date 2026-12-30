const path = require("path");
const fs = require("fs");

console.log(__dirname);

// Pegar o nome de um arquivo
console.log(`Nome do arquivo: ${path.basename(__filename)}`);

// Pegar a extensão de um arquivo
console.log(`Estensão do arquivo é: ${path.extname(__filename)}`);

// Criar um arquivo no diretório do arquivo atual
fs.writeFile(
  path.join(__dirname, "message.txt"),
  "Welcome to Node.js!",
  () => {}
);
