const XLSX = require('xlsx');
const fs = require('fs');

// Helper function to count syllables
function countSyllables(word) {
  word = word.toLowerCase();
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

// Read the Excel files
const boysWorkbook = XLSX.readFile('attached_assets/Indian_Boys_Expanded_1759422159004.xlsx');
const girlsWorkbook = XLSX.readFile('attached_assets/Indian_Girls_Expanded_1759422159004.xlsx');

// Get the first sheet from each workbook
const boysSheet = boysWorkbook.Sheets[boysWorkbook.SheetNames[0]];
const girlsSheet = girlsWorkbook.Sheets[girlsWorkbook.SheetNames[0]];

// Convert sheets to JSON
const boysData = XLSX.utils.sheet_to_json(boysSheet);
const girlsData = XLSX.utils.sheet_to_json(girlsSheet);

console.log(`Found ${boysData.length} boys' names`);
console.log(`Found ${girlsData.length} girls' names`);

// Show sample of first few entries to understand structure
console.log('\nSample boys data:');
console.log(JSON.stringify(boysData.slice(0, 3), null, 2));

console.log('\nSample girls data:');
console.log(JSON.stringify(girlsData.slice(0, 3), null, 2));

