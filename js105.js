//2.References type of variable in ES6
//เก้บค่าของแปรไว้ได้ Memory Address
const user = { name: 'Gemini', age: 25 };
const admin = user; // การคัดลอก Referrence
console.log(user.name); //Gemini

admin.name = "Bot";
console.log(user.name); //Bot
