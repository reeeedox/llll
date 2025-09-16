
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('imageInput');
const result = document.getElementById('result');
const uploadedImage = document.getElementById('uploadedImage');
const ratingText = document.getElementById('ratingText');
const ding = document.getElementById('ratingSound');
const airhorn = new Audio('airhorn.mp3');
const boo = new Audio('boo.mp3');

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.style.background = '#2a2a2a';
});

dropZone.addEventListener('dragleave', () => {
  dropZone.style.background = '#1e1e1e';
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.style.background = '#1e1e1e';
  fileInput.files = e.dataTransfer.files;
  previewImage();
});

fileInput.addEventListener('change', previewImage);

function previewImage() {
  const file = fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    uploadedImage.src = e.target.result;
    result.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

// остальные функции rateAss, shareTwitter, downloadMeme, resetForm те же, добавим после


// rest of the logic omitted for demo