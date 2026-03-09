fetch("https://api.github.com/users")
.then((response)=>{
    return response.json();
})
.then((data)=>{
    // console.log(data);
    const parent = document.getElementById("first");

    for(let i=0; i<data.length; i++){
        const image = document.createElement('img');
        image.src = data[i].avatar_url;
        image.style.height = "400px";
        image.style.width = "400px";
        
        parent.append(image);
    }
})