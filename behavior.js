document.body.innerHTML+="<canvas id='scene_editor'></canvas>"
surf = scene_editor;
var bounds = surf.getBoundingClientRect();

surf.width = window.innerWidth-bounds.left*2;
surf.height = window.innerHeight-bounds.top*1.1;

ctx = scene_editor.getContext("2d");

engine_mouse_x = null;
engine_mouse_y = null;

window.addEventListener("mousemove", (e)=>{
    engine_mouse_x = e.clientX;
    engine_mouse_y = e.clientY;
})

window.addEventListener("resize", (e)=>{
    surf.width = window.innerWidth-bounds.left*2;
    surf.height = window.innerHeight-bounds.top*1.1;
})