//gotten input through document.getElement by id stored in const variable. 
const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const operatorSelectInput = document.getElementById("operator");
const calculateButton = document.getElementById("calculate");
const resultParagraph = document.getElementById("result");

//fucntion for calculating(like a method)
function calculate(){
                       //converting firstnumber input to data integer.
  const firstNumber = parseFloat(firstNumberInput.value);
                       //converting secondnumber input to data integer.
  const secondNumber = parseFloat(secondNumberInput.value);
  const operator = operatorSelectInput.value; 

//comparison and conditional statement deciding what operator for calculation
let result;

if(isNaN(firstNumber) || isNaN(secondNumber)){
  //result paragraph going to display "please enter a valid number".
  resultParagraph.textContent = "please enter a valid number";
  return;
}
switch(operator){
     case '+':
     //addition 
     result = firstNumber + secondNumber;
      break; 
     case '-':
       //subtraction
     result = firstNumber - secondNumber;
      break;
     case '*':
       //multiplication.
     result = firstNumber * secondNumber;
      break; 
    case '/':
       if( secondNumber === 0){
    //result paragraph panel on calculator will display "cant divide by 0" if you enter zero as divisor.
    resultParagraph.textContent = "cant divide by zero 0";
    return;
    }
    //division
    result = firstNumber / secondNumber;
      break; 
    case'%':
    //modulo
    result =  firstNumber % secondNumber;
      break;
    case'**':
    //exponential
    result = firstNumber ** secondNumber;
      break;
    default:  result = "invalid operation"
  } 
resultParagraph.textContent = "Answer is : " + result;
}
calculateButton.addEventListener("click", calculate);                    


//exercise.
//let x = 2;
//let y = 4;
//let temp;
//temp = x;
//x = y;
//y = temp;
//console.log(x,y);




