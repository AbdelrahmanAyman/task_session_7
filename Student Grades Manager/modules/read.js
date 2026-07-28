const { readFile } = require("fs").promises;
const path = require("path");

const filepath = path.join(__dirname, "../data/grades.json");

async function readgrades() {
    try {
        const data = await readFile(filepath, "utf-8");
        const grades = JSON.parse(data);
        return grades;
    } catch (error) {
        console.log(error);
    }
}

module.exports = readgrades;