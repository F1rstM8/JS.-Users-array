
const users = [
  { name: "John", age: 25, isMale: true },
  { name: "Jane", age: 30, isMale: false },
  { name: "Mike", age: 20, isMale: true },
  { name: "Emily", age: 27, isMale: false },
  { name: "Tom", age: 35, isMale: true },
  { name: "Ghost", isMale: true },
];

function getOlderUsers(arr, minAge) {
  const filteredUsers = arr.filter(function (user) {
    if (typeof user.age !== "number") {
      return false;
    }
    return user.age > minAge;
  });

  filteredUsers.sort(function (a, b) {
    return a.age - b.age;
  });

  return filteredUsers;
}

const result = getOlderUsers(users, 26);

console.log("Результат (старші за 26, відсортовані):");
console.log(result);
