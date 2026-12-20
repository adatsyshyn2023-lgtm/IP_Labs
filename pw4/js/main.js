function StoreItem(name) {
    this.name = name;
}

StoreItem.prototype.getName = function() {
    return this.name;
};

function Product(name, price, category) {
    StoreItem.call(this, name);
    this.price = price;
    this.category = category;
}

Product.prototype = Object.create(StoreItem.prototype);
Product.prototype.constructor = Product;

function Order() {
    StoreItem.call(this, "Замовлення");
    this.products = [];
    this.total = 0;
}

Order.prototype = Object.create(StoreItem.prototype);
Order.prototype.constructor = Order;
Order.prototype.addProduct = function(product) {
    this.products.push(product);
    this.total += product.price;
};

function Customer(name) {
    StoreItem.call(this, name);
    this.orders = [];
}

Customer.prototype = Object.create(StoreItem.prototype);
Customer.prototype.constructor = Customer;
Customer.prototype.addOrder = function(order) {
    this.orders.push(order);
};
Customer.prototype.viewOrders = function() {
    return this.orders.map(order => order.products.map(product => product.name).join(", ") + ": " + order.total);
};

const phone = new Product("Телефон", 12000, "Електроніка");
const headphones = new Product("Навушники", 1500, "Аксесуари");
const order = new Order();
order.addProduct(phone);
order.addProduct(headphones);

const customer = new Customer("Олена");
customer.addOrder(order);

console.log(customer.getName());
console.log(order.getName());
console.log(customer.viewOrders());
