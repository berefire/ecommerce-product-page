export function createCartView({
  badgeElement,
  emptyMessageElement,
  cartFilledContentElement,
  imageElement,
  titleElement,
  priceElement,
  quantityElement,
  totalElement,
  checkoutButton,
  cartButton,
  announcerElement,
}) {
  function pluralizeItems(count) {
    return `${count} ${count === 1 ? "item" : "items"}`;
  }

  function updateCartButtonLabel(count) {
    const label =
      count === 0
        ? "View shopping cart, empty"
        : `View shopping cart, ${pluralizeItems(count)}`;

    cartButton.setAttribute("aria-label", label);
  }

  function announce(message) {
    announcerElement.textContent = "";
    requestAnimationFrame(() => {
      announcerElement.textContent = message;
    });
  }

  function render(item) {
    updateCartButtonLabel(item?.quantity ?? 0);

    if (!item) {
      badgeElement.hidden = true;
      emptyMessageElement.hidden = false;
      cartFilledContentElement.hidden = true;
      checkoutButton.hidden = true;
      cartButton.removeAttribute("data-has-items");

      return;
    }

    const total = item.price * item.quantity;

    badgeElement.hidden = false;
    cartButton.setAttribute("data-has-items", "true");
    badgeElement.textContent = item.quantity;
    emptyMessageElement.hidden = true;
    cartFilledContentElement.hidden = false;
    checkoutButton.hidden = false;

    imageElement.src = item.image;
    imageElement.alt = "";

    titleElement.textContent = item.name;
    priceElement.textContent = `$${item.price.toFixed(2)}`;
    quantityElement.textContent = item.quantity;
    totalElement.textContent = `$${total.toFixed(2)}`;
  }

  return {
    render, announce, pluralizeItems
  };
}
