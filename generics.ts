class storageContainer<T> {
    private contents: T[]; // Private means can only be accessed within the class and cannot be called upon outside of the class

    constructor() {
        this.contents = [];
    };

    addItem(item: T): void {
        this.contents.push(item);
    }
    getItem(idx: number): T | undefined { 
        return this.contents[idx];
    }
}

// <T> is a generic type parameter that can be used for any type, basically a placeholder of what's the type going to be

const usernames = new storageContainer<string>();
usernames.addItem("John");
usernames.addItem("Jane");
console.log(usernames.getItem(0)); // answer is John because we are getting the item at index 0 which is John

const numbers = new storageContainer<number>();
numbers.addItem(1);
numbers.addItem(2);
console.log(numbers.getItem(1)); // answer is 2 because we are getting the item at index 1 which is 2

// See how we are using the same class for 2 different storage ? this is possible because of the
// generic type parameter <T> 