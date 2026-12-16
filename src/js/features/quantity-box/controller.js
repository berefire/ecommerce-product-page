import { sanitizeQuantity } from "@js/shared";

export function createQuantityBoxController({
    inputElement,
    announcerElement,
}) {
    function getValue() {
        return sanitizeQuantity(inputElement.value);
    }

    function setValue(value) {
        const safeValue = sanitizeQuantity(value);
        inputElement.value = safeValue;
    }

    function normalize() {
        setValue(getValue());
    }

    function increase(){
        setValue(getValue() + 1);
        announcerElement.textContent = `Quantity: ${getValue()}`;
    }

    function decrease(){
        setValue(getValue() - 1);
        announcerElement.textContent = `Quantity: ${getValue()}`;
    }

    function reset(){
        setValue(0);
    }

    return {
        getValue,
        setValue,
        increase,
        decrease,
        reset,
        normalize,
    };
}