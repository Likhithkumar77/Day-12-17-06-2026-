const name = "JavaScript";
console.log("String:", name);
console.log("Length:", name.length);

//
const language = "JavaScript";
console.log(language.toUpperCase());
console.log(language.toLowerCase());

//
const word = "Programming";
console.log(word.charAt(0));
console.log(word.charAt(4));

//
const sentence = "Learn JavaScript Today";
console.log(sentence.indexOf("JavaScript"));
console.log(sentence.indexOf("Today"));

//
const email = "student@gmail.com";
console.log(email.includes("@"));
console.log(email.includes(".com"));

//
const fileName = "report.pdf";
console.log(fileName.startsWith("report"));
console.log(fileName.endsWith(".pdf"));

//
const text = "JavaScript";
console.log(text.slice(0, 4));
console.log(text.slice(4));

//
const textt = "Programming";
console.log(textt.substring(0, 7));

//
const message = "Im learning Java"
const updated = message.replace("Java", "JavaScript");
console.log(updated)

//
const username = "  Rahul   "
console.log(username.length)
const cleanName = username.trim()
console.log(cleanName);
console.log(cleanName.length)

//
const colors = "red,green,blue,yellow"
const colorArray = colors.split(",")
console.log(colorArray)

//
const firstName = "Rahul"
const lastName = "Sharma"
const fullName = firstName.concat(" ", lastName)
console.log(fullName)

//
const star = "*";
console.log(star.repeat(10))

//
const texxt = "cat dog cat bird cat";
console.log(texxt.replaceAll("cat", "lion"))