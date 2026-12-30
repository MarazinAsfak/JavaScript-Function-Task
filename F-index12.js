// task-12

 let calculateFactorial=(number)=>{

    let result = 1;

    for (let i = number; i >= 1; i--) {
        result = result * i;
    }

    return result;
}

let finalOutPut = calculateFactorial(10);
console.log(`Factorial : ${finalOutPut}`);