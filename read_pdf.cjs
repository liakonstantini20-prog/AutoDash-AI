const fs = require("fs");
const path = require("path");

async function run() {
  const pdfParse = require("pdf-parse");
  const dataBuffer = fs.readFileSync(path.join(__dirname, "dist", "AutoDash_AI_Full_Review.pdf"));
  const data = await pdfParse(dataBuffer);
  console.log(data.text);
}

run().catch(console.error);
