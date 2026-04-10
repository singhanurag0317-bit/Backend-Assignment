const users = [
    { id: 1, name: 'Aman' },
    { id: 2, name: 'Riya' },
    { id: 3, name: 'Rahul' }
];

const orders = [
    { userId: 1, total: 500 },
    { userId: 1, total: 200 },
    { userId: 2, total: 300 }
];

// Step 1: build stats map
const ordersByUser = orders.reduce((acc, { userId, total }) => {
    if (!acc[userId]) {
        acc[userId] = { totalOrders: 0, totalSpent: 0 };
    }

    acc[userId].totalOrders += 1;
    acc[userId].totalSpent += total;

    return acc;
}, {});

// Step 2: map users to final response
const result = users.map(user => {
    const stats = ordersByUser[user.id] || { totalOrders: 0, totalSpent: 0 };

    return {
        userId: user.id,
        name: user.name,
        totalOrders: stats.totalOrders,
        totalSpent: stats.totalSpent
    };
});

console.log(result);