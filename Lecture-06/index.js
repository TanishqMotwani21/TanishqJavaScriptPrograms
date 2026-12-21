// Q1
// function welcome(){
//     console.log("Welcome to the game");
// }
// function start(action){
//     console.log("Loading...");
//     action();
// }
// start(welcome);
// Q2
function transformText(text,formatter){
    return formatter(text);
}
let output = transformText("Javascript",function (str){
    return str.toUpperCase() + "!";
});
console.log(output);