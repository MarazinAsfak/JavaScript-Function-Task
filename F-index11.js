let usageUnits = 955000;

 let calculateBill=(billUnites)=>{

    if(billUnites >= 0 && billUnites <= 60){
       return billUnites * 10;
    }
    else if(billUnites > 60 && billUnites <= 120){
        return (60 * 10) + ((billUnites - 60) * 15);
    }
    else if(billUnites > 120){
         return (60 * 10) + (60 * 15) + ((billUnites - 120) * 20);
    }


 }
 let finalAmountOfTheBill= calculateBill(usageUnits);
 console.log(`Total Bill Amount For ${usageUnits} Units : ${finalAmountOfTheBill}/-`);