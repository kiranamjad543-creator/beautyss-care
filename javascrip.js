// const searchInput = document.getElementById("searchInput");
// const roleFilter = document.getElementById("roleFilter");
// const cards = document.querySelectorAll(".ui-card");

// searchInput.addEventListener("input", filterCards);
// roleFilter.addEventListener("change", filterCards);

// function filterCards() {
//   const search = searchInput.value.toLowerCase();
//   const role = roleFilter.value;

//   cards.forEach(card => {
//     const name = card.dataset.name;
//     const cardRole = card.dataset.role;

//     const matchesSearch = name.includes(search);
//     const matchesRole = role === "all" || role === cardRole;

//     card.style.display = matchesSearch && matchesRole ? "block" : "none";
//   });
// }

// let slideIndex = 1;
//     showSlides(slideIndex);

//     function plusSlides(n) {
//         showSlides(slideIndex += n);
//     }

//     function showSlides(n) {
//         let i;
//         let slides = document.getElementsByClassName("slide");
//         if (n > slides.length) {slideIndex = 1}    
//         if (n < 1) {slideIndex = slides.length}
//         for (i = 0; i < slides.length; i++) {
//             slides[i].style.display = "none";  
//         }
//         slides[slideIndex-1].style.display = "block";  
//     }

//     // Auto Slide Feature (Optional: Har 5 seconds baad slide change hogi)
//     setInterval(() => {
//         plusSlides(1);
//     }, 5000);