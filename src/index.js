const path = require("path");
const { readCSV } = require("./csvReader");
const { generateQuery } = require("./queryGenerator");
const { searchBing } = require("./searchService");
const { extractSignals } = require("./extractor");
const { writeCSV } = require("./writer");

async function main() {
  try {
    const inputPath = path.join(__dirname, "../input.csv");
    const outputPath = path.join(__dirname, "../output.csv");

    const users = await readCSV(inputPath);
    const enrichedResults = [];

    for (const user of users) {
      console.log(`${user.full_name}`);

      const query = generateQuery(user);
      const searchResults = await searchBing(query);
      const signals = extractSignals(user, searchResults);

      enrichedResults.push({
        id: user.id,
        full_name: user.full_name,
        ...signals
      });
    }

    await writeCSV(outputPath, enrichedResults);
    console.log("Written to output.csv");
  } catch (err) {
    console.error("Error:", err);
  }
}

main();
