const orders = [
    { id: 1, userId: 1 },
    { id: 2, userId: 2 },
    { id: 3, userId: 1 },
    { id: 4, userId: 3 }
];

const grouped = orders.reduce((acc, order) => {
    const { userId } = order;

    if (!acc[userId]) {
        acc[userId] = [];
    }

    acc[userId].push(order);

    return acc;
}, {});

console.log(grouped);