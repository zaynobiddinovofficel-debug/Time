function play() {
    const array1 = Array.from({length:10000}, (el,index) => {
        return Math.random();
    });

    const array2 = Array.from({length:10000}, (el,index) => {
        return array1;
    });

    let sum = 0;

    array2.forEach((array) => {
        array.forEach((el) => {
            sum += el;
        });
    });

    return sum;
}

onmessage = (evt) => {
    if(evt.data === "play") {
        const result = play();
        postMessage(result);
    }
}

