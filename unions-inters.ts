// Union of types 
type idFieldType = string | number; // id can be either string or number

const printID = (id: idFieldType) => {
    console.log(`ID: ${id}`);
};

printID(123);
printID("abc123"); // See ? no errors for both print types 

// Intersection of types 

interface businessPartner {
    name: string;
    credit: number;
};

interface userIdentity {
    id: number;
    email: string; 
};

type employee = businessPartner & userIdentity; // employee is an intersection of businessPartner and userIdentity
// because it intersects both between businessPartner and userIdentity, it has to have all the properties of both interfaces

const signContract = (employee: employee) => {
    console.log(`Employee Name: ${employee.name}, With ID: ${employee.id} has signed the contract`);
}

// it uses all the variables in two different interfaces only using 1 type which is employee

signContract({
    name: "John Doe",
    credit: 5000,
    id: 123,
    email: "johndoe@vacation.com"
});