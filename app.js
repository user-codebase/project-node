const fs = require('fs');

const genders = ['M', 'F'];
const maleNames = ['Adam', 'Jan', 'Paweł', 'Tomasz', 'Michał'];
const femaleNames = ['Anna', 'Katarzyna', 'Maria', 'Ewa', 'Magdalena'];
const lastNames = ['Kowalski', 'Nowak', 'Wiśniewski', 'Wójcik', 'Kamiński'];

function randChoice(arr) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

function randAge() {
  return Math.floor(Math.random() * (78 - 18 + 1)) + 18;
}

const people = [];

for (let i = 0; i < 20; i++) {
  const gender = randChoice(genders);
  const firstName = gender === 'M' ? randChoice(maleNames) : randChoice(femaleNames);
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const age = randAge();

  people.push({ gender, firstName, lastName, age });
}

const jsonData = JSON.stringify(people, null, 2);

fs.writeFile('people.json', jsonData, (err) => {
  if (err) {
    console.log('Something went wrong');
  } else {
    console.log('File has been successfully generated! Check people.json');
  }
});