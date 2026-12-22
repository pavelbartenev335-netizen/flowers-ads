"use strict";

const caseContent = {
  video: "assets/flora-case-v2.mp4",
  period: "",
  spend: null,
  leads: null,
  reviews: []
};

const shopVisual = document.querySelector("#shop-visual");
const motionControl = document.querySelector("#motion-control");
motionControl.hidden = false;
motionControl.addEventListener("click", () => {
  const paused = shopVisual.classList.toggle("is-paused");
  motionControl.setAttribute("aria-label", paused ? "Возобновить анимацию" : "Приостановить анимацию");
});

if (caseContent.reviews.length > 0) {
  const grid = document.querySelector("#reviews-grid");
  for (const review of caseContent.reviews) {
    const figure = document.createElement("figure");
    const screenshot = document.createElement("img");
    screenshot.src = review.image;
    screenshot.alt = review.alt;
    screenshot.loading = "lazy";
    figure.append(screenshot);
    if (review.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = review.caption;
      figure.append(caption);
    }
    grid.append(figure);
  }
  grid.hidden = false;
  document.querySelector("#reviews-empty").hidden = true;
}

const $=s=>document.querySelector(s),video=$('#case-video');
let loading;
async function play(start){
 const button=$('.fresh .play');button.disabled=true;button.firstChild.textContent='…';
 loading ??= fetch(caseContent.video).then(r=>{if(!r.ok)throw Error();return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>caseContent.video);
 const src=await loading;
 if(!video.src)video.src=src;
 video.controls=true;button.hidden=true;button.disabled=false;
 video.currentTime=start;
 try{await video.play()}catch{video.controls=true}
}
$('.fresh .play').onclick=()=>play(0);$('#jump').onclick=()=>play(125);
