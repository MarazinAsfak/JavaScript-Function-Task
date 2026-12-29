console.log('Task-8');

let celsiusCount = 30;

let fahrenheit = (celsius) =>{
 
    let fahrenheit = (celsius * 9/5)+32;
    return fahrenheit;
    
}
  let fahrenheitOutput = fahrenheit(celsiusCount);
  console.log(`${celsiusCount} °C to ${fahrenheitOutput} °F`);