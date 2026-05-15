var backgrounds = document.querySelectorAll('.background');
const slider = document.querySelector('.slider-images');
const images = Array.from(slider.children);

const productData = [
  { title: "Samsung Galaxy Watch 6", description: "Advanced BioActive Sensor | Sleep Tracking | Heart Rate Monitor | GPS | 40 Hours Battery | Sapphire Crystal Display", price: "$299.99" },
  { title: "Samsung Galaxy Watch 6", description: "Premium stainless steel finish | Advanced BioActive Sensor | Sapphire Crystal Display | 40 Hours Battery", price: "$329.99" },
  { title: "Samsung Galaxy Watch 6", description: "Luxury gold edition | Advanced BioActive Sensor | Premium leather strap | 40 Hours Battery", price: "$299.99" },
  { title: "Samsung Galaxy Watch 6", description: "Advanced BioActive Sensor | Sleep Tracking | Heart Rate Monitor | GPS | 40 Hours Battery", price: "$299.99" },
  { title: "Samsung Galaxy Watch 6", description: "Premium stainless steel finish | Advanced BioActive Sensor | Sapphire Crystal Display", price: "$329.99" },
  { title: "Samsung Galaxy Watch 6", description: "Luxury gold edition | Advanced BioActive Sensor | Premium leather strap", price: "$299.99" }
];

let imageIndex = 0;
let isTransitioning = false;

const productTitle = document.querySelector('.product-title');
const productDescription = document.querySelector('.product-description');
const productPrice = document.querySelector('.product-price');
const sliderContent = document.querySelector('.slider-content');

function updateContent(index) {
  sliderContent.style.opacity = '0';
  setTimeout(() => {
    productTitle.textContent = productData[index].title;
    productDescription.textContent = productData[index].description;
    productPrice.textContent = productData[index].price;
    sliderContent.style.opacity = '1';
  }, 300);
}

function updateSlider() {
  if (isTransitioning) return;
  isTransitioning = true;
  
  images.forEach(image => {
    image.classList.remove('active', 'previous', 'next', 'inactive');
  });

  images[imageIndex].classList.add('active');

  if (imageIndex - 1 >= 0) {
    images[imageIndex - 1].classList.add('previous');
  } else {
    images[images.length - 1].classList.add('previous');
  }

  if (imageIndex + 1 < images.length) {
    images[imageIndex + 1].classList.add('next');
  } else {
    images[0].classList.add('next');
  }

  images.forEach((image, index) => {
    if (index !== imageIndex && index !== (imageIndex - 1 + images.length) % images.length && index !== (imageIndex + 1) % images.length) {
      image.classList.add('inactive');
    }
  });

  backgrounds.forEach((background) => {
    background.style.opacity = 0;
  });
  
  backgrounds[imageIndex].style.opacity = 1;
  updateContent(imageIndex);
  
  setTimeout(() => {
    isTransitioning = false;
  }, 1000);
  
  imageIndex = (imageIndex + 1) % images.length;
}

updateSlider();
setInterval(updateSlider, 3000);