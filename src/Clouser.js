// 1
function createCart() {
    let items = []; // private variable

    return {
        addItem: function(item) {
            items.push(item);
            console.log(`${item} added to cart`);
        },
        getItems: function() {
            return [...items]; // return a copy to protect the real array
        },
        clearCart: function() {
            items = [];
            console.log("Cart cleared");
        }
    };
}

const cart = createCart();

cart.addItem("Laptop");
cart.addItem("Mouse");

console.log(cart.getItems()); // ["Laptop", "Mouse"]

cart.clearCart();

console.log(cart.getItems()); // []




// 2
function settingsManager() {
    let settings = {
        theme: "light",
        language: "en",
    };

    return {
        getSetting(key) {
            return settings[key];
        },
        setSetting(key, value) {
            if (settings[key] !== undefined) {
                settings[key] = value;
            }
        }
    };
}

const config = settingsManager();

console.log(config.getSetting("theme")); // light
config.setSetting("theme", "dark");
console.log(config.getSetting("theme")); // dark


// 3
function debounce(func, delay) {
    let timer;
    return function() {
        clearTimeout(timer);
        timer = setTimeout(func, delay);
    };
}

const saveInput = debounce(() => {
    console.log("Saving data...");
}, 1000);

// When user types quickly, only the last event runs after 1 second
document.querySelector("input").addEventListener("input", saveInput);
