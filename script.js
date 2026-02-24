const orders = [
  {
    id: 1, 
    customer: "Jhon", 
    items: [
        {name: "Ноутбук",  
        price: 50000, 
        quantity: 1 },
        { name: "Мышь", price: 1500,  quantity: 2 }
    ],
}, 
{
    id: 2, customer: "Alan", items: [
        { name: "Телефон", price: 30000, quantity: 1 },
        { name: "Чехол", price: 1000, quantity: 3 }
    ]
}, 
{
    id: 3, customer: "Jane", items: [
        { name: "Клавиатура", price: 2500, quantity: 1 },
        { name: "Монитор", price: 12000, quantity: 1 }
    ],
},
]

var shopSum = 0
var customerSum = 0
maxName = ""
maxSum = 0

for (var i = 0; i < orders.length; i++) {
    var order = orders[i]

    var itemsList = order.items

    console.log(itemsList);

    for (var g = 0; g < itemsList.length; g++) {
        var item = itemsList[g]
        console.log(item);
        
        customerSum = customerSum + item.price * item.quantity
    }
    console.log(customerSum)

    if (customerSum > maxSum) {
        maxSum = customerSum
        maxName = order.customer
    }
    shopSum = shopSum + customerSum
}
console.log("Result", shopSum);
console.log("Customer with max sum", maxName, maxSum);




