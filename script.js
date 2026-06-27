// taking positive value from user
var num1 = +prompt("enter a positive  number") 
document.write( "Number : " + num1 + "<br>")
document.write("Round off value  :  " + Math.round(num1)  + "<br>")
document.write("Floor value :" + Math.floor(num1) + "<br>")
document.write("ceil value : " + Math.ceil(num1)  + "<br>")
// taking negative value from user
var num2 = +prompt("enter a negative floating point number")
document.write( "Number : " + num2 + "<br>")
document.write("Round off value  :  " + Math.round(num2)  + "<br>")
document.write("Floor value :" + Math.floor(num2) + "<br>")
document.write("ceil value : " + Math.ceil(num2)  + "<br>")
// absolute value of a number 
var num3 = +prompt("enter a number")
document.write("number : " + num3 + "<br>")
document.write("absolute value :" + Math.abs(num3) + "<br>")
// value of dice using random method
document.write("random dice value: " + (Math.floor(Math.random() * 6) + 1) + "<br>");
document.write("random dice value: " + (Math.floor(Math.random() * 6) + 1) + "<br>");
// random toss of coin using random method
document.write("random coin value: head : " + (Math.floor(Math.random() * 6) + 1) + "<br>");
document.write("random toss of coin value : tails : " + (Math.floor(Math.random() * 6) + 1) + "<br>");
// random number between 1 to and 100 : 84
document.write("random number between 1 to 100 : " + (Math.floor(Math.random() * 100 ) + 1 )+ "<br>")
// convert number into decimal number
var weight = prompt("enter your weight")
var input = parseFloat(weight)
document.write("the weight of user :" + input.toFixed(2)+ "<br>")
//secert number
var num5 = Math.floor(Math.random()* 10 ) + 1;
var secretnumber = +prompt("Guess a number between 1 and 10:")
document.write("Secret was: " + num5 + "<br>");
document.write("You entered: " + secretnumber + "<br>");
if (secretnumber === num5){
     document.write("Congratulations! You guessed it right!")
}
else{
        document.write(" wrong guess try again")
}