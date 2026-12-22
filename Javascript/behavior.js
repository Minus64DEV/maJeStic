const contextBox = document.getElementById("context_box")
const contextMenu = document.getElementById("context_menu")

const codeEditor = document.getElementById("code_reader")
const codeRows = document.getElementById("row_counter")

window.addEventListener("mousemove", (e)=>{
    mouse_x = e.clientX;
    mouse_y = e.clientY;
    contextBox.style.left = (mouse_x+4)+"px"
    contextBox.style.top = (mouse_y+4)+"px"
    contextBox.style.right = "initial"

    if (mouse_x > window.innerWidth/2){
        contextBox.style.left = "initial"
        contextBox.style.right = (window.innerWidth-mouse_x+4)+"px"
    }
})

window.addEventListener("contextmenu", (e)=>{
    show_context_menu()
    e.preventDefault();
})

window.addEventListener("mousedown", )

function openFileMenu(){

}

function show_context_menu(){
    contextMenu.style.display = "unset"
    contextMenu.style.top = (mouse_y-10)+"px";
    contextMenu.style.left = (mouse_x-10)+"px"
}

function hide_context_menu(){
    contextMenu.style.display = "none"
}

function update_rows(){
    codeEditor.scrollTop = codeEditor.scrollHeight

    codeRows.innerHTML = "";
    var val = codeEditor.value

    var limit = count_chars(val, "\n")

    for(let i = 0; i < limit; i++){
        codeRows.innerHTML += "<li>"+(i+1)+"</li>"
    }
}

function count_chars(string="a,b", sub_char=","){
    var arr = string.trimEnd().split(sub_char);
    return arr.length;
}

function roll_rows(){
    codeRows.scrollTop = codeEditor.scrollTop
}

mouse_x = null;
mouse_y = null;

function showContext(contextMessage="Placeholder"){
    contextBox.innerHTML=contextMessage;
    contextBox.style.border = "1px solid white"
    contextBox.style.background="#000000"
    contextBox.style.opacity = "1";
}

function hideContext(contextMessage="Placeholder"){
    contextBox.style.opacity = "0";
}