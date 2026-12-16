import { PRODUCT_IMAGES } from "@js/shared";

export function createGalleryController({
  imageElement,
  thumbnailButtons,
  announcerElement = null,
}) {
  let currentIndex = 0;

  function render({ announce = true } = {}) {
    const image = PRODUCT_IMAGES[currentIndex];

    imageElement.src = image.full;
    imageElement.alt = image.alt;

    if (announcerElement && announce) {
      announcerElement.textContent = `Image ${currentIndex + 1} of ${PRODUCT_IMAGES.length}`;
    }

    if (thumbnailButtons?.length) {
      thumbnailButtons.forEach((button, index) => {
        const img = button.querySelector("img");
        img.src = PRODUCT_IMAGES[index].thumbnail;
        button.setAttribute("aria-pressed", String(index === currentIndex));
      });
    }
  }

  function showImage(index, { announce = true } = {}) {
    if (index < 0 || index >= PRODUCT_IMAGES.length) {
      return;
    }

    currentIndex = index;

    render({ announce });
  }

  function showNextImage() {
    currentIndex = (currentIndex + 1) % PRODUCT_IMAGES.length;

    render();
  }

  function showPreviousImage() {
    currentIndex =
      (currentIndex - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length;

    render();
  }

  function getCurrentIndex() {
    return currentIndex;
  }

  render({ announce: false });

  return {
    showImage,
    showNextImage,
    showPreviousImage,
    getCurrentIndex,
  };
}
