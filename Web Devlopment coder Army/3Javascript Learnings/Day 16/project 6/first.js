const result = document.getElementById('result');

setInterval(()=>{

    const currentTime = Date.now();
    const olympicTime = new Date(2028, 6, 14).getTime();

    // console.log(currentTime);
    // console.log(olympicTime);

    let timer = olympicTime - currentTime;

    const day = Math.floor((timer)/(1000*60*60*24));
    timer %= 1000*60*60*24; // now the timer is update now the next operation is applicable on this millisecond.

    // console.log(`${day} Days ${timer} millisecond`);

    const hour = Math.floor((timer)/(1000*60*60));
    timer %= 1000*60*60;

    const minute = Math.floor((timer)/(1000*60));
    timer %= 1000*60;
    // console.log(timer)

    const second = Math.floor((timer)/(1000));
    timer %= 1000;
    // console.log(timer);

    result.textContent = (`${day} Days ${hour} hour ${minute} minute ${second} second ${timer} millisecond` );
})
