var winx = 0;
var winy = 0;

 var mouse_x = null;
 var mouse_y = null;
 var last_mouse_y = null;
 var last_mouse_x = null;

 function drag_test_game(){
    winx += mouse_x-last_mouse_x
    winy += mouse_y-last_mouse_y
    testwinW = gameTester.getBoundingClientRect().right-gameTester.getBoundingClientRect().left;
    testwinH = gameTester.getBoundingClientRect().bottom-gameTester.getBoundingClientRect().top;
    if (winx+(testwinW) > window.innerWidth){
        winx = window.innerWidth-(testwinW)
    }

    if (winx < 0){
        winx = 0;
    }

    if (winy+(testwinH) > window.innerHeight){
        winy = window.innerHeight-(testwinH)
    }

    if (winy < 0){
        winy = 0;
    }

    gameTester.style.top = winy+"px";
    gameTester.style.left = winx+"px";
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