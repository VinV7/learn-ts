interface userInterface {
    name: string;
    age?: number; // to make it optional we use ? after the variable name 
}

const user: userInterface = {
    name: "John",
    age: "30" // Generates error warning because age type is defined as number but we are passing string
};

const realUser: userInterface = {
    name: "Jane",
    age: 25
};

const fakeUser: userInterface = {
    name: "Doe"
    // age is optional so it can be left out without generating error warning
};

console.log(fakeUser.age); // answer is undefined because age is optional and we have not defined it for fakeUser

// function inside of interface
interface mathFunc {
    x: number;
    y: number;
    add(a: number, b: number): void; // function type definition inside interface
}

const math: mathFunc = {
    x: 5,
    y: 10,
    add(a, b) {
        return a + b;
    },
};

console.log(math.add(math.x, math.y)); // answer is 15 because we are passing number type to the add function which is defined in the mathFunc interface