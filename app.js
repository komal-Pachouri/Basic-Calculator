let display=document.getElementById("display");

//display value in calc
function appendValue(value){
    display.value+=value;
}

//  clearDisplay
function clearDisplay(){
    display.value="";
}

//delete last value
function deleteLast(){
    display.value=display.value.slice(0,-1);
}

//to calculate result
function calculateResult(){
    try{
        display.value=eval(display.value);
    }catch{
        display.value="Error";
    }
}

//toggle the sign
 function toggleSign(){
    const display=document.getElementById("display");
    if(display.value.startsWith('-')){
        display.value=display.value.slice(1);

    }else if(display.value!==''){
        display.value='-'+display.value;
    }
 }

const toggleButton=document.getElementById("toggle-theme");
toggleButton.addEventListener("click",()=>{
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        toggleButton.textContent="☀";
    }else{
        toggleButton.textContent="🌙";
    }
})