let a=document.querySelector("#div0");
let b=document.querySelector("#btn");
b.onclick = () => {
    if(b.textContent==="Hide")
    {
        console.log("Button clicked");
        a.style.visibility = "hidden"; 
        b.textContent="Show"
    }
    else
    {
        console.log("Button clicked");
        a.style.visibility = "visible"; 
        b.textContent="Hide"
    }
    
}
