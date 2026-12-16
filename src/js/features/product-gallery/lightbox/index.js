import { DOM, isDesktop, onDesktopChange } from "@js/shared";

import { createGalleryController } from "../gallery/controller.js";
import { bindGalleryEvents } from "../gallery/events.js";
import { createLightboxController } from "./controller.js";
import { bindLightboxEvents } from "./events.js";

function updateTriggerFocusability() {
  if (isDesktop()) {
    DOM.productImageTrigger.removeAttribute("tabindex");
  } else {
    DOM.productImageTrigger.setAttribute("tabindex", "-1");
  }
}

function createLightboxGallery() {
  const controller = createGalleryController({
    imageElement: DOM.lightboxImage,
    thumbnailButtons: DOM.lightboxThumbnailButtons,
    announcerElement: DOM.lightboxAnnouncer,
  });

  bindGalleryEvents({
    previousButton: DOM.lightboxPreviousButton,
    nextButton: DOM.lightboxNextButton,
    thumbnailButtons: DOM.lightboxThumbnailButtons,
    galleryController: controller,
  });

  return controller;
}

export function initializeLightbox({ galleryController }) {
  const lightboxGalleryController = createLightboxGallery();

  const lightboxController = createLightboxController({
    lightbox: DOM.lightbox,
    triggerButton: DOM.productImageTrigger,
    galleryController,
    lightboxGalleryController,
  });

  bindLightboxEvents({
    triggerButton: DOM.productImageTrigger,
    closeButton: DOM.lightboxCloseButton,
    lightbox: DOM.lightbox,
    lightboxController,
  });

  updateTriggerFocusability();
  onDesktopChange(updateTriggerFocusability);
}
