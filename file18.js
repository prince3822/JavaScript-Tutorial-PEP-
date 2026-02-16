
//const products = ['product1', 'product2', 'product3']
const products=[{
    id: 1, name:'prod1', price: 100, description: "Item 1"},
    {id: 2, name: 'prod 2', price: 200, description: "Item 2"},
    {id: 3, name: 'prod 3', price: 300, description: "Item 3"},
    {id: 4, name: 'prod 4', price: 400, description: "Item 4"}
];

let cart=[]

products.forEach((product) => {
    product.quantity = 1
    product.total = product.price * product.quantity
    //cart.push(product)
    cart = [...cart,product]
});
console.log(cart)
// products.forEach((product) =>{
//     console.log(product.id),
//     console.log(product.name),
//     console.log(product.price),
//     console.log(product.description)})
