//Practice for...in loops with objects.

//
const student = {
    name: "Rahul",
    age: 21,
    course: "Computer Science"
}
for (let key in student) {
    console.log(`${key}: ${student[key]}`);
}

//
const employees = {
    John: 45000,
    Emma: 60000,
    David: 55000,
    Sophia: 70000
};

let highestEmployee = "";
let highestSalary = 0;
for (let employee in employees) {
    if (employees[employee] > highestSalary) {
        highestSalary = employees[employee];
        highestEmployee = employee;
    }
}
console.log(`${highestEmployee} earns the highest salary: ${highestSalary}`);