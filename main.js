    document.addEventListener("DOMContentLoaded",()=>{
    var random = Math.random()*100;
        document.getElementById("header").style.backgroundColor="rgb("+random+","+random*10+","+random*100+")";
    });

    const navlinks = document.querySelectorAll("nav a");
    navlinks.forEach(function(link){
        link.addEventListener("click",function(e){
            const linkText = link.textContent.trim();
            alert(linkText);
        });    
    });