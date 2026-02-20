// Carousel for Block 3
const carouselImages = [
  { src: 'Img/f1.png', text: 'F1 - ik ben fan van snelle auto\'s.' },
  { src: 'Img/nolan.png', text: 'Nolan - Nolan is iemand met een groot hart, net zoals ik.' },
  { src: 'Img/fnaf.png', text: 'FNAF - Ik hou wel van horror.' },
  { src: 'Img/Hercule_Poirot.png', text: 'Hercule Poirot - Een zeer slimme detective, die respect heeft voor iedereen' },
  { src: 'Img/inspector clouseu.png', text: 'Inspector Clouseau - een minder slimme detective; ik ben soms net zo klunzig als hem.' },
  { src: 'Img/louis de funes.png', text: 'Louis de Funès - een creatief iemand met leuke humor.' },
  { src: 'Img/intertoys.png', text: 'Intertoys - Ik heb een studentenjob bij Intertoys' },
  { src: 'Img/musea.png', text: 'Musea - ik hou van kunst en cultuur.' },
  { src: 'Img/queen.png', text: 'Queen - Muzikale legendes en mijn favoriete band.' },
  { src: 'Img/tekeken.png', text: 'Tekenen - ik teken heel graag en ben ook heel creatief.' }
];

let currentIndex = 0;

function showCarouselImage(index) {
  const img = document.getElementById('carousel-img');
  const text = document.getElementById('carousel-text');
  img.src = carouselImages[index].src;
  img.alt = carouselImages[index].text;
  text.textContent = carouselImages[index].text;
}

function prevImage() {
  currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
  showCarouselImage(currentIndex);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % carouselImages.length;
  showCarouselImage(currentIndex);
}

document.addEventListener('DOMContentLoaded', function() {
  showCarouselImage(currentIndex);
  document.getElementById('carousel-prev').addEventListener('click', prevImage);
  document.getElementById('carousel-next').addEventListener('click', nextImage);
});
