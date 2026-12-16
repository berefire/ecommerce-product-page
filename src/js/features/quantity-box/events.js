import { addSafeEventListener } from "@js/shared";

export function bindQuantityEvents({
    increaseButton,
    decreaseButton,
    quantityController,
    inputElement,
}) {
    addSafeEventListener(increaseButton, "click", quantityController.increase, "Quantity Increase Button Click");
    addSafeEventListener(decreaseButton, "click", quantityController.decrease, "Quantity Decrease Button Click");
    addSafeEventListener(inputElement, "change", quantityController.normalize, "Quantity Input Change");
}