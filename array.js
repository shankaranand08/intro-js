// a = [4,6,3,1,2,9,5]

//  b =[2, 3, 4, 5, 6]
// c = [1, 2, 3, 4, 5, 6]

// console.log(a.length)
// console.log(a[0])
// a[1] = 100
// console.log(a)


// mylist= a.toString()
// console.log(mylist)
// console.log(typeof a);

// console.log(a.pop())
// console.log(a.pop())
// console.log(a);
 
// console.log(a.push(6));
// console.log(a);

// console.log(a.shift());
// console.log(a);

// console.log(a.unshift(0,1));
//  console.log(a);


// console.log(a.join(" * "));

// result = a.concat(b, c)
// console.log(result)


// result = a.sort()
// console.log(result)

// result = a.reverse()
// console.log(result)

// result = a.sort((a, b) => b - a)
//  console.log(result)

// result = a.slice(1, 5)
// console.log(result)



//console.log(a.splice(2, 3,4,8,11,12,5))
// console.log(a);

//random
// let x = Math.random() *1000

// console.log(x);

// let y = Math.floor(Math.random() *100)
// console.log(y);
// let z = Math.ceil(Math.random() *1000)
// console.log(z)

// let a = Math.floor(Math.random() *10)
// console.log(a);


// let b = Math.floor(Math.random() * 6) + 1
// // console.log(b);

//for loop in js

// for (let i = 0; i < 5; i++) {
//     console.log(i);
// }

// for (let a =1; a<=5;a++){
//     console.log(a);
    
// }


// for (let i = 1; i <=15; i++){
   
// let b= Math.floor(Math.random() * 100) + 1 ;
//     console.log(b); 


// }

//while loop in js

// let i = 1;
// while (i <= 10) {
//     console.log(i);
//     i++;
// }



// let j = 5
// while (j>=4){
//     console.log(j);
//     j++;
// }


//do while loop in js

// let i = 6;
// do {
//     console.log(i);
//     i++;
// } while (i <= 5);
 
// let j = 6
// while (j<=5){
//     console.log(j);
//     j++;
// }

// if else statement in js
    // let age = 18
    // if (age>18){
//         console.log("You are eligible to vote");
//     }
//     else{
//         console.log("You are not eligible to vote");
//     }
//  //nested if else statement in js

// let marks = 92
// if (marks>=90){
//     console.log("A+");
// }
// else if (marks>=85){
//     console.log("A");
// }
// else if (marks>=70){
//     console.log("B");
// }   
// else if (marks>=60){
//     console.log("C");
// }
// else if (marks>=50){
//     console.log("D");
// }
// else{
//     console.log("F");
// }

// //ques : wap to print youtube views in the format of 1k, 1.5k, 2k, 1M, 1.5M, 2M  1b etc

// let views = 2676767
// if (views>=10000000){
//     console.log(views/10000000 +"b")
// }
// else if (views>=1000000){
//     console.log(views/1000000 +"m");
    
// }
// else if (views>=1000){
//     console.log(views/1000 +"k");
    
// }
// else{
//     console.log(views);
    
// }

// random bussiness name generator

// let firstWords = ["Tech", "Code", "Web", "App", "Data"];
// let secondWords = ["Solutions", "Labs", "Works", "Studios", "Systems"];

// for (let i = 0; i < 5; i++) {
//     let random1 = Math.floor(Math.random() * firstWords.length);
//     let random2 = Math.floor(Math.random() * secondWords.length);
//     let businessname = firstWords[random1] + secondWords[random2];
//     console.log(businessname);
// }


// function

// function welcome(name){
//     console.log("Welcome " + name);
// }
// welcome("Aanad");

//syntax of function

// function functionName(parameters){
//     //code to be executed
// }   
// functionName(arguments)


// function add(a,b){
//     console.log(a+b);
    
// }
// add(5, 10);
// add(20, 30);
// add(1, 2);

// function sum(c=12,d){
//     console.log(c+d); 
// }
// sum(5, 10);
// sum(20, 30);
// sum(1, 2);

//random business name generator using functions

// function random(firstWords, secondWords) {
//     let random1 = Math.floor(Math.random() * firstWords.length);
//     let random2 = Math.floor(Math.random() * secondWords.length);
//     let businessname = firstWords[random1] + secondWords[random2];
//     console.log(businessname);
// }
// random(["Tech", "Code", "Web", "App", "Data"], ["Solutions", "Labs", "Works", "Studios", "Systems"]);
