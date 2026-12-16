import { isDesktop, lockScroll, unlockScroll } from "@js/shared";

export function createLightboxController({
  lightbox,
  triggerButton,
  galleryController,
  lightboxGalleryController,
}) {
  function openLightbox() {
    if (!isDesktop()) {
      return;
    }

    const currentIndex = galleryController.getCurrentIndex();
    lightboxGalleryController.showImage(currentIndex, { announce: false });

    lightbox.showModal();
    triggerButton.setAttribute("aria-expanded", "true");
    lockScroll();
  }

  function closeLightbox() {
    if (lightbox.open) {
      lightbox.close();
    }
  }

  function handleClose() {
    const lightboxIndex = lightboxGalleryController.getCurrentIndex();
    galleryController.showImage(lightboxIndex, { announce: false });

    unlockScroll();
    triggerButton.setAttribute("aria-expanded", "false");
    triggerButton.focus();
  }

  function handleViewportChange(event) {
    if (!event.matches) {
      closeLightbox();
    }
  }

  return {
    openLightbox,
    closeLightbox,
    handleClose,
    handleViewportChange,
  };
}
