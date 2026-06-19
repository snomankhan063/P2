// Task 1: Generate random race number
let raceNumber = Math.floor(Math.random() * 1000);

// Task 2: Early registration (true or false)
const registeredEarly = true; // change this to test

// Task 3: Runner's age
const age = 25; // change this to test

// Task 4: Adult + early → add 1000
if (age > 18 && registeredEarly) {
  raceNumber += 1000;
}

// Task 5–9: Determine race time
if (age > 18 && registeredEarly) {
  console.log(`Runner #${raceNumber}, you will race at 9:30 am.`);
} 
else if (age > 18 && !registeredEarly) {
  console.log(`Runner #${raceNumber}, you will race at 11:00 am.`);
} 
else if (age < 18) {
  console.log(`Runner #${raceNumber}, you will race at 12:30 pm.`);
} 
else {
  // age === 18
  console.log(`Runner #${raceNumber}, please see the registration desk.`);
}