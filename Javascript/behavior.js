//###############################################
//#############      Constants      #############
//#region########################################
const contextBox = document.getElementById("context_box")
const contextMenu = document.getElementById("context_menu")

const fileMenu = document.getElementById("file_menu")

const codeEditor = document.getElementById("code_reader")
const codeRows = document.getElementById("row_counter")
const gameTester = document.getElementById("game_window");
const gameSurface = document.getElementById("game_test");
const ctx = gameSurface.getContext("2d");

//##################################################
//#############      EndConstants      #############
//#endregion########################################

var object_list = [];

var winx = 0;
var winy = 0;

var mouse_x = null;
var mouse_y = null;
var last_mouse_y = null;
var last_mouse_x = null;

//Time management and deltas
expected_frames = 60;
const target_delta = 1000/expected_frames
var current_delta = 0;
var last_time = 0;
var delta_time = 0;

//Flags
var running = false;
var ableToRun = false;
var dragging = false;
var fullscreen = false; 

//##################################################################
//########################      Events      ########################
//#region###########################################################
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

    if (dragging){
        drag_test_game()
    }

    last_mouse_x = mouse_x
    last_mouse_y = mouse_y
})

window.addEventListener("mouseup", (e)=>{
    dragging = false;
})

window.addEventListener("contextmenu", (e)=>{
    show_context_menu()
    e.preventDefault();
})

window.addEventListener("resize", (e)=>{
    if (fullscreen){
        document.getElementById("game_window").style.width = (window.innerWidth-8)+"px"
        document.getElementById("game_window").style.height = (window.innerHeight-8)+"px"
    }
})

//#####################################################################
//########################      EndEvents      ########################
//#endregion###########################################################

//#####################################################################
//########################      Functions      ########################
//#region##############################################################

//....................................................
//..............      Game testing      ..............
//#region.............................................
function drag_test_game(){
    winx += mouse_x-last_mouse_x
    winy += mouse_y-last_mouse_y
    var testwinW = gameTester.getBoundingClientRect().right-gameTester.getBoundingClientRect().left;
    var testwinH = gameTester.getBoundingClientRect().bottom-gameTester.getBoundingClientRect().top;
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
//....---................................................
//..............      EndGame testing      ..............
//#endregion.............................................

//.........................................................
//..............      File Menu options      ..............
//#region..................................................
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
//............................................................
//..............      EndFile Menu options      ..............
//#endregion..................................................

//............................................................
//..............      Context Menu options      ..............
//#region.....................................................
function show_context_menu(){
    contextMenu.style.display = "unset"
    contextMenu.style.top = (mouse_y-10)+"px";
    contextMenu.style.left = (mouse_x-10)+"px"
}

function hide_context_menu(){
    contextMenu.style.display = "none"
}

function setMenuToActives(){
    contextMenu.innerHTML = "<li class='options'>Create new object</li>"
}

function setMenuToClipboard(){
    contextMenu.innerHTML = "<li>Clipboard</li><li class = 'options'>Copy</li><li class = 'options'>Cut</li><li class = 'options'>Paste</li>"
}

//...............................................................
//..............      EndContext Menu options      ..............
//#endregion........................................................

//...................................................
//..............      Code editor      ..............
//#region............................................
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

//......................................................
//..............      EndCode editor      ..............
//#endregion............................................

//...............................................
//..............      Context      ..............
//#region........................................
function showContext(contextMessage="Placeholder"){
    contextBox.innerHTML=contextMessage;
    contextBox.style.border = "1px solid white"
    contextBox.style.background="#000000"
    contextBox.style.display = "unset";
}

function hideContext(contextMessage="Placeholder"){
    contextBox.style.display = "none";
}

//..................................................
//..............      EndContext      ..............
//#endregion........................................

//########################################################################
//########################      EndFunctions      ########################
//#endregion##############################################################

//......................................
//........      Instancing      ........
//#region...............................
class PlayingObject{
    constructor(initial_x, initial_y){
        this.ix = initial_x;
        this.x = initial_x;
        this.iy = initial_y;
        this.y = initial_y;
        this.hspp = 1;
        this.vspp = 0;

        this.drawMySelf()
    }

    step(){
        this.x += this.hspp;
        this.y += this.vspp;
    }

    drawMySelf(){
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(this.x, this.y, 20, 20);
    }

    resetMyself(){
        this.x = this.ix;
        this.y = this.iy;
        this.hspp = 1;
        this.vspp = 0;
    }
}

//.........................................
//........      EndInstancing      ........
//#endregion...............................

//#####################################################################
//########################      Game Loop      ########################
//#region##############################################################
function playGame(){
    document.getElementById("game_window").style.display = "unset";
    document.getElementById("pauseGame").removeAttribute("class");
    document.getElementById("mstopGame").removeAttribute("class");
    document.getElementById("runGame").setAttribute("class", "not_available");
    if (!ableToRun){
        ableToRun = true;
        gameloop(0);
    }
    if (!running){
        running = true
    }
}

function stopGame(){
    if (ableToRun){
        console.log("Stopped!");
        document.getElementById("game_window").style.display = "none";
        document.getElementById("runGame").removeAttribute("class");
        document.getElementById("pauseGame").setAttribute("class", "not_available");
        document.getElementById("mstopGame").setAttribute("class", "not_available");
        running = false;
        ableToRun = false;
    }

    for(let i = 0; i < object_list.length; i++){
        object_list[i].resetMyself();
    }
    ctx.fillStyle = "#000000";
}

function pauseGame(){
    if (running){
        console.log("Paused!");
        document.getElementById("runGame").removeAttribute("class");
        document.getElementById("pauseGame").setAttribute("class", "not_available")
        running = false;
    }
}

function setFullscreenBor(){
    fullscreen = !fullscreen;
    if (fullscreen){
        document.getElementById("game_window").style.top = 0;
        document.getElementById("game_window").style.left = 0;
        document.getElementById("game_window").style.width = (window.innerWidth-8)+"px"
        document.getElementById("game_window").style.height = (window.innerHeight-8)+"px"
        winx = 0;
        winy = 0;
    }else{
        document.getElementById("game_window").style.width = "initial"
        document.getElementById("game_window").style.height = "initial"
    }
}

function step_everything(){
    for (let i = 0; i < object_list.length; i++){
        object_list[i].step();
    }
}

function draw_everything(){
    ctx.fillStyle = "#000000";
    ctx.fillRect(0,0, gameSurface.width, gameSurface.height);

    for (let i = 0; i < object_list.length; i++){
        object_list[i].drawMySelf();
    }
}

function gameloop(ctimer){
    if (running){
        step_everything()
        draw_everything()
    }

    if (ableToRun){
        requestAnimationFrame(gameloop);
    }
}

function render(ctimer){
    if (running){
        step_everything()
        draw_everything()
    }

    if (ableToRun){
        requestAnimationFrame(render);
    }
}

//########################################################################
//########################      EndGame Loop      ########################
//#endregion##############################################################