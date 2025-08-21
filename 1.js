let drinks = [ 
    {name: "Lemonade", price: 50},
    {name: "Kiwi", price: 30},
    {name: "Banan", price: 80},
    {name: "Strawberry", price: 110},
    {name: "Melon", price: 25},
    {name: "Watermelon", price: 30},
    {name: "Apple", price: 15},
];

    function sortDrink(drinks){
        return drinks.sort((a,b) => a.price - b.price);        
    }

console.log(sortDrink(drinks));