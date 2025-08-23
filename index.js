var mobile = document.querySelector(".mobile");
var book = document.querySelector(".book");

var desktop = document.querySelector(".desktop");


setInterval(()=>{
    setTimeout(()=>{
        book.style.opacity = "1";
        desktop.style.opacity = "0";
    },100)
    setTimeout(()=>{
        mobile.style.opacity = "1";
        book.style.opacity = "0";
        desktop.style.opacity = "0";
    },1000)
    
    setTimeout(()=>{
        desktop.style.opacity = "1";
        mobile.style.opacity = "0";
        book.style.opacity = "0";
    },1900)
    
},4000)

let charac = document.querySelector(".loading-char");

setTimeout(()=>{
    charac.textContent = "Loading...";
},4000)
