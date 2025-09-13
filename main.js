var name_ = "Tab";
var age = 20;
var score = 1.5;
var isActive = true;
console.log("Age", age);
console.log("Score", score);
console.log("IsActives", name_);
function showInfo() {
    var name_ = "Tab";
    var age = 20;
    var score = 1.5;
    var isActive = true;
    console.log("Name:", name_);
    console.log("Age:", age);
    console.log("Score:", score);
    console.log("IsActives:", isActive);
    return "A";
}
var rest = showInfo();
console.log(rest);
