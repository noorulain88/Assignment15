// program 01
// 1. Write a JS program that creates a function which takes two numbers as parameters and returns their sum. Print the returned result.

// function numbers(numb1,numb2){
//     var result=numb1+numb2
//     return result
// }
// var sum=numbers(3,4)
// console.log("The sum of two numbers is ",sum)

// program 02
// 2. Write a JS program that creates a function that takes a user name as a parameter and returns a welcome message. Print the returned message in the console.

// var userName=prompt("Enter your name ")
// function Name(require){
//    var need=require
//     return need
// }
// var nam=userName
// alert(nam)
// console.log("you are welome ",nam)

// program 03
// 3. Write a JS program that creates a function to calculate the square of a number and returns the result.

// function square(numb1,numb2){
//     var required=numb1*numb2
//     return required

// }
// var Numbers=square(4,4)
// console.log("the square of 4 is",Numbers)
// alert(Numbers)

// program 04
// 4. Write a JS program that creates a function which takes two numbers as parameters and returns the larger number.

// function parameter(numb1,numb2){
//     if(numb1>numb2){
//         console.log("The numbers 1 is larger then 2")
//     }
//     else{
//         console.log("The number 2 is greater then 1")
//     }
// }
// var Numbers=parameter(9,5)
// var num=parameter(4,6)

// program 10
// function Numbers(random){
//     var RandomNumber= random
//     return RandomNumber
// }
// var randomnum=Numbers(Math.random()*1000)

// console.log("random",randomnum)


function Numbers(numb1,numb2){
    numb1=1
  numb2=100
  var random=Math.floor(Math.random() * (numb2-numb1 +1))
  return random

}

var RandomNumber=Numbers(1,100)
alert(RandomNumber)
console.log("the ",RandomNumber)