let output = document.getElementById('display');

function addInput(input){
    output.value += input;
}

function clearDisplay(){
    output.value = "";
}

function result(){
    output.value = (eval(output.value));
}