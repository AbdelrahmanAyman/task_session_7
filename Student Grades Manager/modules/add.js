const readGrades = require('./read');
const saveGrades = require('./save');

async function addGrade(name, subject, grade) {
  const grades = await readGrades();

  const newId = grades.length > 0 ? Math.max(...grades.map(g => g.id)) + 1 : 1;

  const newRecord = {
    id: newId,
    name,
    subject,
    grade: Number(grade)
  };

  grades.push(newRecord);
  await saveGrades(grades);
  console.log(`Added for ${name} in ${subject} (ID: ${newId}).`);
  return newRecord;
}

module.exports = addGrade;