import fs from 'fs';
import pdf from 'pdf-parse/lib/pdf-parse.js';

const dataBuffer = fs.readFileSync('./dist/AutoDash_AI_Full_Review.pdf');
const data = await pdf(dataBuffer);
console.log(data.text);
