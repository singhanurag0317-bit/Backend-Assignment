const orders = [
    { userId: 1, amount: 200 },
    { userId: 2, amount: 300 },
    { userId: 1, amount: 500 },
    { userId: 3, amount: 700 }
];

const result = orders.reduce((acc, order) => {
    const { userId, amount } = order;

    acc[userId] = (acc[userId] || 0) + amount;

    return acc;
}, {});

console.log(result);