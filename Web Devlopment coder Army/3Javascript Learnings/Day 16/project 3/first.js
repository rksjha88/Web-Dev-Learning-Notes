const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();  //it's use for stop default behaviour of browser. here it is use for stop the browser from reloading.
    const Boy = document.getElementById("Boy");
    const Girl = document.getElementById("Girl")

    const l1 = Boy.value.length;
    const l2 = Girl.value.length;

    const result = Math.pow(l1+l2, 3)%101;

    document.querySelector('h2').textContent = `Result: ${result}%`;
    form.reset();
})