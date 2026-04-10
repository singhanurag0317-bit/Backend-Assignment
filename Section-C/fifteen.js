const orders = [
    { userId: 1, total: 500 },
    { userId: 1, total: 200 },
    { userId: 2, total: 300 },
    { userId: 3, total: 700 }
];

// Step 1: total spent per user
const totalByUser = orders.reduce((acc, { userId, total }) => {
    acc[userId] = (acc[userId] || 0) + total;
    return acc;
}, {});

// Step 2: overall total revenue
const totalRevenue = Object.values(totalByUser)
    .reduce((sum, val) => sum + val, 0);

// Step 3: compute percentage
const result = Object.keys(totalByUser).reduce((acc, userId) => {
    const percent = (totalByUser[userId] / totalRevenue) * 100;
    acc[userId] = Number(percent.toFixed(2));
    return acc;
}, {});

console.log(result);