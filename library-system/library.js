class Book {
    #title;
    #author;
    #available;

    constructor(title, author) {
        this.#title = title;
        this.#author = author;
        this.#available = true;
    }

    get title() {
        return this.#title;
    }

    get author() {
        return this.#author;
    }

    get available() {
        return this.#available;
    }

    tryBorrow() {
        if (!this.available) {
            throw new Error('book is unavailable');
        }
        this.#available = false;
    }

    tryReturn() {
        if (this.available) {
            throw new Error('book already available');
        }
        this.#available = true;
    }
}

class Member {
    #name;
    #id;

    constructor(name, id){
        this.#name = name;
        this.#id = id;
    }

    get name() {
        return this.#name;
    }

    get id() {
        return this.#id;
    }
}

class Library {
    #collection;
    #members;
    #nextMemberId;

    constructor() {
        this.#collection = new Set();
        this.#members = new Set();
        this.#nextMemberId = 0;
    }

    get collection() {
        return this.#collection;
    }
    
    get members() {
        return this.#members;
    }

    get nextMemberId() {
        return this.#nextMemberId;
    }

    has(book) {
        return this.collection.has(book);
    }

    tryAdd(book) {
        if (this.has(book)) {
            throw new Error('Book already in library');
        }
        this.#collection.add(book);
    }

    tryRemove(book) {
        if (!this.has(book)) {
            throw new Error('Book not in library');
        }
        this.#collection.delete(book);
    }

    titleSearch(title) {
        const list = [];
        for (const book of this.collection) {
            if (book.title === title) {
                list.push(book);
            }
        }
        return list;
    }

    addMember(name) {
        const member = new Member(name, this.nextMemberId);
        this.#members.add(member);
        this.#nextMemberId += 1;
    }
}

module.exports = {Book, Library, Member}