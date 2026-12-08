const card=document.querySelector("#premiumCard");
const feedback=document.querySelector("#feedback");
document.querySelectorAll("[data-flip]").forEach(button=>{
  button.addEventListener("click",()=>{
    const target=document.getElementById(button.dataset.flip);
    target.classList.toggle("is-flipped");
    feedback.textContent=target.classList.contains("is-flipped")?"Flight details opened.":"Back to San Francisco trip.";
  });
});
document.querySelectorAll(".heart").forEach(button=>{
  button.addEventListener("click",()=>{
    const active=button.classList.toggle("is-favorite");
    button.textContent=active?"♥":"♡";
    feedback.textContent=active?"San Francisco saved to favourites.":"Removed from favourites.";
  });
});
document.querySelectorAll(".book-basic,.confirm-book").forEach(button=>{
  button.addEventListener("click",()=>{feedback.textContent="Booking demo selected — no payment or reservation is processed.";});
});
