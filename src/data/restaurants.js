export const restaurants = [
    {
        id: 1,
        name: "Burger King",
        cuisine: "Burgers, American",
        rating: 4.5,
        deliveryTime: "25-30 min",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&auto=format&fit=crop",
        offer: "50% OFF up to ₹100",
        menu: [
            { id: 101, name: "Whopper", price: 299, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", category: "Burgers" },
            { id: 102, name: "Cheeseburger", price: 199, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500", category: "Burgers" },
            { id: 103, name: "Veggie Whopper", price: 249, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500", category: "Burgers" },
            { id: 104, name: "Chicken Fries", price: 159, image: "https://images.unsplash.com/photo-1562967962-e2e1408d3620?w=500", category: "Sides" },
            { id: 105, name: "French Fries", price: 129, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500", category: "Sides" },
        ]
    },
    {
        id: 2,
        name: "Pizza Hut",
        cuisine: "Pizza, Italian",
        rating: 4.2,
        deliveryTime: "30-40 min",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&auto=format&fit=crop",
        offer: "Buy 1 Get 1 FREE",
        menu: [
            { id: 201, name: "Margherita Pizza", price: 399, image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?w=500", category: "Pizza" },
            { id: 202, name: "Pepperoni Pizza", price: 499, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500", category: "Pizza" },
            { id: 203, name: "Veggie Supreme", price: 449, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500", category: "Pizza" },
            { id: 204, name: "Garlic Breadsticks", price: 149, image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500", category: "Sides" },
            { id: 205, name: "Stuffed Crust Add-on", price: 99, image: "https://images.unsplash.com/photo-1593504049359-7b7d92c7102d?w=500", category: "Add-ons" },
        ]
    },
    {
        id: 3,
        name: "Sushi House",
        cuisine: "Japanese, Sushi",
        rating: 4.8,
        deliveryTime: "40-50 min",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop",
        offer: "Flat ₹150 OFF",
        menu: [
            { id: 301, name: "Salmon Roll", price: 599, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500", category: "Sushi" },
            { id: 302, name: "Tuna Nigiri", price: 449, image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500", category: "Sushi" },
            { id: 303, name: "Dragon Roll", price: 699, image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=500", category: "Sushi" },
            { id: 304, name: "Miso Soup", price: 199, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500", category: "Soup" },
            { id: 305, name: "Edamame", price: 249, image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=500", category: "Appetizer" },
        ]
    },
    {
        id: 4,
        name: "Taco Bell",
        cuisine: "Mexican, Fast Food",
        rating: 4.0,
        deliveryTime: "20-25 min",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop",
        offer: "60% OFF on Tacos",
        menu: [
            { id: 401, name: "Crunchy Taco", price: 99, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500", category: "Tacos" },
            { id: 402, name: "Soft Taco", price: 109, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500", category: "Tacos" },
            { id: 403, name: "Chicken Burrito", price: 249, image: "https://images.unsplash.com/photo-1584031036380-3fb6f2d51880?w=500", category: "Burritos" },
            { id: 404, name: "Nachos BellGrande", price: 349, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500", category: "Sides" },
            { id: 405, name: "Churros", price: 129, image: "https://images.unsplash.com/photo-1534080591673-b909df0a5144?w=500", category: "Dessert" },
        ]
    },
    {
        id: 5,
        name: "Pasta & Co",
        cuisine: "Italian, Pasta",
        rating: 4.4,
        deliveryTime: "35-45 min",
        image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=800&auto=format&fit=crop",
        offer: "FREE Tiramisu on ₹500+",
        menu: [
            { id: 501, name: "Penne Pasta", price: 349, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500", category: "Pasta" },
            { id: 502, name: "Alfredo Pasta", price: 399, image: "https://images.unsplash.com/photo-1645112481338-3314997003f3?w=500", category: "Pasta" },
            { id: 503, name: "Lasagna", price: 499, image: "https://images.unsplash.com/photo-1619895092538-128341789043?w=500", category: "Pasta" },
            { id: 504, name: "Tiramisu", price: 299, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500", category: "Dessert" },
            { id: 505, name: "Bruschetta", price: 199, image: "https://images.unsplash.com/photo-1572691394712-42171241f391?w=500", category: "Appetizer" },
        ]
    },
    {
        id: 6,
        name: "The Bowl Story",
        cuisine: "Healthy, Salads",
        rating: 4.6,
        deliveryTime: "20-30 min",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop",
        offer: "Flat 20% OFF",
        menu: [
            { id: 601, name: "Greek Salad", price: 299, image: "https://images.unsplash.com/photo-1540420753420-319e8b1593bd?w=500", category: "Salads" },
            { id: 602, name: "Quinoa Bowl", price: 349, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=500", category: "Bowls" },
            { id: 603, name: "Chicken Avocado Bowl", price: 399, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500", category: "Bowls" },
            { id: 604, name: "Fruit Parfait", price: 199, image: "https://images.unsplash.com/photo-1505253149613-112d21d9f6a9?w=500", category: "Dessert" },
            { id: 605, name: "Smoothie", price: 149, image: "https://images.unsplash.com/photo-1502741126161-b048400d085d?w=500", category: "Beverage" },
        ]
    }
];

export const offers = [
    { id: 1, code: "FOOD50", description: "50% OFF up to ₹100", type: "percent", value: 50, max: 100 },
    { id: 2, code: "WELCOME200", description: "Flat ₹200 OFF on orders above ₹1000", type: "flat", value: 200, min: 1000 },
    { id: 3, code: "FREESHIP", description: "Free Delivery on all orders", type: "shipping", value: 0 },
    { id: 4, code: "HUGRY10", description: "Extra 10% OFF on everything", type: "percent", value: 10, max: 500 }
];
