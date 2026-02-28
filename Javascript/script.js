const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".carousel-track img");
const dotsContainer = document.querySelector(".dots");

let index = 0;
const intervalTime = 3500;

/* Create dots */
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);

  dot.addEventListener("click", () => {
    index = i;
    updateCarousel();
    resetAutoplay();
  });
});

const dots = document.querySelectorAll(".dots span");

function updateCarousel() {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

function nextSlide() {
  index++;
  if (index >= slides.length) index = 0;
  updateCarousel();
}

let autoplay = setInterval(nextSlide, intervalTime);

function resetAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(nextSlide, intervalTime);
}


      let totop= document.getElementById('totop')
        window.addEventListener("scroll", function(){
            if(window.pageYOffset >100){
                totop.classList.add('active')
            }else{
                  totop.classList.remove('active')
            }
        })
        totop.addEventListener('click', function(){
            window.scrollTo(0,0)  
        })
        
        // const hour=23;
        // const minutes= 11;
        // const seconds=11;
        // const durationMs= (hour*60*60*1000)+ (minutes*60*1000)+ (seconds*1000);
        // const endTime= Date.now()+durationMs;
        // function UpdateTimer(){
        //     const now = Date.now();
        //     const remainingMs= endTime-now
        //     if (remainingMs<= 0){
        //         clearInterval(timerInterval); //stops the timer
        //         document.getElementById("timer").innerHTML="promo ended"
        //         return;
        //     }

        
        // const remainingHours= Math.floor(remainingMs/(60*60*1000))
        // const remainingMinutes= Math.floor((remainingMs%(60*1000))/(60*1000))
        // const remainingSeconds= Math.floor((remainingMs%(60*1000))/1000)
        // formattedHours=String(remainingHours).padStart(2,'0')
        // formattedMinutes=String(remainingMinutes).padStart(2,'0')
        // formattedSeconds=String(remainingSeconds).padStart(2,'0')

        // document.getElementById('timer').innerHTML=`${formattedHours} hours: ${formattedMinutes} mins: ${formattedSeconds} seconds remaining`;
        // }
        // const timerInterval=setInterval(UpdateTimer, 1000)

        // UpdateTimer();
