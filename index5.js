



//Student Report Card
const student = {
  name: "rahul",
  marks: [85, 90, 78]
};

const total = student.marks[0] + student.marks[1] + student.marks[2];
const average = Math.round(total / student.marks.length);

const report = `
Student: ${student.name.toUpperCase()}
Total: ${total}
Average: ${average}
`;
console.log(report);

//User Greeting System
function greetUser(name) {
  const hour = new Date().getHours();

  let greeting;

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return `${greeting}, ${name}!`;
}
console.log(greetUser("Anjali"));