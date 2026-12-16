import { DOM } from "@js/shared";
import { createGalleryController } from "./gallery/controller.js";
import { bindGalleryEvents } from "./gallery/events.js";
import { initializeLightbox } from "./lightbox/index.js";

export function initializeProductGallery() {
  const galleryController = createGalleryController({
    imageElement: DOM.productImage,
    thumbnailButtons: DOM.thumbnailButtons,
    announcerElement: DOM.galleryAnnouncer,
  });

  bindGalleryEvents({
    previousButton: DOM.galleryPreviousButton,
    nextButton: DOM.galleryNextButton,
    thumbnailButtons: DOM.thumbnailButtons,
    galleryController,
  });

  initializeLightbox({ galleryController });

  return galleryController;
}