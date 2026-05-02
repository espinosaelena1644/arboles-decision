const fs = require("fs");
const path = require("path");

// Carpeta donde están tus archivos JSON
const carpeta = __dirname;

// Leer todos los archivos .json de la carpeta
fs.readdir(carpeta, (err, files) => {
  if (err) {
    console.error("Error leyendo la carpeta:", err);
    return;
  }

  // Filtrar solo los archivos .json
  const jsonFiles = files.filter(file => file.endsWith(".json"));

  jsonFiles.forEach(file => {
    const filePath = path.join(carpeta, file);
    const data = fs.readFileSync(filePath, "utf8");
    const json = JSON.parse(data);

    console.log(`Contenido de ${file}:`);
    console.log(json);
    console.log("-----------------------------");
  });
});
