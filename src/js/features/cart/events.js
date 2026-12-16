import { addSafeEventListener } from "@js/shared";

export function bindCartEvents({
  cartButton,
  closeButton,
  deleteButton,
  checkoutButton,
  cartDialog,
  cartController,
}) {
  addSafeEventListener(
    cartButton,
    "click",
    cartController.openCart,
    "Cart Button",
  );

  addSafeEventListener(
    closeButton,
    "click",
    cartController.closeCart,
    "Cart Close Button",
  );

  addSafeEventListener(
    cartDialog,
    "close",
    cartController.handleClose,
    "Cart Close Event",
  );

  addSafeEventListener(
    cartDialog,
    "click",
    (event) => {
      if (event.target === cartDialog) {
        cartController.closeCart();
      }
    },
    "Cart Backdrop Click",
  );

  addSafeEventListener(
    deleteButton,
    "click",
    cartController.clearCart,
    "Delete Cart Item Button",
  );

  addSafeEventListener(
    checkoutButton,
    "click",
    cartController.checkout,
    "Checkout Button",
  );
}