// function add(a,b){
//     return a + b;
// }

function doSomething(){
    let a = 10; // local scope
    console.log("initial value of a : " +a)
}

// doSomething() // camel case
// console.log("value of a outside function"+a)

// using let in the for loop gives us error
// using var in the for loop gives us output
for (var i = 0; i <= 5; i++){
    console.log("Value of i inside the loop: ",i)
}

console.log ("Value of i outside the loop: ",i)