var num1 = parseInt(prompt("Enter your 1st number:"))
var num2 = parseInt(prompt("Enter your 2nd number:"))
var num3 = parseInt(prompt("Enter your 3rd number:"))

if(num1>= num2 && num1 >=num3)
{
    document.write("The largest number is:" +num1)
}
else if(num2>=num1&& num2>= num3)
{
    document.write("The largest number is:"+num2)
}
else
{
    document.write("The largest number is:" + num3)
}