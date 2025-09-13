let name_:string = "Tab"
let age:number = 20
let score:number = 1.5
let isActive:boolean = true;
console.log("Age",age)
console.log("Score",score)
console.log("IsActives",name_);

function showInfo(): string{
var name_ = "Tab";
var age = 20;
var score = 1.5;
var isActive = true;
console.log("Name:",name_)
console.log("Age:", age);
console.log("Score:", score);
console.log("IsActives:", isActive);
return "A";
}

let rest:string =showInfo();
console.log(rest);