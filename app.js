let num1 = Number(prompt("Enter First Number"))
let num2 = Number(prompt("Enter Second Number"))
let op = prompt("Enter Operator")

if (op == "+"){
    console.log(num1 + num2)
}
else if (op == "-"){
    console.log(num1 - num2)
}
else if(op == "*"){
    console.log(num1 * num2)
}
else if(op == "/"){
    if (num2 == 0){
        console.log("Cannot Divide by Zero")
    }
    else{
        console.log(num1 / num2)
    }
}
else if(op == "%"){
    console.log(num1 % num2)
}
else{
    console.log("Invalid Operator")
}