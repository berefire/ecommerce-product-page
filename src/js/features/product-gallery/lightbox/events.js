import { addSafeEventListener, onDesktopChange } from "@js/shared";

export function bindLightboxEvents({
  triggerButton,
  closeButton,
  lightbox,
  lightboxController,
}) {
  addSafeEventListener(triggerButton, "click", lightboxController.openLightbox, "Lightbox Trigger Button");

  addSafeEventListener(closeButton, "click", lightboxController.closeLightbox, "Lightbox Close Button");

  // Runs after every close: button, Escape, or viewport change
  addSafeEventListener(lightbox, "close", lightboxController.handleClose, "Lightbox Close Event");

  onDesktopChange(lightboxController.handleViewportChange);
}