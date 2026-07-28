const readGrades = require('./read');
const saveGrades = require('./save');

async function deleteGrade(identifier) {
  const grades = await readGrades();
  const initialLength = grades.length;

  const filteredGrades = grades.filter(
    g => g.id !== Number(identifier) && g.name.toLowerCase() !== String(identifier).toLowerCase()
  );

  if (filteredGrades.length === initialLength) {
    console.log(`No matching "${identifier}" was found.`);
    return false;
  }

  await saveGrades(filteredGrades);
  console.log(`Removed the matching "${identifier}".`);
  return true;
}

module.exports = deleteGrade;