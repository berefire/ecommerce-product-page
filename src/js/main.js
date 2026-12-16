import "@styles/main.css";

import {
    initializeAvatar,
    initializeMenu,
    initializeProductGallery,
    initializeQuantityBox,
    initializeCart,
    initializeAddToCart,
} from "@js/features";

const quantityController = initializeQuantityBox();
const cartController = initializeCart();

initializeAvatar();
initializeMenu();
initializeProductGallery();
initializeAddToCart({
    quantityController,
    cartController,
});