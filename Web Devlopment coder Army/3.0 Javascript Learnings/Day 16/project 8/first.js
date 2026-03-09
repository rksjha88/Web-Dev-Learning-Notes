const body = document.querySelector('body');

body.addEventListener('click', (e)=>{

    console.log(e.clientX, e.clientY);

    //main code those execution are visible for user
    const circleElement = document.createElement('div');
    circleElement.classList.add('circle');
    circleElement.textContent = "Hi";

    const color = ["red", "yellow", "blue", "aqua", "green", "brown", "orange", "gold"];
    circleElement.style.backgroundColor = color[Math.floor(Math.random()*8)];

    circleElement.style.top = `${e.clientY-25}px`;
    circleElement.style.left = `${e.clientX-25}px`;

    body.append(circleElement);

    console.log(body); //yeh bass dikhane k liye hai, means console(backend) mai create ho raha hai.

    //yeh program create hua element ko delete karne k liya hai. if delete nahi karenge toh memory full ho jayega. and system slow ho jayega.
    setTimeout(() => {
        circleElement.remove();
    }, 5000);

})