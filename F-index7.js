console.log('task-7 Calculate the discount');

function calculateDiscount(productPrice,Discount){

    let afterDiscount = (productPrice / Discount)*100;
    let  afterDiscountFinal = productPrice - afterDiscount;
    return afterDiscountFinal;



}
let disCountFinalAmmount = calculateDiscount(5000,18);
console.log(`Final OutPut Final Amount is : ${disCountFinalAmmount}`);
