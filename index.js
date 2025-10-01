// Question 1

// var x = window.prompt("Enter a number")
// console.log(x)
// _____________________________________________________________________

// Question 2

// var x= window.prompt("Enter a number")
// if(x %3 ==0 && x %4 ==0) {
//     console.log("YES")
// }
// else{
//     console.log("NO")
// }

// _____________________________________________________________________

// Question 3

// var x= Number(window.prompt("Enter 1st number"))
// var y= Number(window.prompt("Enter 2nd number"))
// if(x>y) {
//     console.log("Max Number:" ,x )
// }
// else{
//     console.log("Max Number:" ,y )
// }

// _____________________________________________________________________

// Question 4

// var x= Number(window.prompt("Enter a number"))
// if(x<0){
//     console.log("Negative");
// }
// else{
//     console.log("Positive");
// }

// _____________________________________________________________________

// Question 5

// var x= Number(window.prompt("Enter 1st number"))
// var y= Number(window.prompt("Enter 2nd number"))
// var z= Number(window.prompt("Enter 3rd number"))

// if(x>y && x>z){
//     console.log("Max num:" , x);
    
// }
// else if(y>x && y>z) {
//     console.log("Max num:" , y);
// }
// else{
//     console.log("Max num:" , z);
// }
// if(x<y && x<z){
//     console.log("Min num:" , x);
    
// }
// else if(y<x && y<z) {
//     console.log("Min num:" , y);
// }
// else{
//     console.log("Min num:" , z);
// }

// _____________________________________________________________________

// Question 6

// var x= Number(window.prompt("Enter a number"))
// if(x%2==0){
//     console.log("Even")
// }
// else{
//     console.log("Odd")
// }

// _____________________________________________________________________

// Question 8

// var x= window.prompt("Enter a letter")
// x= x.toLowerCase();
// if(x=="a" || x=="e" || x=="i" || x=="o" || x=="u" ) {
//     console.log("Vowel Letter")
// }
// else{
//     console.log("Constant Letter")
// }

// _____________________________________________________________________

// Question 9

// var x= window.prompt("Enter a number")
// for(var i=1 ; i<=x ; i++) {
//     console.log(i)
// }

// _____________________________________________________________________

// Question 10

// var x= Number(window.prompt("Enter a number"))
// for(i=1 ; i<=12 ; i++)
// {
//     console.log(x*i)
// }

// _____________________________________________________________________

// Question 11

// var x= Number(window.prompt("Enter a number"))
// for(i=1 ; i<=x ; i++) {
//     if(i%2==0){
//         console.log(i)
//     }
// }

// _____________________________________________________________________

// Question 12

// var one= Number(window.prompt("1st subject mark"))
// var two= Number(window.prompt("2nd subject mark"))
// var three= Number(window.prompt("3rd subject mark"))
// var four= Number(window.prompt("4th subject mark"))
// var five= Number(window.prompt("5th subject mark"))

// var total = one + two + three + four + five;
// console.log("Total is" , total)

// var average = total / 5;
// console.log("Average is" , average)

// var percentage = (total / 500) * 100;
// console.log("Percentage is" , percentage)

// _____________________________________________________________________

// Question 13

// var x= window.prompt("Enter a month number")
//     if(x==1 || x==3 || x==5 || x==7 || x==8 || x==10 || x==12){
//         console.log("Days in this month 31")
//     }
//     else if(x==2){
//         console.log("Days in this month 28")
//     }
//     else if(x==4 || x==6 || x==9 || x==11){
//         console.log("Days in this month 30")
//     }
//     else{
//          console.log("Invalid number")
//     }

// _____________________________________________________________________

// Question 14

// var one= Number(window.prompt("Physics mark"))
// var two= Number(window.prompt("Chemistry mark"))
// var three= Number(window.prompt("Biology mark"))
// var four= Number(window.prompt("Mathmatics mark"))
// var five= Number(window.prompt("Computer mark"))

// var total = one + two + three + four + five;
// var percentage = (total / 500) * 100;

// if(percentage >= 90) {
//     console.log("Grade is A")
// }
// else if(percentage >= 80) {
//     console.log("Grade is B")
// }
// else if(percentage >= 70) {
//     console.log("Grade is C")
// }
// else if(percentage >= 60) {
//     console.log("Grade is D")
// }
// else if(percentage >= 40) {
//     console.log("Grade is E")
// }
// else if(percentage < 40) {
//     console.log("Grade is F")
// }

// _____________________________________________________________________

// Question 15

// var month = Number(window.prompt("Enter month number (1-12):"));

// switch (month) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//     console.log("31 Days")
//     break;


//     case 4:
//     case 6:
//     case 9:
//     case 11:
//     console.log("30 Days")
//     break;

//     case 2:
//     console.log("28 Days")
//     break;

//     default:
//     console.log("Please enter number between 1:12")
// }

// _____________________________________________________________________

// Question 16

// var x = window.prompt("Enter an alphabet:");
// x= x.toLowerCase()

// switch (x){
//     case "a": 
//     case "e": 
//     case "i": 
//     case "o": 
//     case "u": 
//     console.log("Vowel")
//     break;

//     default:
//     console.log("Constant")
// }

// _____________________________________________________________________

// Question 17

// var x= Number(window.prompt("Enter 1st number"))
// var y= Number(window.prompt("Enter 2nd number"))

// switch(true) {
//     case (x>y):
//     console.log("Max num is" , x)
//     break;
//     case (x<y):
//     console.log("Max num is" , y)
//     break;
//     default:
//     console.log("Both are equal")
// }

// _____________________________________________________________________

// Question 18

// var x= Number(window.prompt("Enter a number"))

// switch(true) {
//     case (x %2 ==0):
//     console.log("Even number")
//     break;
//     default:
//     console.log("Not Even number")
// }

// _____________________________________________________________________

// Question 19

// var x= Number(window.prompt("Enter a number"))

// switch(true) {
//     case (x>0):
//     console.log("Positive number")
//     break;
//     case (x<0):
//     console.log("Negative number")
//     break;
//     default:
//     console.log("Zero")
// }

// _____________________________________________________________________

// Question 20

// var x = Number(window.prompt("Enter first number:"));
// var y = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");

// switch(operator) {
//     case "+":
//     console.log("Result is " + (x+y))
//     break;
//     case "-":
//     console.log("Result is " + (x-y))
//     break;
//     case "*":
//     console.log("Result is " + (x*y))
//     break;
//     case "/":
//     console.log("Result is " + (x/y))
//     break;
// }

