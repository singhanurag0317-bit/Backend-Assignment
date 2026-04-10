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

// Step 1: create set of users who placed orders
const userIdSet = new Set(orders.map(o => o.userId));

// Step 2: filter users NOT in set
const result = users
    .filter(u => !userIdSet.has(u.id))
    .map(u => u.name);

console.log(result);