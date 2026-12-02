// Q No. 01

// let city = prompt ("Enter Your City Name");

// if (city == "karachi" || city == "Karachi") {
//     document.write("Welcome to city of lights")
// }else {
//     document.write("This city is not a city of lights")
// }

// Q No. 02

// let message = prompt ("Enter your gender");

// if (message == "male" || message == "Male") {
//     document.write("Good Morning Sir")
// }else if (message == "female" || message == "Female") {
//     document.write("Good Morning Ma'am")
// }else{
//     document.write("Correct Your Gender")
// }

// Q No. 03

// let traffic_signal = prompt ("Enter your Traffic Signal");

// if (traffic_signal == "red" || traffic_signal == "Red") {
//     document.write("Must Stop")
// }else if (traffic_signal == "yellow" || traffic_signal == "Yellow") {
//     document.write("Ready to move")
// }else if (traffic_signal == "green" || traffic_signal == "Green") {
//     document.write("Move Now")
// }else{
//     document.write("Correct Your Traffic Signal")
// }

// Q No. 04

// let fuel = +prompt ("Enter Your Fuel (litres)");

// if (fuel <= 0.25) {
//     document.write("Please refill the fuel in your car")
// }else {
//     document.write("Don't Need")
// }

// Q No. 05

// a
// let a = 4;
// if(++a === 5) {
//     alert("given condition for variable a is true")
// }else {
//     alert("given condition for variable a is fales")
// }

// b
// let b = 82;
// if(b++ === 83) {
//     alert("given condition for variable b is true")
// }else {
//     alert("given condition for variable b is fales")
// }

// c
// let c = 12;

// if (++c < 14) {
//     alert("condition 3 is true")
// }else{
//     alert("condition 3 is fales")
// }

// d
// let materialCost = 20000;
// let labourCost = 2000;
// let totalCost = materialCost + labourCost;
// if (totalCost === labourCost + materialCost) {
//     alert("The Cost Equals")
// }else{
//     alert("The Cost Not Equals")
// }

// e
// if (true) {
//     alert("True")
// }
// if (false) {
//     alert("False")
// }

// f
// if ("car" < "cat") {
//     alert("car is smaller than cat")
// }else {
//     alert("car is not smaller than cat")
// }

// Q No. 06

// let marks = +prompt("Enter Your Marks");
// let totalmarks = 300;
// let percentage = marks/totalmarks*100;

// document.write("<h1>Marks Sheet</h1>")
// if (percentage >= 80 && percentage <= 100) {
//     document.write("Total Marks : " + totalmarks + "<br>" + "Marks Obtained : " + marks + "<br>" + "Percentage : " + percentage + "<br>" + "Grade : A+" + "<br>" + "Remarks : Excellent")
// }else if (percentage >= 70 && percentage < 80) {
//     document.write("Total Marks : " + totalmarks + "<br>" + "Marks Obtained : " + marks + "<br>" + "Percentage : " + percentage + "<br>" + "Grade : A" + "<br>" + "Remarks : Good")
// }else if (percentage >= 60 && percentage < 70) {
//     document.write("Total Marks : " + totalmarks + "<br>" + "Marks Obtained : " + marks + "<br>" + "Percentage : " + percentage + "<br>" + "Grade : B" + "<br>" + "Remarks : You need to improve")
// }else if (percentage < 60) {
//     document.write("Total Marks : " + totalmarks + "<br>" + "Marks Obtained : " + marks + "<br>" + "Percentage : " + percentage + "<br>" + "Grade : Fail" + "<br>" + "Remarks : Sorry")
// }else{
//     document.write("Not Found")
// }

// Q No. 07
// let game = +prompt("Enter Your Secret Number");
// if (game == 5) {
//     document.write("Bingo! Correct Answer")
// }else {
//     document.write("Close enough to the correct answer")
// }

// Q No. 08
// let number = +prompt("Enter Your Number");
// if (number % 3 === 0) {
//     document.write("True")
// }else{
//     document.write("False")
// }

// Q No. 09
// let number = +prompt("Enter Your Number");
// if (number % 2 === 0) {
//     document.write("It's Even Number")
// }else {
//     document.write("It's odd Number")
// }

// Q No. 10 
// let temperature = +prompt("Enter A Temperature");
// if (temperature >= 40 && temperature < 50) {
//     document.write("It is too hot outside")
// }else if (temperature >= 30 && temperature < 40) {
//     document.write("The Weather today is Normal")
// }else if (temperature >= 20 && temperature < 30) {
//     document.write("Today's Weather is cool")
// }else if (temperature >= 10 && temperature < 20) {
//     document.write("OMG! Today's weather is so cool")
// }else if (temperature < 10) {
//     document.write("OMG! Today's weather is so cool")
// }else{
//     document.write("Not Found")
// }

// Q No. 11
// let firstnum = +prompt("Enter Your First Number");
// let calculator = prompt("Enter Your Answer");
// let secondnum = +prompt("Enter Your Second Number");
// let plus = firstnum + secondnum;
// let minus = firstnum - secondnum;
// let multi = firstnum * secondnum;
// let divide = firstnum / secondnum;
// if (calculator == "+") {
//     document.write ("Answer : " + plus)
// }else if (calculator == "-") {
//     document.write ("Answer : " + minus)
// }else if(calculator == "*") {
//     document.write ("Answer : " + multi)
// }else if(calculator == "/") {
//     document.write ("Answer : " + divide)
// }else{
//     document.write ("Not found")
// }