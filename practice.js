//parameters and arguments 
// function declartion 
// function expression 
// arrow function 
// Arrays merging 
// function declartion

// parameters ==> we pass values during the function declartion 
// Agruments  ==> we pass values during the fucntion calling 


// in js we can 3 
// function declarion 

// function sum(a,b) {
//     return a+b; // add to numbers;
// }

// console.log(sum(2,3));


// function expression 
//  let  sum = function(a,b){
//     console.log(a+b);
//  }

//  sum(1,2);


// function arrow 
 // adv of arrow 
 // syntax is short
 // we can mainly focus the logic 
 // () ==> for if dont have to pass any parameters 
 // if we have more than 1 paramets we need to dicleare in ()

// let sum = () => console.log("Sum ");


// sum();

// let obj 

// let obj1 = {
//     name : "abc",
//     age:10

// }
// let {name} = obj1; // object destructuring
// console.log(`Hello ! ${name} `); // templete literal 
// console.log("Hello!" + name); //string concatination

// console.log(obj1);



// spread 

// let arr1 = [1,2,3];
// let arr2 = [4,5,6];

// let c = [...arr1, ...arr2];
// console.log(c);


let obj1 = {
    name : "abc",
    age : 10
}

let obj2 = {
    ...obj1,
    city : "HYD"
}
console.log(obj2);


// rest 
// it ies used to pack single array 

function sum(...args) 
{
    console.log(args);
}

sum(1,2,3);
