let i = 0 ;
let sum = 0 ;
for ( i ; i <= 50 ; i++ ) {
    if ( i % 3 ==  0 && i % 5 != 0 ) {
        console.log(`${i} : fizz`) ;
        sum = sum + i ;
    } else if (  i % 3 !=  0 && i % 5 == 0 ) {
        console.log(`${i} : buzz`) ;
    } else if ( i % 3 ==  0 && i % 5 == 0 ) {
        console.log(`${i} : fizzbuzz`) ;
    } else {
        console.log(` chính số đó`) ;
    }
}
console.log(`tổng các số fizz ${sum}`) ;