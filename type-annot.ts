// to start a typescript project, you need to have tsconfig.json which will be created upon running
// "tsc --init"

let id: number = 5;
let company: string = "Kingdom";
let isPublished: boolean = true;

let ids: number[] = [1, 2, 3, 4, 5];

// Example error, uncomment to see the error warning which is a speciality in typescript to see the error beforehand
// let idn: number[] = ['a', 'b', 'c', 'd', 'e']; 

let x: any = "Hello";
let xArr: any[] = [1, true, "Hello"];

const concat = (a, b) => { // Generates error warning cuz a and b type is not defined 
    return a + b; 
};

console.log(concat(5, 10)); // answer is 15 because the a and b type is not defined, but if its defined as string the it will be "510"
console.log(concat("Hello ", "World")); 

const concat2 = (a: string, b: string) => { 
    return a + b; 
};
console.log(concat2(5, 10)); // Generates error warning because a and b type is defined as string but we are passing number