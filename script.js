let selectedImg = document.querySelector('.gallery-item.selected');

function selectImage(element) {
    document.querySelectorAll('.gallery-item').forEach(img => img.classList.remove('selected'));
    element.classList.add('selected');
    selectedImg = element;
    
    document.getElementById('widthInput').value = selectedImg.clientWidth;
    document.getElementById('heightInput').value = selectedImg.clientHeight;
    document.getElementById('borderInput').value = parseInt(window.getComputedStyle(selectedImg).borderWidth);
    document.getElementById('altInput').value = selectedImg.alt;
}

function moveUp() {
    const prev = selectedImg.previousElementSibling;
    if (prev) {
        selectedImg.parentNode.insertBefore(selectedImg, prev);
    }
}

function moveDown() {
    const next = selectedImg.nextElementSibling;
    if (next) {
        selectedImg.parentNode.insertBefore(next, selectedImg);
    }
}

function updateImage() {
    if (!selectedImg) return;
    
    selectedImg.style.width = document.getElementById('widthInput').value + 'px';
    selectedImg.style.height = document.getElementById('heightInput').value + 'px';
    selectedImg.style.borderWidth = document.getElementById('borderInput').value + 'px';
    selectedImg.alt = document.getElementById('altInput').value;
}