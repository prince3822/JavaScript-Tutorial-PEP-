
const products = [
    { id: 1, name:'prod1', price: 100, description: "Item 1", category: "Laptop" },
    { id: 2, name: 'prod 2', price: 200, description: "Item 2", category: "desktop" },
    { id: 3, name: 'prod 3', price: 300, description: "Item 3", category: 'Laptop' },
    { id: 4, name: 'prod 4', price: 400, description: "Item 4", category: 'Mobile' }
];

let search = "Laptop";

const resultArray = products.map((product) => {
    const obj = {
        ...product
    };
    return obj;
});

console.log(resultArray);