function getDay(dayNum){
  let display = document.querySelector('.display-day').innerHTML;
  
  let today = '';
  const days = [
    'Sunday',
    'Monday', 
    'Tuesday',
     'Wednessday',
      'Thursday', 
      'Friday', 
      'Saturday'
    ];
 
 
   // for(i = 0; i < days.length; i++){
   
 if(dayNum === 0){
     today = days[0];
  }else if(dayNum === 1){
    today = days[1];
  }else if(dayNum === 2){
    today = days[2];
  }else if(dayNum === 3){
    today = days[3]
  }else if(dayNum === 4){
    today = days[4];
  }else if(dayNum === 5){
    today = days[5];
  }else if(dayNum === 6){
    today = days[6];
  };
  console.log(today)
   document.querySelector('.display-day').innerHTML = today;
  //display = today;
  //console.log(display);
} 



