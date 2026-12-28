// _______________JAVA SCRIPT chapter # 02 _____________________________________________________________Q:1 declare var name

// var username;
// console.log(username);

// ____________________________________________________________________________________________________Q:2 declare var name and value

// var myName = "FARHEEN";
// console.log(myName);

// _________________________________________________________________________________________________________Q:3 alert

// var message = "HELLO WORLD";
// alert(message);

//  ______________________________________________________________________________________________________Q:4  3 ALERTS STUDENTS BIO DATA 

// var myName = "JHONE DOE";
// alert(myName);

// var age = "15 YEARS OLD";
// alert(age);

// var qualification = "CERTIFIED MOBILE APPLICATION DEVELOPER";
// alert(qualification);

// ________________________________________________________________________________________________________Q:5 line break

// var message = "PIZZA \n PIZZ \n PIZ \n PI \n P";
//  alert(message);

//  ______________________________________________________________________________________________________Q:6 Concatination 

// var email = "example@gmail.com ";
//  alert("My email address is" + " " + email);

//  _____________________________________________________________________________________________________Q:7 Concatination again

// var book = "A SMARTER WAY TO LEARN JAVA SCRIPT";
//  alert("I am trying to learn from the book" + " " + book);

// ______________________________________________________________________________________________________Q:8 display in browser through js

// document.write("<h1> Yah! I can write HTML content through javascript </h1>")

// ______________________________________________________________________________________________________Q:9 special characters in alert

//  var message = "------------------&$@~*^!<>------------------";
//  alert(message);



// _________________________________________________________________CHAPTER #03 Started___________________________________


//  ______________________________________________________________________________________________________Q:1 age in alert 

// var message = "I am 15 years old";
// alert(message);

//  ______________________________________________________________________________________________________Q:2 Number in alert

//  var message = "you have visited this site 14 times";
//  alert(message);

// ______________________________________________________________________________________________________Q:3 birth year in browser

// var birthYear = 1990;
// document.write("My birth year is " + birthYear + "<br>")
// document.write("Data type of my declared variable is " + typeof birthYear)

// ______________________________________________________________________________________________________Q:4 customer data in browser


// var visitors_name = "JOHN DOE";
//  console.log(visitors_name);

//  var product = "T-Shirts";
//  console.log(product);

//  var quantity = "5 ";
//  console.log(quantity);

//  document.write(visitors_name +" " + "ordered " + quantity + product + "  " + "on XYZ Clothing store " )





//  _________________________________________________________________________Chapter # 04 started __________________________________________

//  ______________________________________________________________________________________________________Q:1 (3) var in one statement


// var my_name = "JOHN DOE";
//  console.log(my_name);

//  var age = "15";
//  console.log(age);

//  var qualification = " masters ";
//  console.log(qualification);

//  document.write("My name is "+ my_name +" " + "I am " + age + " years old " + "  " + "My qualification is " + "  " + qualification)



//  ______________________________________________________________________________________________________Q:2 legal 5 and illegal 5 var names

// legal var names:-

// 1. my_name
// 2. myName
// 3. myName1
// 4. _name
// 5. $name


// illegal var names:-

// 1. my name
// 2. my Name
// 3. 1myName
// 4. @myname
// 5. !myname

//  ______________________________________________________________________________________________________Q:3 browser work

// var variable = "$my_1stvariable"
// var special = "$"
// var character = "_"
// var names = "sensitive"
// var key = "keywords"



// document.write("<h1> Rules for naming JS variables" + "<br>")
// document.write(" variable names can only contain , numbers , " + special + " and " + character + "For example" + variable +"<br>" )
// document.write("variable must begin with a letter " + special + "or " + character + "For example: " + "sana " +special +"name, " + character + "name or name" + "<br>")
// document.write("variable names are case " + names +"<br>")
// document.write("variable names should not be JS " + key +"<br>")


// _________________________________________________________________CHAPTER #05 Started___________________________________

// ______________________________________________________________________________Q1 & Q2 MATHS EXPRESSIONS

//                                  addition


// var num = 3
// var num1 = 5
// var sum = num +num1

// document.write("addition of " + num + " + "+ num1 + " = " + sum  );

//                              subtraction


// var num = 8
// var num1 = 4
// var sub = num - num1

// document.write("Subtraction of " + num +" - "+ num1 + " = " + sub  );


//                          multiplication


// var num = 2
// var num1 = 5
// var mul = num * num1

// document.write("multiplication of " + num +" * "+ num1 + " = " + mul  );

//                             division


// var num = 8
// var num1 = 2
// var div = num / num1

// document.write("division of " + num + " / " + num1 + " = " + div);

//                                modulus

// var num = 8
// var num1 = 3
// var mod = num / num1

// document.write("modulus of " + num + " / " + num1 + " = " + mod + "<br>");





// _________________________________________________________________________________________-Q3 

// _______________________________________________-a: declare var

// var num




// _______________________________________________-b: show the value in browser

// document.write("value after variable declaration is : "  + num + "." + "<br>")





// _______________________________________________-C: initialiaze the variable with any num

// var num = 5





// _______________________________________________-d: show the value in your browser

// document.write("initial value : " + num + "<br>")




// _______________________________________________-e: increment the var

// var num = 5
// num++
// console.log(num);


// _______________________________________________-f: show the value of var


// document.write("value after increment is : " + num + "<br>")


// _______________________________________________-g: add 7 to the var

// var add = num+7
// console.log(add)


// _______________________________________________-h: show value in browser

// document.write("value after addition is : " + add + "<br>")



// _______________________________________________-i: decrement the var

// var num = 13
// num--
// console.log(num);


// _______________________________________________-j: show decrement value in browser


// document.write("value after decrement is : " + num + "<br>")



// _______________________________________________-k: show the remainder after dividing var value by 3

// var num = 9
// var remainder = num % 3
// console.log(remainder);


// _______________________________________________-l: show in browser

//  document.write("the remainder is : " + remainder + "<br>")





// _______________________________________________________________Q4. calculate the cost of buying 5 movie tickets


// var ticket = 600
// var fiveTickets = ticket * 5
// console.log(fiveTickets);


// document.write("total cost to buy 5 tickets to a movie is " + fiveTickets +"PKR")


// _______________________________________________________________Q5. show any table in browser



// for(var i =1 ; i <= 10 ; i++){
//     document.write( "5*" + i + "=" + i*5 + "<br>")
// }


//  _______________________________________________________________Q6. Temprature converter

//                                                               Celsius to Fahrenheit

// var celsius = 25;

// var fahrenheit = (celsius * 9 / 5) + 32;

// document.write(celsius + "°C is " + fahrenheit + "°F" + "<br>");


//                                                               Fahrenheit to Celsius

// var fahrenheitTemp = 70;

// var celsiusTemp = (fahrenheitTemp - 32) * 5 / 9;

// document.write(fahrenheitTemp + "°F is " + celsiusTemp + "°C");


// _______________________________________________________________Q7. shopping cart check out details

// var cusName = "FARHEEN"
// var product = "ladies watch"
// var quantity = 2
// var price = 2000
// var shippingCharges = 500
// var totalCost = price * quantity + shippingCharges
// console.log(totalCost);

// document.write("<h2> SHOPPING CART CHECKOUT <h2> ")
// document.write(" Customer Name :  " + cusName + "<br>" )
// document.write(" Product :  " + product + "<br>")
// document.write(" Quantity :  " + quantity + "<br>")
// document.write(" Price :  " + price + "<br>")
// document.write(" Shipping charges :  " + shippingCharges + "<br>")
// document.write(" Total cost :  " + "Rs." + totalCost + "<br>")





// __________________________________________________--THE END --_____________________________________________________


