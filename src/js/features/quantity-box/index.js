import { DOM } from "@js/shared";

import { createQuantityBoxController } from "./controller.js";
import { bindQuantityEvents } from "./events.js";

export function initializeQuantityBox() {
    const quantityController = createQuantityBoxController({
            inputElement: DOM.quantityInput,
            announcerElement: DOM.quantityAnnouncer,
        });

    bindQuantityEvents({
        increaseButton:
            DOM.quantityIncreaseButton,

        decreaseButton:
            DOM.quantityDecreaseButton,

        inputElement: DOM.quantityInput,

        quantityController,
    });

    return quantityController;
}