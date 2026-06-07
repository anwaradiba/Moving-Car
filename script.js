// let audioelement = new Audio("sound.mp3")
// let body = document.getElementById("body");
// body.addEventListener("click", ()=>{
// audioelement.src = "sound.mp3";
// audioelement.play();
// })

let start = document.getElementById("start");
let stop = document.getElementById("stop");
let sk = document.getElementById("sk");
let tre = document.getElementById("tre");
let tra = document.getElementById("tra");
let lw = document.getElementById("lw");
let rw = document.getElementById("rw");
let ca = document.getElementById("ca");



start.addEventListener("click", () => {
    sk.style.animation = "skymove 0.6s linear infinite";
    tre.style.animation = "treesmove 0.6s linear infinite";
    tra.style.animation = "trackmove 0.6s linear infinite";
    lw.style.animation = "wheelsrotate 0.6s linear infinite";
    rw.style.animation = "wheelsrotate 0.6s linear infinite";
    ca.style.animation = "carmove 0.6s linear infinite"
})

stop.addEventListener("click", () => {
    sk.style.animation = "";
    tre.style.animation = "";
    tra.style.animation = "";
    lw.style.animation = "";
    rw.style.animation = "";
    ca.style.animation = "";

})
