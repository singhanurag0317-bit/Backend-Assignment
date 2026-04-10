const orders = [
    { id: 1, userId: 1, amount: 200 },
    { id: 2, userId: 2, amount: 300 },
    { id: 3, userId: 4, amount: 500 } // user not present
];

const users = [
    { id: 1, name: 'Aman' },
    { id: 2, name: 'Rahul' }
];

// Step 1: create lookup map
const userById = users.reduce((acc, user) => {
    acc[user.id] = user.name;
    return acc;
}, {});

// Step 2: map orders and attach userName
const result = orders.map(order => ({
    ...order,
    userName: userById[order.userId] || null
}));

console.log(result);