const orders = [
    { id: 1, status: 'completed' },
    { id: 2, status: 'pending' },
    { id: 3, status: 'completed' },
    { id: 4, status: 'completed' }
];

const result = orders.reduce((acc, order) => {
    const { status } = order;

    acc[status] = (acc[status] || 0) + 1;

    return acc;
}, {});

console.log(result);