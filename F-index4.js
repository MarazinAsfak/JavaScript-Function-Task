console.log('=====taks-4= Calculate Student Average =====');

 function calculateAverage(maths,science,history){

    let aeverageMark =maths+science+history/3;
    return aeverageMark;


 }
 let studentAeverageMark = calculateAverage(60,80,85);
 console.log(`Student Aeverage Mark : ${studentAeverageMark}`);