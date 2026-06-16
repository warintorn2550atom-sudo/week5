//1.Sapread Operator
//ประกาศ Array เบี้องต้น
const fruitl = ["Apple", "Bange"];
const fruit2 = ["Orange", "Mango"];
const user = {name:"Gemini", role:"AI"};

//การแสดงผล
const allFruits = [...fruitl, ...fruit2, "Mango"];
const updateUser = {...user, active:true, name:"Bot"};

console.log('All FRuits:${allFruits}'); 
//ผลลลัพธ์: All Fruits:Apple,Bange,Orange,Mango
console.log('Original User Object:${user}');
console.log('Updated User Object:${updateUser}');


