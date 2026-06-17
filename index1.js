//Create examples using Date object methods.


//Find Age from Birth Year
const now = new Date();
console.log("Current Date & Time:", now);

//Find Age from Birth Year
const birthYear = 2002;
const currentYear = new Date().getFullYear();
const age = currentYear - birthYear;
console.log("Age:", age)


//Check Whether Today is Weekend
const today = new Date();
const day = today.getDay();
if (day === 0 || day === 6) {
    console.log("It's Weekend!");
} else {
    console.log("It's a Weekday.");
}