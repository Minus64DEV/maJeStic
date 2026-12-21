const contextBox = document.getElementById("context_box")

function openFileMenu(){

}

mouse_x = null;
mouse_y = null;

window.addEventListener("mousemove", (e)=>{
    mouse_x = e.clientX;
    mouse_y = e.clientY;
    contextBox.style.left = (mouse_x+4)+"px"
    contextBox.style.top = (mouse_y+4)+"px"
})

function showContext(contextMessage="Placeholder"){
    contextBox.innerHTML=contextMessage;
    contextBox.style.border = "1px solid white"
    contextBox.style.background="#000000"
    contextBox.style.opacity = "1";
}

function hideContext(contextMessage="Placeholder"){
    contextBox.style.opacity = "0";
}