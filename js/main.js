document.addEventListener("DOMContentLoaded", () => {
  // Tab functionality for class schedules
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      const day = tab.getAttribute("data-day");
      document.getElementById(day).classList.add("active");
    });
  });
});

// Testimonial Carousel Logic
let testimonials = document.querySelectorAll('.testimonial');
let index = 0;

function showTestimonial(i) {
  testimonials.forEach(t => t.classList.remove('active'));
  testimonials[i].classList.add('active');
}

setInterval(() => {
  index = (index + 1) % testimonials.length;
  showTestimonial(index);
}, 4000); // change testimonial every 4 seconds
