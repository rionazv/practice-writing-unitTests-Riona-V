function addItem(cart, item, quantity) {

    if(!Array.isArray(cart) || typeof item != "string" || typeof quantity != "number") return "Invalid input!";

    for (let i = 0; i < quantity; i++) {
        cart.push(item);
    }

    return cart;

}

function removeItem(cart, item) {

    if(!Array.isArray(cart) || typeof item != "string") return "Invalid input!";

    let index = cart.indexOf(item);
    if (index > -1) {

        cart.splice(index, 1);
        return cart;
    
    } else {
        return "Item not found!";
    }

}

function getTotalItems(cart) {

    if(!Array.isArray(cart)) return "Invalid input!";

    return cart.length;

}

module.exports = { addItem, removeItem, getTotalItems };
