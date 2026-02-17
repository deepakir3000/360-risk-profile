const fs = require("fs");
const fastcsv = require("fast-csv");

function writeCSV(filePath, data) {
  return new Promise((resolve, reject) => {
    const ws = fs.createWriteStream(filePath);

    fastcsv
      .write(data, { headers: true })
      .pipe(ws)
      .on("finish", resolve)
      .on("error", reject);
  });
}

module.exports = { writeCSV };
