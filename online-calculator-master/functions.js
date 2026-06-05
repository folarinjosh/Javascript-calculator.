function func(placeHolder){
    return `hello, ${placeHolder}!!!`;
}
console.log(func("beans"));


function calculateAverage(...numbers){//variable amount of numbers.
    let total = 0;
    numbers.forEach(digits => {total += digits})
          return total/numbers.length
}
console.log(calculateAverage(34,34,34));
//nested functions
function func1(){
    let localScope = "local";
    console.log(localScope) 
    
    function func2(){ 
         let locaalScope2 = "local2"
        
         function func3(){
            let localScope3 = "local3"
            
            function func4(){
                let localScope4 = "local4"
            }
        }
    }
}
func1()
 





































































































