const handleAddProducts = () =>{
    const productEl = document.getElementById('product');
    const quantityEl = document.getElementById('quantity');

    const product = productEl.value;
    const quantity = parseInt(quantityEl.value);

    console.log("Add Product: ", product, quantity);

    productEl.value = '';
    quantityEl.value = '';

    displayProduct(product, quantity);
    addProductToCart(product, quantity);

}

const getCart = () => {
    let cart = {};

    const cartJSON = localStorage.getItem('cart');
    if(cartJSON){
        cart = JSON.parse(cartJSON);
    }

    return cart;
}

const addProductToCart = (product, quantity)=>{
    const cart = getCart();
    if(cart[product]){
        cart[product] = cart[product] + quantity;
    }else{
        cart[product] = quantity;
    }
    const cartJSON = JSON.stringify(cart);
    localStorage.setItem('cart', cartJSON);
}

const displayProduct = (product, quantity) => {
    const li = document.createElement('li');
    li.innerText = `${product} : ${quantity}`;

    //get the ul
    const ul = document.getElementById('products-container');
    ul.appendChild(li);
} 

const displayStoredProduct = () =>{
    const cart = getCart();
    for(const product in cart){
        const quantity = cart[product];
        console.log(product, quantity);
        displayProduct(product, quantity);
    }
}
displayStoredProduct();

/**
 * To save Object/array in the local storage
 * 1. convert the object in to JSON string by using JSON.stringify
 * 2.localStorage.setItem()
*/

/**
 * To get object/array from the local storage
 * 1. get the item from the local storage and it will be in JSON string
 * 2. convert the JSON string to js object by using JSON.parse
*/