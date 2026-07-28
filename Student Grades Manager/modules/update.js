const readGrades = require('./read');
const saveGrades = require('./save');

async function updateGrade(id, newGrade) {
  const grades = await readGrades();
  const index = grades.findIndex(g => g.id === Number(id));

  if (index === -1) {
    console.log(`ID ${id} not found.`);
    return null;
  }

  grades[index].grade = Number(newGrade);
  await saveGrades(grades);
  console.log(`Updated grade of (${grades[index].subject}) for ${grades[index].name} is ${newGrade}.`);
  return grades[index];
}

module.exports = updateGrade;