const orders = [
    { id: 1, userId: 1, total: 500, status: 'completed' },
    { id: 2, userId: 2, total: 300, status: 'pending' }
];

const result = orders.map(order => ({
    id: order.id,
    total: order.total
}));

console.log(result);