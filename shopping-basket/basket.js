class Basket {
    #basket;

    constructor() {
        this.#basket = new Map();
    }

    get basket() {
        return new Map(this.#basket);
    }

    get size() {
        let size = 0;

        for (const [_, amount] of this.#basket) {
            size += amount;
        }

        return size;
    }

    addProduct(product, amount = 1) {
        if (amount <= 0) {
            throw new Error('invalid number of items');
        }
        if (this.#basket.has(product)) {
            this.#basket.set(product, this.#basket.get(product) + amount);
        } else {
            this.#basket.set(product, amount);
        }
    }

    removeProduct(product) {
        if (!this.#basket.has(product)) {
            throw new Error('Product not found in basket');
        }

        if (this.#basket.get(product) === 1) {
            this.#basket.delete(product);
        } else {
            this.#basket.set(product, this.#basket.get(product) - 1);
        }
    }

    get total() {
        let total = 0;

        for (const [product, amount] of this.#basket) {
            total += product.price * amount;
        }

        return total;
    }

    clear() {
        this.#basket.clear();
    }
}

class Product {
    #name;
    #price;

    constructor(name, price) {
        this.#name = name;
        this.#price = price;
    }

    get name() {
        return this.#name;
    }

    get price() {
        return this.#price;
    }
}

module.exports = {Basket, Product}