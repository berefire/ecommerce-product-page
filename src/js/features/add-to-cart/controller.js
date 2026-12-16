import { PRODUCT_IMAGES, MIN_QUANTITY, MAX_QUANTITY } from "@js/shared";

function sanitizeQuantity(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) return 0;

    const whole = Math.trunc(number);
    return Math.min(whole, MAX_QUANTITY);
}

export function createAddToCartController({ quantityController, cartController}) {
    function addToCart(){
        const quantity =  sanitizeQuantity(quantityController.getValue());

        if (quantity < MIN_QUANTITY) {
            return;
        }

        cartController.addItem({
            name: "Fall Limited Edition Sneakers",
            price: 125,
            quantity: quantity,
            image: PRODUCT_IMAGES[0].thumbnail,
        });

        quantityController.reset();
    }

    return {
        addToCart,
    };
}