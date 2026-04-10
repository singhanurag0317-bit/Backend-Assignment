const users = [
    { name: 'Aman' },
    { name: 'Riya' },
    { name: 'Rahul' },
    { name: 'Neha' }
];

const query = 'am';

const result = users
    .filter(u => u.name.toLowerCase().includes(query.toLowerCase()))
    .map(u => u.name);

console.log(result);