let display = document.querySelector('.display-day').innerHTML;

function getDay(dayNum){
//console.log(display);
  if(dayNum === 0){
    display = 'Sunday';
    console.log('Sunday');
  }else if(dayNum === 1){
    console.log('Monday');
  }else if(dayNum === 2){
    console.log('Tuesday');
  }else if(dayNum === 3){
    console.log('Wednessday');
  }else if(dayNum === 4){
    console.log('Thursday');
  }else if(dayNum === 5){
    console.log('Friday');
  }else if(dayNum === 6){
    console.log('Saturday');
  }
}


