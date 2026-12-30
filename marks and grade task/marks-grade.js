var marks =parseInt(prompt("Enter your marks(out of 100):"))

if(marks>100||marks<0)
{
    document.write("please Enter a value between 0 and 100")
}
else if(marks>=90)
{
    document.write("Grade: A+")
}
else if( marks>=80)
{
    document.write("Grade: A")
}
else if( marks >=70)
{
    document.write("Grade: B")
}
else if( marks>=60)
{document.write("Grade: C")}
else if( marks>=50)
{
    document.write("Grade: D")
}
else
{
    document.write("Grade: Failed")
}