export function createCartController({
  cartView,
  cartDialog,
  cartButton,
  cartCloseButton,
}) {
  let item = null;

  function addItem(product) {
    if (!item) {
      item = { ...product };
    } else {
      item.quantity += product.quantity;
    }

    cartView.render(item);
    cartView.announce(
      `Added ${cartView.pluralizeItems(product.quantity)} of ${product.name} to the cart. ` +
        `Cart total: ${cartView.pluralizeItems(item.quantity)}.`,
    );
  }

  function clearCart() {
    const removedName = item?.name;
    item = null;
    
    cartView.render(null);

    if (removedName) {
      cartView.announce(
        `Removed ${removedName} from the cart. Your cart is empty.`,
      );
    }

    if (cartDialog.open) {
      cartCloseButton.focus();
    }
  }

  function getItem() {
    return item;
  }

  function openCart() {
    cartView.render(item);

    if (cartDialog.open) return;

    cartDialog.show();
    cartButton.setAttribute("aria-expanded", "true");
    cartCloseButton.focus();
  }

  function closeCart() {
    if (!cartDialog.open) return;

    const focusWasInside = cartDialog.contains(document.activeElement);

    cartDialog.close();
    cartButton.setAttribute("aria-expanded", "false");

    if (focusWasInside) {
      cartButton.focus();
    }
  }

  return {
    addItem,
    clearCart,
    getItem,
    openCart,
    closeCart,
  };
}
