const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnDim1UfuXkxNMIEXeEhmE_Yg0cu8FosK_6g&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkhYUVPqrX65v7WmieBCjfXMMFtbNDd2OQBg&s",
  "https://cdn.auto.az/az/5cd/748/fec2b21a78b88488a3de5698f0d9e258t",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJadvwUqELTTzUfU82CEWRkvPMmAwYJhDBjA&s"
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