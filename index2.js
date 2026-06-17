//Implement template literals with dynamic data.

//Building User Profiles
const user = {name: "Rahul",city: "Mysuru",role: "Developer"}
const profile = `User Profile - Name: ${user.name} City: ${user.city} Role: ${user.role}`
console.log(profile)

//Mapping Arrays into HTML
const skills = ["JavaScript", "React", "Node.js"];
const skillList = `<ul> ${skills.map(skill => `<li>${skill}</li>`).join("")} </ul>`
console.log(skillList)

//
function getDiscount(price) {
  return price * 0.1;
}
const price = 1000;
console.log(`Discount: ₹${getDiscount(price)}`);