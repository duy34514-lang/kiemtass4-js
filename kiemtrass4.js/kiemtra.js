let number = 20 ;
if ( number % 2 == 0 ) {
    console.log(`${number} là số chẵn`) ;
} else {
    console.log(`${number} là số lẻ`) ;
}
if ( number > 0 ) {
    console.log(`${number} là số dương`) ;
    for ( let i = 0 ; i < number ; i++ ) {
        console.log(`${ i + 1}`) ;
    }
} else if ( number < 0) {
    console.log(`${number} là số âm`) ;
    console.log(`${number} không hợp để tạo dãy số`) ;
} else {
    console.log(`${number} bằng không `) ;
}