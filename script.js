const button = document.getElementById("hellobutton");
const intro = document.getElementById("introduction");

button.addEventListener ("click",function(){
    intro.textContent = "hello! thanks for visitting may page!";
});

