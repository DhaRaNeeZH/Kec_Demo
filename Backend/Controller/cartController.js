const Cart = require("../Model/cartSchema");//import cart model

// Get logged-in user's cart
exports.getCart = async (req, res) => {//function to get the logged-in user's cart
  try {//get the cart from the database using the logged-in user's ID and populate the product details in the items array
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product",//populate the product details in the items array
    );
    res.json(cart || { user: req.user._id, items: [] });//return the cart or an empty cart if not found
  } catch (error) {//catch block to handle errors
    res.status(500).json({ message: error.message });//return a 500 status code with an error message
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {//function to add an item to the cart
  try {
    const { productId, quantity = 1 } = req.body;//get the product ID and quantity from the request body
    let cart = await Cart.findOne({ user: req.user._id });//get the cart from the database using the logged-in user's ID

    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        items: [{ product: productId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId,
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }
      await cart.save();
    }

    const updatedCart = await cart.populate("items.product");
    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Increase item quantity by 1
exports.increaseQty = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.product.toString() === productId);
    if (!item) return res.status(404).json({ message: "Item not in cart" });

    item.quantity += 1;
    await cart.save();

    const updatedCart = await cart.populate("items.product");
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Decrease item quantity by 1 (removes item if quantity reaches 0)
exports.decreaseQty = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const itemIndex = cart.items.findIndex(
      (i) => i.product.toString() === productId,
    );
    if (itemIndex === -1)
      return res.status(404).json({ message: "Item not in cart" });

    if (cart.items[itemIndex].quantity > 1) {
      cart.items[itemIndex].quantity -= 1;
    } else {
      cart.items.splice(itemIndex, 1);
    }

    await cart.save();
    const updatedCart = await cart.populate("items.product");
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove item completely from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.product.toString() !== productId);
    await cart.save();

    const updatedCart = await cart.populate("items.product");
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};