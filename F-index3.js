console.log('Task find the largest Number!');
function findLargest(num1,num2,num3){

    let bigNumber = Math.max(num1,num2,num3);
    return bigNumber;


}
let bigOutPut=findLargest(30,20,80);
console.log(`Big Number OutPut : ${bigOutPut}`);