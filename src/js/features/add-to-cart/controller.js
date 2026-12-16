import { PRODUCT, MIN_QUANTITY, MAX_QUANTITY } from "@js/shared";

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
            id: PRODUCT.id,
            name: PRODUCT.name,
            price: PRODUCT.price,
            quantity: quantity,
            image: PRODUCT.images[0].thumbnail,
        });

        quantityController.reset();
    }

    return {
        addToCart,
    };
}