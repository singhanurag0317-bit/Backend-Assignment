const orders = [
    { id: 1, status: 'pending' },
    { id: 2, status: 'completed' },
    { id: 3, status: 'pending' }
];

const orderId = 3;

const updatedOrders = orders.map(order =>
    order.id === orderId
        ? { ...order, deleted: true }
        : order
);

console.log(updatedOrders);