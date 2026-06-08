const { addItem, removeItem, getTotalItems } = require('../cart.js');

let cart = [];

test("Positive addItem test case", function() {
    expect(addItem(cart, "apple", 3)).toStrictEqual(["apple", "apple", "apple"]);
});

test("Negative addItem test case", function() {
    expect(addItem(cart, "apple", "3")).toBe("Invalid input!");
});

test("Edge addItem test case", function() {
    expect(addItem("cart", undefined, -5)).toBe("Invalid input!");
});

//--------------------------------------------------------------------------------------------------------------

test("Positive removeItem test case", function() {
    expect(removeItem(cart, "apple")).toStrictEqual(["apple", "apple"]);
});

test("Negative removeItem test case", function() {
    expect(removeItem(cart, "banana")).toBe("Item not found!");
});

test("Edge removeItem test case", function() {
    expect(removeItem(cart, cart)).toBe("Invalid input!");
});

//--------------------------------------------------------------------------------------------------------------

test("Positive getTotalItems test case", function() {
    expect(getTotalItems(cart)).toStrictEqual(2);
});

test("Negative getTotalItems test case", function() {
    expect(getTotalItems("cart")).toBe("Invalid input!");
});

test("Edge getTotalItems test case", function() {
    expect(getTotalItems()).toBe("Invalid input!");
});
