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

    cartDialog.showModal();
    cartButton.setAttribute("aria-expanded", "true");
    cartCloseButton.focus();
  }

  function closeCart() {
    if (cartDialog.open) {
      cartDialog.close();
    }
  }

  function handleClose() {
  cartButton.setAttribute("aria-expanded", "false");
  cartButton.focus();
}

function checkout() {
  if (!item) return;

  item = null;
  cartView.render(null);
  cartView.announce("Thank you! Your order has been placed.");
  closeCart();
}

  return {
    addItem,
    clearCart,
    getItem,
    openCart,
    closeCart,
    handleClose,
    checkout,
  };
}
