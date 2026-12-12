class BankAccount {
    #balance;

    constructor(name) {
        this.name = name;
        this.#balance = 0;
    }

    getBalance() {
        return this.#balance;
    }

    tryDeposit(amount) {
        if (amount <= 0) {
            throw new Error('Deposit amount must be positive');
        }

        this.#balance += amount;
    }

    tryWithdraw(amount) {
        if (amount <= 0) {
            throw new Error('Withdrawal amount must be positive');
        }

        if (this.#balance < amount) {
            throw new Error('Not enough in account');
        }

        this.#balance -= amount;
    }
}

module.exports = {BankAccount}