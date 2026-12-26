const { test, beforeEach, describe } = require('node:test');
const assert = require('node:assert');
const { CarPark } = require('./parking');

describe('Initalising car park class', () => {
    let carpark;
    let notpark;

    beforeEach(() => {
        carpark = new CarPark(10);
    });

    test('Car park is empty', () => {
        assert.strictEqual(carpark.vehicles.size, 0);
    });

    test('Car park has requested size', () => {
        assert.strictEqual(carpark.capacity, 10)
    });

    test('Car park constructor throws error if value is not a number', () => {
        assert.throws(() => {
            notpark = new CarPark('ha');
        }, {
            name : 'TypeError',
            message : 'Capacity must be a number'
        });

        assert.throws(() => {
            notpark = new CarPark('10');
        }, {
            name : 'TypeError',
            message : 'Capacity must be a number'
        });
    });

    test('Car park constructor throws error if value is not an integer', () => {
        assert.throws(() => {
            notpark = new CarPark(2.5);
        }, {
            name : 'RangeError',
            message :  'Capacity must be an integer'
        });

        assert.throws(() => {
            notpark = new CarPark(NaN);
        }, {
            name : 'RangeError',
            message :  'Capacity must be an integer'
        });

        assert.throws(() => {
            notpark = new CarPark(Infinity);
        }, {
            name : 'RangeError',
            message :  'Capacity must be an integer'
        });

        assert.throws(() => {
            notpark = new CarPark(-Infinity);
        }, {
            name : 'RangeError',
            message :  'Capacity must be an integer'
        });
    });

    test('Car park conbstructor throws error if value is a non-positive integer', () => {
        assert.throws(() => {
            notpark = new CarPark(0);
        }, {
            name : 'RangeError',
            message :  'Capacity must be a positive integer'
        });

        assert.throws(() => {
            notpark = new CarPark(-1);
        }, {
            name : 'RangeError',
            message :  'Capacity must be a positive integer'
        });
    });
});

describe('Parking vehicles', () => {
    let carpark;

    beforeEach(() => {
        carpark = new CarPark(2);
    });

    test('Can park a valid car', () => {
        carpark.park('A');

        assert.strictEqual(carpark.vehicles.has('A'), true);
    });

    test('Parking a valid car returns true', () => {
        assert.strictEqual(carpark.park('A'), true);
    });

    test('Non-string input throws type error', () => {
        assert.throws(() => {
            carpark.park(271);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.park(null);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.park(undefined);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.park(true);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.park({});
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.park([]);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
    });

    test('Empty strings (including whitespace) throws a range error', () => {
        assert.throws(() => {
            carpark.park('');
        }, {
            name: 'RangeError',
            message : 'Registration number must not be empty'
        });
        assert.throws(() => {
            carpark.park('   ');
        }, {
            name: 'RangeError',
            message : 'Registration number must not be empty'
        });
    });

    test('Parking the same reg number twice leaves vehicles unchanged', () => {
        carpark.park('A');
        carpark.park('A');

        const answer = new Set(['A']);

        assert.deepStrictEqual(carpark.vehicles, answer);
    }); 

    test('Parking the same reg number twice returns false', () => {
        carpark.park('A');
        
        assert.strictEqual(carpark.park('A'), false);
    });

    test('Parking when carpark is full leaves vehicles unchanged', () => {
        carpark.park('A');
        carpark.park('B');
        carpark.park('C');

        const answer = new Set(['A', 'B']);

        assert.deepStrictEqual(carpark.vehicles, answer);
    });

    test('Parking when full returns false', () => {
        carpark.park('A');
        carpark.park('B');

        assert.strictEqual(carpark.park('C'), false);
    });
});

describe('Cars leaving', () => {
    let carpark;

    beforeEach(() => {
        carpark = new CarPark(5);
        carpark.park('A');
        carpark.park('B');
    });

    test('Leaving valid car removes car from vehicles', () => {
        const answer = new Set(['B']);

        carpark.leave('A');
        assert.deepStrictEqual(carpark.vehicles, answer);
    });

    test('Leaving valid car returns true', () => {
        assert.strictEqual(carpark.leave('A'), true);
    });

    test('Leaving in an invalid car leaves vehicles unchanged', () => {
        const answer = new Set(['A', 'B']);

        carpark.leave('C');
        assert.deepStrictEqual(carpark.vehicles, answer);
    });

    test('Leaving in invalid car returns false', () => {
        assert.strictEqual(carpark.leave('C'), false);
    });

    test('Non-string input throws type error', () => {
        assert.throws(() => {
            carpark.leave(271);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.leave(null);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.leave(undefined);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.leave(true);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.leave({});
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
        assert.throws(() => {
            carpark.leave([]);
        }, {
            name: 'TypeError',
            message : 'Registration number must be a string'
        });
    });

    test('Empty strings (including whitespace) throws a range error', () => {
        assert.throws(() => {
            carpark.leave('');
        }, {
            name: 'RangeError',
            message : 'Registration number must not be empty'
        });
        assert.throws(() => {
            carpark.leave('   ');
        }, {
            name: 'RangeError',
            message : 'Registration number must not be empty'
        });
    });
});

describe('Available spaces', () => {
    test('Empty car park, available equals capacity', () => {
        let carpark = new CarPark(1);

        assert.strictEqual(carpark.available, carpark.capacity);
    });
    
    test('Partially occupied car park', () => {
        let carpark = new CarPark(2);
        carpark.park('A');

        assert.strictEqual(carpark.available, 1);
    });

    test('Full car park, available returns zero', () => {
        let carpark = new CarPark(1);
        carpark.park('A');

        assert.strictEqual(carpark.available, 0);
    });

    test('Available spaces increase when a car leaves', () => {
        let carpark = new CarPark(2);
        carpark.park('A');
        carpark.park('B');
        carpark.leave('A');

        assert.strictEqual(carpark.available, 1);
    });
});