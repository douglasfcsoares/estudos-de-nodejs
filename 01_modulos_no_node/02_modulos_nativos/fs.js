const fs = require("fs");
const path = require("path");

// Criar uma pasta em um diretório
fs.mkdir(path.join(__dirname, "new_folder"), error => {});

// Criar um arquivo nessa nova pasta
fs.writeFile(
  path.join(__dirname, "new_folder", "new_file.txt"),
  "Hello from Node.js!",
  () => {}
);

// Adicionar conteúdo a um arquivo
fs.appendFile(
  path.join(__dirname, "new_folder", "new_file.txt"),
  "\n Hello World!",
  error => {}
);

let fileContent = "";

// Ler o conteúdo de um arquivo
fs.readFile(
  path.join(__dirname, "new_folder", "new_file.txt"),
  "utf-8",
  (error, data) => {
    fileContent = data;
    console.log(`Conteudo do arquivo:\n ${fileContent}`);
  }
);
