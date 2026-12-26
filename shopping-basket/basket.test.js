const { test, beforeEach, describe } = require('node:test');
const assert = require('node:assert');
const { Basket, Product } = require('./basket');

describe('Initialise Basket', () => {
    let basket;

    beforeEach(() => {
        basket = new Basket();
    });

    test('Basket initalised with size 0', () => {
        assert.strictEqual(basket.basket.size, 0);
    });
});

describe('Initialise Product', () => {
    let product;

    beforeEach(() => {
        product = new Product('apple', 50);
    });

    test('Product initalised with correct name', () => {
        assert.strictEqual(product.name, 'apple');
    })

    test('Product intialised with correct price', () => {
        assert.strictEqual(product.price, 50);
    });
});

describe('Add Products to Basket', () => {
    let basket;
    let apple;

    beforeEach(() => {
        basket = new Basket();
        apple = new Product('apple', 50);
        basket.addProduct(apple);
    });

    test('Adding product to basket works', () => {
        assert.deepStrictEqual(basket.basket, new Map([[apple, 1]]));
    });

    test('Adding item again increments', () => {
        basket.addProduct(apple);

        assert.deepStrictEqual(basket.basket, new Map([[apple, 2]]));
    });
});

describe('Remove Products from Basket', () => {
    let basket;
    let apple;
    let pear;
    let orange;

    beforeEach(() => {
        basket = new Basket();
        apple = new Product('apple', 50);
        pear = new Product('pear', 70);
        orange = new Product('orange', 60);

        basket.addProduct(apple);
        basket.addProduct(apple);
        basket.addProduct(apple);
        basket.addProduct(pear);
    });

    test('Removing existing item works', () => {
        basket.removeProduct(apple);

        const answer = new Map ([
            [apple, 2],
            [pear, 1]
        ]);

        assert.deepStrictEqual(basket.basket, answer);
    });

    test('Removing twice decrements correctly', () => {
        basket.removeProduct(apple);
        basket.removeProduct(apple);

        const answer = new Map ([
            [apple, 1],
            [pear, 1]
        ]);

        assert.deepStrictEqual(basket.basket, answer);
    });


    test('Removing an item with only 1 of that item removes it from basket', () => {
        basket.removeProduct(pear);
        
        const answer = new Map ([
            [apple, 3]
        ]);
        
        assert.deepStrictEqual(basket.basket, answer);
    });

    test('Removing product not in basket throws error', () => {
        assert.throws(() => {
            basket.removeProduct(orange);
        }, {
            message : 'Product not found in basket'
        });
    });
});

describe('Total cost of basket', () => {
    let basket;
    let apple;
    let pear;
    let basket2;

    beforeEach(() => {
        basket = new Basket();
        apple = new Product('apple', 50);
        pear = new Product('pear', 70);
        basket2 = new Basket();

        basket.addProduct(apple);
        basket.addProduct(apple);
        basket.addProduct(apple);
        basket.addProduct(pear);
    });

    test('Assert that basket total cost is correct', () => {
        assert.strictEqual(basket.total, 220);
    });

    test('Assert that empty basket has total 0', () => {
        assert.strictEqual(basket2.total, 0);
    });
});

describe('Clear Basket', () => {
    let basket;
    let apple;
    let pear;

    beforeEach(() => {
        basket = new Basket();
        apple = new Product('apple', 50);
        pear = new Product('pear', 70);

        basket.addProduct(apple);
        basket.addProduct(apple);
        basket.addProduct(apple);
        basket.addProduct(pear);
    });

    test('Clearing basket leaves the basket empty', () => {
        basket.clear();
        const answer = new Map();

        assert.deepStrictEqual(basket.basket, answer);
    });
})

describe('Check basket size', () => {
    let basket;
    let apple;
    let pear;

    beforeEach(() => {
        basket = new Basket();
        apple = new Product('apple', 50);
        pear = new Product('pear', 70);
    });

    test('Basket with single products return correct size', () => {
        basket.addProduct(apple);
        basket.addProduct(pear);

        assert.strictEqual(basket.size, 2);
    });

    test('Basket with multiple of one product returns correct size', () => {
        basket.addProduct(apple);
        basket.addProduct(apple);

        assert.strictEqual(basket.size, 2);
    });

    test('Empty basket has size 0', () => {
        assert.strictEqual(basket.size, 0);
    });
})

describe('Adding multiple of a product', () => {
    let basket;
    let apple;

    beforeEach(() => {
        basket = new Basket();
        apple = new Product('apple', 50);
    });

    test('Adding multiple of a product works', () => {
        const answer = new Map([
            [apple, 2]
        ]);
        basket.addProduct(apple, 2);

        assert.deepStrictEqual(basket.basket, answer);
    });

    test('Adding zero of an item throws an error', () => {
        assert.throws(() => {
            basket.addProduct(apple, 0);
        }, {
            message : 'invalid number of items'
        });
    });

    test('Adding a negative amount of an item throws an error', () => {
        assert.throws(() => {
            basket.addProduct(apple, -1);
        }, {
            message : 'invalid number of items'
        });
    });
});