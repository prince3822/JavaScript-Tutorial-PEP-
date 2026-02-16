const products = [
    { id: 1, name:'prod1', price: 100, description: "Item 1", category: "Laptop" },
    { id: 2, name: 'prod 2', price: 200, description: "Item 2", category: "desktop" },
    { id: 3, name: 'prod 3', price: 300, description: "Item 3", category: 'Laptop' },
    { id: 4, name: 'prod 4', price: 400, description: "Item 4", category: 'Mobile' },
    { id: 5, name: 'prod 5', price: 650, description: "Item 5", category: 'PC' }
];

const cart = [];

// function addToCart(id) {   
//     const product = products.find(product => product.id === id); 

//     if (product) {
//         cart.push({ ...product });
//         console.log(`Added to cart: ${product.name}`);
//     } else {
//         console.log(`Product with id ${id} not found`);
//     }
// }

// function increment(id){
//     const item = cart.find(product => product.id === id);

//     if(item){
//         if(item.qty){
//             item.qty += 1;
//         } else {
//             item.qty = 2; 
//         }
//     } else {
//         console.log(`Product with id ${id} not in cart`);
//     }
// }



// function decrement(id){
//     const item = cart.find(product => product.id === id);

//     if(item){
//         if(item.qty){
//             item.qty -= 1;
//         } else {
//             item.qty = 2; 
//         }
//     } else {
//         console.log(`Product with id ${id} not in cart`);
//     }
// }

function placeOrder(){
    if(cart.length === 0){
        console.log("Cart is empty. Cannot place order.");
        return;
    }

    let totalItems = 0;
    let totalAmount = 0;

    const orderItems = cart.map(item => {
        const qty = item.qty ? item.qty : 1;   
        totalItems += qty;
        totalAmount += item.price * qty;

        return {
            id: item.id,
            name: item.name,
            price: item.price,
            qty: qty,
            total: item.price * qty
        };
    });

    const order = {
        orderId: "ORD-" + Date.now(),
        items: orderItems,
        totalItems: totalItems,
        totalAmount: totalAmount,
        orderDate: new Date().toLocaleString()
    };

    console.log(" Order Placed Successfully");
    console.log(order);

    // clear cart after order
    cart.length = 0;

    return order;
}
// function calculateTotal(){
//     int total=cart.reduce{()}
// }

addToCart(1);
addToCart(3);
addToCart(5);

console.log(cart);
increment(1)
increment(5)
console.log(cart);
decrement(1)
decrement(5)
console.log(cart);
placeOrder()