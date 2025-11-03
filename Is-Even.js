/*function isEven(n){
  return n % 2 === 0;
}

/*console.log(isEven(4));
console.log(isEven(7));
console.log(isEven(0));


function numEvens(a, b){
  let output = 0;
  for(i = a; i <= b; i++){
    if(isEven(i)){
      output++;
    };
  }
  return output;
}

console.log(numEvens(1, 10));
console.log(numEvens(2, 8));
console.log(numEvens(5, 5));*/


function factorial(n){
  let factorial = 1;
  for(i = n; i > 0; i--){
    factorial *= i;
  }
  if(n === 0){
    return 1
  }
  return factorial;
}

console.log(factorial(5));
console.log(factorial(0));
console.log(factorial(3));