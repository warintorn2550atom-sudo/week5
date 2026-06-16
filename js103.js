//2.let,const (Block Scope)
if(true) {
    let x = 'Hello Let';
    const b = 'Hello Const';        
    var a = 'Hello Var';
console.log(a); //ทำงานปกติ
console.log(b);//ทำงานปกติ
}

function test() {
    var y = 'Function Scope';
}

console.log(a); //ERROR; a is not defined
console.log(b); //ERROR; b is not defined
console.log(y); //ReferenceError; y is not defined
console.log(c); //ทำงานปกติ


