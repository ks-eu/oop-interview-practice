class CarPark {
    #vehicles;
    #capacity;

    constructor(capacity) {
        if (typeof capacity !== 'number') {
            throw new TypeError('Capacity must be a number');
        }
        if (!Number.isInteger(capacity)) {
            throw new RangeError('Capacity must be an integer');
        }
        if (capacity <= 0) {
            throw new RangeError('Capacity must be a positive integer');
        }

        this.#vehicles = new Set();
        this.#capacity = capacity;
    }

    get vehicles() {
        return new Set(this.#vehicles);
    }

    get capacity() {
        return this.#capacity;
    }

    get available() {
        return this.#capacity - this.#vehicles.size;
    }

    park(registration) {
        registrationCheck(registration);

        if (this.#vehicles.size >= this.#capacity ||
            this.#vehicles.has(registration)
        ) {
            return false;
        }

        this.#vehicles.add(registration);
        return true;
    }

    leave(registration) {
        registrationCheck(registration);

        if (!this.#vehicles.has(registration)) {
            return false;
        }
        
        this.#vehicles.delete(registration);
        return true
    }
}

function registrationCheck(registration) {
    if (typeof registration !== 'string') {
        throw new TypeError('Registration number must be a string');
    }
    if (registration.trim().length === 0) {
        throw new RangeError('Registration number must not be empty');
    }    
}


module.exports = { CarPark };