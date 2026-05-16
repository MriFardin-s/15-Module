let totalSum = 0;
for( let i = 1; i < 100 ; i++){
    totalSum += i
    console.log(i);
    console.log( 'sum', totalSum);

    if( totalSum >= 100){
        break;
    }
       
}