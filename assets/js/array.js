const users = [ 
  { name: "John", age: 25, isMale: true }, 
  { name: "Jane", age: 30, isMale: false }, 
  { name: "Mike", age: 20, isMale: true }, 
  { name: "Emily", age: 27, isMale: false }, 
  { name: "Tom", age: 35, isMale: true }, 
];
const getOlderUsers = (arr, minAge) => {
  return arr
    .filter(user => typeof user.age === 'number' && user.age > minAge)
    .sort((a, b) => a.age - b.age);
};
const result = getOlderUsers(users, 26);

console.log("Результат (Arrow functions):");
console.log(result);