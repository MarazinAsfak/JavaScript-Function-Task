console.log('task-9');

let basicSalary = 45000;
let allownce = 10000;

let employeeSalary =(realSalary,bonusSalary)=>{

    let finalSalary = (realSalary + bonusSalary);
    return finalSalary
}
let finalEmployeeSalary = employeeSalary(basicSalary,allownce);
console.log(`Employee Salary With Allownce : ${finalEmployeeSalary}/-`);

