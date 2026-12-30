// Function without Parameter & without Return
console.log('Function without Parameter & without Return');
function without(){
    let a =12;
    let b =13;
    let c =a+b;
    console.log(c);
}
without();

console.log('Function with Parameter & without Return')
//Function with Parameter & without Return
function withpara(a,b){
    let c =a+b;
    console.log(c);
}
withpara(20,40);

console.log('Function without Parameter & with Return')
// Function without Parameter & with Return
 function withretrn(){
    let num1=20;
    let num2=30;
    let total =num1+num2;
    return total;
 }
 let ret= withretrn();
 console.log(ret);


 //Function with Parameter & with Return
 console.log('Function with Argument & with paramiter  & with Return');
 function withwhole(get1,get2){

    let totalSub = get1 - get2;
    return totalSub;

 }
 let withonly = withwhole(30,20);
 console.log(withonly);


//  i tried the demo outputs is correctly 