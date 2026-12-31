// scope in JavaScript
// 1.Global Scope

// function scope(local scope)
// Local scope means a variable declared inside a function can only be accessed within that function. It cannot be accessed outside the function
function deep (){
    let deep =30000;
    console.log(deep);
}
deep();

// Block scope
// Block scope means a variable declared inside a block { } using let or const can only be accessed within that block
function dip(){
    {
        let dip=40000;
        console.log(dip);
    }
}
dip();

// Laxical scope
// Lexical scope means an inner function can access variables declared in its outer function or parent scope. JavaScript determines scope based on where a function is written, not where it is called
// parent -child relationship or (Inner functions can access variables from their outer scopes.)
let diip=50000;
function dip1(){
    function dip2(){
        console.log(diip);
    }
    dip2();
}
dip1();


// 4. Module Scope in JavaScript
// Module Scope means variables and functions declared inside a JavaScript module are accessible only within that module by default.

// Simple words mein: Jab hum JavaScript code ko different files mein divide karte hain, toh har file ka apna scope hota hai.

// 1. Example: Without Export
// File 1: math.js

    // const num1 = 100;

    // function add(a, b) {
    //     return a + b;
    // }

    // // File 2: app.js

    // console.log(num1);

// Output:

// ReferenceError: num is not defined
// Kyunki num math.js ke andar hai aur humne usko export nahi kiya.

// 2. Example: With Export and Import
// Ab hum export aur import use karenge.

// File 1: math.js

    // export const num = 100;

    // export function add(a, b) {
    //     return a + b;
    // }

// File 2: app.js

    // import { num, add } from "./math.js";

    // console.log(num);
    // console.log(add(10, 20));

// Output:

// 100
// 30

// /* Scope in JavaScript defines the accessibility or visibility of variables in our code.
// We use scope to control where variables can be accessed and to avoid unwanted access or conflicts between variables.
// There are mainly three types of scope:
// 1. Global scope: Variables declared outside functions and blocks can generally be accessed throughout the script.
// 2. Function scope: Variables declared inside a function are accessible only within that function.
// 3. Block scope: Variables declared using let and const inside a block are accessible only within that block.*\



// Temporal Dead Zone (TDZ) in JavaScript
// Temporal Dead Zone is the time between entering a scope and the actual declaration of a let or const variable, during which the variable cannot be accessed.

// Hindi mein: Jab JavaScript kisi scope mein enter karti hai aur let ya const variable declare hone se pehle usko access karne ki koshish karte hain, toh error aata hai. Isi period ko TDZ kehte hain.
// 1. Example of TDZ
console.log(name);

let name = "Dipshikha";

// Output:
// ReferenceError: Cannot access 'name' before initialization

// before variable declaration trying to call or we can say trying to print in console before declaring variable then it will through error.
