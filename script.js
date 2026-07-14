
let cancel = document.querySelector(".cancel").textContent;
let input = "";

function calculate(event){
    let ele = event.target;

    // do nothing when the target is not a button -->
    if(ele.classList.contains("button-grid") || 
      ele.classList.contains("display-input") || 
      ele.classList.contains("input-entered") || 
      ele.classList.contains("input")
    ){
        return;
    }
    
    // if target is a button then, make a click effect -->
    if(ele.classList.contains("btn")){

        // store previous color -->
        let prevClr = ele.style.backgroundColor;

        // change color to button when clicked 
        ele.style.backgroundColor = "#444345";

        // retain previous color after 100 ms -->
        setTimeout(()=>{
            ele.style.backgroundColor = prevClr;
        }, 100);
    }

    // fetch the display of the calculator -->
    let calDisplay = document.querySelector(".input-entered");

    // when the display contain the string "invalid expression", remove it change it color to white -->
    if(calDisplay.style.color == "red"){
        calDisplay.textContent = "";
        calDisplay.style.color = "white"
    }

    // adding a class for styling the entered expression -->
    calDisplay.classList.add("input");

    // evaluating the expression when '=' is clicked -->
    if(ele.textContent == "="){
        try{
        calDisplay.textContent = eval(calDisplay.textContent);
        }
        catch{
            // catching invalid expression -->
            calDisplay.textContent = "Invalid expression";
            calDisplay.style.color = "red";
        }
    }
    else if(ele.textContent == "C"){ // clearing the display of calculator
        calDisplay.textContent = "";
    }
    else if(ele.textContent == cancel){
        
        let currStr = calDisplay.textContent;
        calDisplay.textContent = currStr.substring(0, currStr.length-1);
    }
    else if(ele.textContent >= 0 && ele.textContent < 10){
        calDisplay.textContent += ele.textContent;
       
    }
    else{
        let currStr = calDisplay.textContent;

        if(currStr.length > 0 && (currStr.charAt(currStr.length-1) >= 0 && currStr.charAt(currStr.length-1) <=9))
            calDisplay.textContent += ele.textContent;
    }
}

let calc = document.querySelector(".calculator");
calc.addEventListener("click", (event) => {
    calculate(event);
});




