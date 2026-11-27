const output = document.getElementById("output");

const users = [
  { id: 1, name: "Олена", age: 28, city: "Київ", isActive: true, salary: 2500 },
  { id: 2, name: "Іван", age: 34, city: "Львів", isActive: false, salary: 3200 },
  { id: 3, name: "Марія", age: 22, city: "Київ", isActive: true, salary: 1800 },
  { id: 4, name: "Андрій", age: 41, city: "Одеса", isActive: true, salary: 4100 },
  { id: 5, name: "Софія", age: 30, city: "Львів", isActive: false, salary: 2900 }
];


// TASK 1
const names = users.map((user) => user.name);
output.innerHTML += "<p>1. Імена: " + names.join(", ") + "</p>";


// TASK 2
const userWithId4 = users.find((user) => user.id === 4);
output.innerHTML += "<p>2. Користувач id 4: " + userWithId4.name + " (" + userWithId4.age + " р., " + userWithId4.city + ", " + userWithId4.salary + "$)</p>";


// TASK 3
const hasYoungerThan25 = users.some((user) => user.age < 25);
const allSalaryAbove1000 = users.every((user) => user.salary > 1000);
output.innerHTML += "<p>3. Молодші 25 (some): " + hasYoungerThan25 + " | Зарплата > 1000 у всіх (every): " + allSalaryAbove1000 + "</p>";


// TASK 4
const activeUsers = users
  .filter((user) => user.isActive)
  .map((user) => user.name + " (" + user.city + ", " + user.salary + "$)");
output.innerHTML += "<p>4. Активні користувачі: " + activeUsers.join(", ") + "</p>";


// TASK 5
const totalSalary = users.reduce((sum, user) => sum + user.salary, 0);
output.innerHTML += "<p>5. Загальна сума зарплат: " + totalSalary + "$</p>";