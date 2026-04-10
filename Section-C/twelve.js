const orders = [
    { id: 1, status: 'pending' },
    { id: 2, status: 'pending' },
    { id: 3, status: 'completed' }
];

const orderId = 2;
const newStatus = 'completed';

const updatedOrders = orders.map(order =>
    order.id === orderId
        ? { ...order, status: newStatus }
        : order
);

console.log(updatedOrders);