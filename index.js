// image array
var images = [
  "./images/hero-2.jpg",
  "./images/hero-3.jpg",  
  "./images/hero-4.jpg",  
  "./images/hero-5.png", 
  "./images/hero-6.webp",];

var currentIndex = 0;
var mainImage = document.getElementById("mainImage");
var thumbs = document.getElementsByClassName("thumb");

//function for showing image
function showImage(index) {
  currentIndex = index;
  mainImage.src = images[index];

  // applying img
  for (var i = 0; i < thumbs.length; i++) {
    thumbs[i].classList.remove("active");
  }
  thumbs[index].classList.add("active");
}

// Next image
document.getElementById("next").onclick = function() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  showImage(currentIndex);
};

// Prev image
document.getElementById("prev").onclick = function() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  showImage(currentIndex);
};

// Thumbnails click
for (var i = 0; i < thumbs.length; i++) {
  thumbs[i].onclick = function() {
    var index = parseInt(this.getAttribute("data-index"));
    showImage(index);
  };
}

// For loading images
showImage(0);
