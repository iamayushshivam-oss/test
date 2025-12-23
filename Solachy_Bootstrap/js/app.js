const header=document.querySelector("header")
window.addEventListener("scroll",()=>{
    if(window.scrollY>=100){
      header.style.top="0px" 
    }
    else{
        header.style.top="20px"
    }
})



$('#review').owlCarousel({
    loop:true,
    nav:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:2000,
// autoplayHoverPause:true
    responsive: {
        0:{
            items:1,
        
        },
        600:{
            items:3,
        },
        1000:{
            items:3,
        
        }
    }
})

 AOS.init();