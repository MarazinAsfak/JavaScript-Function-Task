// task-12

function calculateFactorial(number) {

    let result = 1;

    for (let i = number; i >= 1; i--) {
        result = result * i;
    }

    return result;
}

calculateFactorial(5);
