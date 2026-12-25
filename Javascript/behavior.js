const contextBox = document.getElementById("context_box")
const contextMenu = document.getElementById("context_menu")

const fileMenu = document.getElementById("file_menu")

const codeEditor = document.getElementById("code_reader")
const codeRows = document.getElementById("row_counter")
const gameTester = document.getElementById("game_window");

var dragging = false;

var mouse_x = null;
var mouse_y = null;
var last_mouse_y = null;
var last_mouse_x = null;
var winx = 0;
var winy = 0;

window.addEventListener("mousemove", (e)=>{
    mouse_x = e.clientX;
    mouse_y = e.clientY;
    contextBox.style.left = (mouse_x+4)+"px"
    contextBox.style.top = (mouse_y+4)+"px"
    contextBox.style.right = "initial"

    if (dragging){

        winx += mouse_x-last_mouse_x
        winy += mouse_y-last_mouse_y

        if (gameTester.getBoundingClientRect().right > window.innerWidth){
            winx = window.innerWidth-(gameTester.getBoundingClientRect().right-gameTester.getBoundingClientRect().left)
        }

        if (gameTester.getBoundingClientRect().left < 0){
            winx = 0;
        }

        gameTester.style.top = winy+"px";
        gameTester.style.left = winx+"px";
    }

    last_mouse_x = mouse_x
    last_mouse_y = mouse_y

    if (mouse_x > window.innerWidth/2){
        contextBox.style.left = "initial"
        contextBox.style.right = (window.innerWidth-mouse_x+4)+"px"
    }
})

window.addEventListener("mouseup", (e)=>{
    dragging = false;
})

window.addEventListener("contextmenu", (e)=>{
    show_context_menu()
    e.preventDefault();
})

function drag_test_game(){
    dragging = true;
}

function playGame(){
    document.getElementById("game_window").style.display = "unset";
}

function openFileMenu(){
    if (fileMenu.style.display != "flex"){
        fileMenu.style.display="flex";
        hideContext();
    }else{
        fileMenu.style.display="none";
        showContext('File option menu');
    }
}

function hideFileMenu(){
    fileMenu.style.display="none";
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

function showContext(contextMessage="Placeholder"){
    contextBox.innerHTML=contextMessage;
    contextBox.style.border = "1px solid white"
    contextBox.style.background="#000000"
    contextBox.style.display = "unset";
}

function hideContext(contextMessage="Placeholder"){
    contextBox.style.display = "none";
}

function setMenuToActives(){
    contextMenu.innerHTML = "<li class='options'>Create new object</li>"
}

function setMenuToClipboard(){
    contextMenu.innerHTML = "<li>Clipboard</li><li class = 'options'>Copy</li><li class = 'options'>Cut</li><li class = 'options'>Paste</li>"
}