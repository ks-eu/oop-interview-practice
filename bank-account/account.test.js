const { test, beforeEach } = require('node:test');
const assert = require('node:assert');
const { BankAccount } = require('./account');

let account;

beforeEach(() => {
    account = new BankAccount('John')
    account.tryDeposit(100);
});

test('New Account has Balance Zero', () => {
    const newaccount = new BankAccount('John');

    assert.strictEqual(newaccount.getBalance(), 0);
});

test('Deposit $100', () => {
    assert.strictEqual(account.getBalance(), 100)
});

test('Deposit $50 after $100 deposit', () => {
    account.tryDeposit(50);
    
    assert.strictEqual(account.getBalance(), 150);
});

test('Deposit $0 throws error', () => {
    assert.throws(() => {
        account.tryDeposit(0);
    }, {
        message: 'Deposit amount must be positive'
    });
});

test('Deposit -$50 throws error', () => {
    assert.throws(() => {
        account.tryDeposit(-50);
    }, {
        message: 'Deposit amount must be positive'
    });
});

test('Depositing a non Number throws error', () => {
    assert.throws(() => {
        account.tryDeposit('Fish');
    }, {
        message: 'Deposit amount must be a number'
    })
})

test('Withdraw $30 from $100', () => {
    account.tryWithdraw(30);

    assert.strictEqual(account.getBalance(), 70);
});

test('Withdraw $100 from $100', () => {
    account.tryWithdraw(100);

    assert.strictEqual(account.getBalance(), 0);
});

test('Withdraw $150 from $100 throws error', () => {
    assert.throws(() => {
        account.tryWithdraw(150);
    }, {
        message: 'Not enough in account'
    });
});

test('Withdraw $0 throws error', () => {
    assert.throws(() => {
        account.tryWithdraw(0);
    }, {
        message: 'Withdrawal amount must be positive'
    });
});

test('Withdraw -$50 throws error', () => {
    assert.throws(() => {
        account.tryWithdraw(-50);
    }, {
        message: 'Withdrawal amount must be positive'
    });
});