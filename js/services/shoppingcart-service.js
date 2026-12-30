let cartService;

class ShoppingCartService {

    cart = {
        items:[],
        total:0
    };

    addToCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;
        // const headers = userService.getHeaders();

        axios.post(url, {})// ,{headers})
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Add to cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

    setCart(data)
    {
        this.cart = {
            items: [],
            total: 0
        }

        this.cart.total = data.total;

        for (const [key, value] of Object.entries(data.items)) {
            this.cart.items.push(value);
        }
    }

    loadCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Load cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })

    }

    // Show the cart page
    loadCartPage()
    {
        const data = {
            hasItems: this.cart.items.length > 0,
            isEmpty: this.cart.items.length === 0,
            total: this.cart.total.toFixed(2),
            items: this.cart.items.map(item => ({
                productId: item.product.productId,
                name: item.product.name,
                description: item.product.description || "",
                imageUrl: item.product.imageUrl || "no-image.jpg",
                price: item.product.price.toFixed(2),
                quantity: item.quantity,
                lineTotal: item.lineTotal.toFixed(2),
                less: item.quantity - 1,
                more: item.quantity + 1
            }))
        };

        templateBuilder.build("cart", data, "main");
    }

    // Send the new quantity to the API
    updateQuantity(productId, quantity)
    {
        axios.put(`${config.baseUrl}/cart/products/${productId}`, { quantity: quantity })
             .then(response => this.refreshCart(response.data))
             .catch(() => templateBuilder.append("error", { error: "Update cart failed." }, "errors"));
    }

    // Remove one product from the cart
    removeItem(productId)
    {
        axios.delete(`${config.baseUrl}/cart/products/${productId}`)
             .then(response => this.refreshCart(response.data))
             .catch(() => templateBuilder.append("error", { error: "Remove item failed." }, "errors"));
    }

    // Show the updated cart on the page
    refreshCart(data)
    {
        this.setCart(data);
        this.updateCartDisplay();
        this.loadCartPage();
    }

    // Turn the cart into an order
    checkout()
    {
        axios.post(`${config.baseUrl}/orders`, {})
            .then(response => {
                const data = {
                    message: `Thank you! Order #${response.data.orderId} is all sewn up.`
                };
                templateBuilder.append("message", data, "errors");

                // The API emptied the cart, so show it empty
                this.refreshCart({ items: {}, total: 0 });
            })
            .catch(() => templateBuilder.append("error", { error: "Checkout failed." }, "errors"));
    }

    clearCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
             .then(response => {
                 this.cart = {
                     items: [],
                     total: 0
                 }

                 this.cart.total = response.data.total;

                 for (const [key, value] of Object.entries(response.data.items)) {
                     this.cart.items.push(value);
                 }

                 this.updateCartDisplay()
                 this.loadCartPage()

             })
             .catch(error => {

                 const data = {
                     error: "Empty cart failed."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    updateCartDisplay()
    {
        try {
            // Add up the quantity of every item, not just the number of rows
            const itemCount = this.cart.items.reduce((sum, item) => sum + item.quantity, 0);
            const cartControl = document.getElementById("cart-items")

            cartControl.innerText = itemCount;
        }
        catch (e) {

        }
    }
}





document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }

});
