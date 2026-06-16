//2.References type of variable in ES6
//เก้บค่าของแปรไว้ได้ Memory Address/
//ใน Javascript ฟังก์ชันถือว่าเป็น Object ชนิดหนึ่ง (Function Object)
function greet(name) {
    return `Hello, ${name}!`;
}

const sayHii = greet; 
console.log(sayHi()); //ผลลัพธ์:"Hello"
