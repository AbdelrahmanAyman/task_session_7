const addGrade = require('./modules/add');
const readGrades = require('./modules/read');
const updateGrade = require('./modules/update');
const deleteGrade = require('./modules/delete');

async function runDemo() {
  console.log('--- Reading JSON ---');
  let currentRecords = await readGrades();
  console.log(currentRecords);

  console.log('\n--- Updating Mohamed Ahmed\'s Grade (ID: 3) ---');
  await updateGrade(3, 85);

  console.log('\n--- Adding a New Student ---');
  await addGrade('Omar Hassan', 'Chemistry', 91);

  console.log('\n--- Deleting "AHmed Mohamed" (ID: 2) ---');
  await deleteGrade('AHmed Mohamed');

  console.log('\n--- Final State of JSON ---');
  const updatedRecords = await readGrades();
  console.log(updatedRecords);
}

runDemo();