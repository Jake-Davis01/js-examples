const num = 7;

if (num === 7) {
    console.log('Exact')
} else if (num > 11) {
    console.log('High')
} else if (num < 3) {
    console.log('Low')
} else if (num > 3 && num < 11) {
    console.log('Medium')
}


for (let i = 1; i <= 30; i++) {
    console.log(i);
    if (i < 10) {
        console.log('A');
    } else if (i >= 10 && i <= 20) {
        console.log('B');
    } else {
        console.log('C');
    }
}