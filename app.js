const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwW_NcLKvEvMT1Z5iXckzU1PJk6XnQzFyQeg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0mRRSCRYvXVD0B5uf1h9GhMIVf1KwQIV0nQ&s",
  "https://cdn-3.motorsport.com/images/amp/Yv89RdL0/s6/bmw-m4-gt3-1.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvWYsWxxBQ4m2qlbU12hO7-PHRsHjpu6RcPw&s"
];

let index = 0;

const slide = document.getElementById('slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showImage() {
  slide.src = images[index];
}

prevBtn.addEventListener('click', () => {
  index = (index - 1 + images.length) % images.length;
  showImage();
});

nextBtn.addEventListener('click', () => {
  index = (index + 1) % images.length;
  showImage();
});