const orders = [
    { userId: 1 },
    { userId: 2 },
    { userId: 1 },
    { userId: 3 }
];

const users = [
    { id: 1, name: 'Aman' },
    { id: 2, name: 'Riya' },
    { id: 3, name: 'Rahul' },
    { id: 4, name: 'Neha' }
];

// Step 1: unique userIds from orders
const userIds = [...new Set(orders.map(o => o.userId))];

// Step 2: map users for lookup
const userById = users.reduce((acc, user) => {
    acc[user.id] = user.name;
    return acc;
}, {});

// Step 3: convert ids → names
const result = userIds.map(id => userById[id]);

console.log(result);