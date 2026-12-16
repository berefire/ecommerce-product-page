import { PRODUCT, MIN_QUANTITY } from "@js/shared";

export function createAddToCartController({ quantityController, cartController}) {
    function addToCart(){
        const quantity =  quantityController.getValue();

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