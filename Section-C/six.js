const orders = [
    { userId: 1, total: 500 },
    { userId: 1, total: 200 },
    { userId: 2, total: 300 },
    { userId: 3, total: 700 }
];

// Step 1: accumulate sum & count
const stats = orders.reduce((acc, order) => {
    const { userId, total } = order;

    if (!acc[userId]) {
        acc[userId] = { sum: 0, count: 0 };
    }

    acc[userId].sum += total;
    acc[userId].count += 1;

    return acc;
}, {});

// Step 2: compute averages
const averages = Object.keys(stats).reduce((acc, userId) => {
    acc[userId] = stats[userId].sum / stats[userId].count;
    return acc;
}, {});

console.log(averages);