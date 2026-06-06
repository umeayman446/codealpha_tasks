const disply= document.querySelector(".input");
const button= document .querySelectorAll("button");
const specialChars = [ "%","*","/","-","=","+"];
let output ="";
 const calculate =(btnValue) =>     {
    if 
    (btnValue === "=" && output !== ""){
        output = eval(output.replace("%","/100"));
    }else if (btnValue === "DEL"){
        output = output.toString().slice(0, -1);
        
    }else{
        if (output === ""&& specialChars.includes(btnValue)) return;
        output+= btnValue;
    }
    disply.value= output;
 }
 button.forEach((button)   =>{
    button .addEventListener("click", (e) => calculate(e.target.dataset.value))
 })