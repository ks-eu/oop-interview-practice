const { test, beforeEach, describe } = require('node:test');
const assert = require('node:assert');
const { Book, Library, Member } = require('./library');

describe('Initialising Book', () => {
    let book;

    beforeEach(() => {
        book = new Book('Matilda', 'Roald Dahl');
    });

    test('Has correct title', () => {
        assert.strictEqual(book.title, 'Matilda');
    });

    test('Has correct author', () => {
        assert.strictEqual(book.author, 'Roald Dahl')
    });

    test('Has availability set to true', () => {
        assert.strictEqual(book.available, true)
    });
});

describe('Borrowing Book', () => {
    let book;

    beforeEach(() => {
        book = new Book('Matilda', 'Roald Dahl');
    });

    test('Borrowing available book makes unavailable', () => {
        book.tryBorrow();
        assert.strictEqual(book.available, false);
    });

    test('Borrowing an unavailable book throws error', () => {
        book.tryBorrow();
        assert.throws(() => {
            book.tryBorrow();
        }, {
            message: 'book is unavailable'
        });
    })

    test('Attempting to borrow unavailable book leaves it unavailable', () => {
        book.tryBorrow();
        assert.throws(() => {
            book.tryBorrow()
        });

        assert.strictEqual(book.available, false);
    });
})

describe('Returning Book', () => {
    let book;

    beforeEach(() => {
        book = new Book('Matilda', 'Roald Dahl');
    });

    test('Returning an unavailable book makes available', () => {
        book.tryBorrow();
        book.tryReturn();

        assert.strictEqual(book.available, true);
    });

    test('Returning an available book throws an error', () => {
        assert.throws(() => {
            book.tryReturn();
        }, {
            message: 'book already available'
        });
    });

    test('Attempting to return available book leaves it available', () => {
        assert.throws(() => {
            book.tryReturn()
        });

        assert.strictEqual(book.available, true);
    });
});

describe('Initialising Member', () => {
    let member;

    beforeEach(() => {
        member = new Member('John', 1);
    });

    test('Member has correct name', () => {
        assert.strictEqual(member.name, 'John');
    });

    test('Member has correct id', () => {
        assert.strictEqual(member.id, 1);
    });
});

describe('Initalising Library', () => {
    let library;

    beforeEach(() => {
        library = new Library();
    });

    test('Has empty collection of books', () => {
        assert.strictEqual(library.collection.size, 0);
    });

    test('Has empty collection of members', () => {
        assert.strictEqual(library.members.size, 0);
    });

    test('nextMemberId is 1', () => {
        assert.strictEqual(library.nextMemberId, 1);
    });
})

describe('Adding Books', () => {
    let library;
    let book;

    beforeEach(() => {
        library = new Library();
        book = new Book('Matilda', 'Roald Dahl');
    });

    test('Can add book object', () => {
        library.tryAdd(book);
        assert.strictEqual(library.collection.has(book), true);
    });

    test('Adding existing book throws error', () => {
        library.tryAdd(book);
        assert.throws(() => {
            library.tryAdd(book);
        }, {
            message: 'Book already in library'
        });
    });
});

describe('Checking if Library has book', () => {
    let library;
    let matilda;
    let dune;

    beforeEach(() => {
        library = new Library();
        matilda = new Book('Matilda', 'Roald Dahl');
        dune = new Book('Dune', 'Frank Herbert');
        library.tryAdd(matilda);
    });

    test('Return true if book in library', () => {
        assert.strictEqual(library.has(matilda), true);
    });

    test('Returns true if book not in library', () => {
        assert.strictEqual(library.has(dune), false);
    });
});

describe('Removing books from Library', () => {
    let library;
    let matilda;
    let dune;

    beforeEach(() => {
        library = new Library();
        matilda = new Book('Matilda', 'Roald Dahl');
        dune = new Book('Dune', 'Frank Herbert');
        library.tryAdd(matilda);
    });

    test('Existing book can be removed from library', () => {
        library.tryRemove(matilda);
        assert.strictEqual(library.has(matilda), false);
    });

    test('Removing book that is not in library throws error', () => {
        assert.throws(() => {
            library.tryRemove(dune);
        }, {
            message: 'Book not in library'
        });
    });

    test('Removing a book twice throws error', () => {
        library.tryRemove(matilda);
        assert.throws(() => {
            library.tryRemove(matilda);
        }, {
            message: 'Book not in library'
        });
    });

    test('Removing book twice is idempotent', () => {
        library.tryRemove(matilda);
        assert.throws(() => {
            library.tryRemove(matilda);
        });

        assert.strictEqual(library.has(matilda), false);
    })
});

describe('Search by Title', () => {
    let library;
    let dune;
    let book1;
    let book2;
    let matilda;

    beforeEach(() => {
        library = new Library();

        dune = new Book('Dune', 'Frank Herbert');
        matilda = new Book('Matilda', 'Roald Dahl');
        book1 = new Book('Book', 'Author1');
        book2 = new Book('Book', 'Author2');

        library.tryAdd(matilda);
        library.tryAdd(book1);
        library.tryAdd(book2);
    });

    test('Search for a book - unique title', () => {
        const answer = [matilda];

        assert.deepStrictEqual(library.titleSearch('Matilda'), answer);
    });

    test('Search for a book - non-unique titles', () => {
        const answer = [book1, book2];

        assert.deepStrictEqual(library.titleSearch('Book'), answer);
    });

    test('Search for a book not in library', () => {
        const answer = [];

        assert.deepStrictEqual(library.titleSearch('Dune'), answer);
    });
});

describe('Adding Members', () => {
    let library;

    beforeEach(() => {
        library = new Library();
    });

    test('Adding new member works', () => {
        library.addMember('John');

        assert.strictEqual(Array.from(library.members).some(member => 
            member.name === 'John' &&
            member.id === 1
        ), true);
    });

    test('Adding new member increments nextMemberId', () => {
        library.addMember('John');

        assert.strictEqual(library.nextMemberId, 2);
    });

    test('Adding second member sets correct id', () => {
        library.addMember('John');
        library.addMember('Jane');

        assert.strictEqual(Array.from(library.members).some(member =>
            member.name === 'Jane' &&
            member.id === 2
        ), true);
    });

    test('Adding a duplicate name works', () => {
        library.addMember('John');
        library.addMember('John');

        assert.strictEqual(Array.from(library.members).some(member => 
            member.name === 'John' &&
            member.id === 1
        ), true);
        assert.strictEqual(Array.from(library.members).some(member => 
            member.name === 'John' &&
            member.id === 2
        ), true);
    });
});