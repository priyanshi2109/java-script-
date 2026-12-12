// event deligation

// event deligation is a technique in which we add eventlistener on parent instead of multiple child nodes


let container = document.querySelector(".container");
container.addEventListener("click",(event)=>{
    if(event.target.classList.contains("box")){
        console.log(event.target.textContent)
    }
})