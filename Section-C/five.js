const orders = [
    { id: 1, total: 500 },
    { id: 2, total: 200 },
    { id: 3, total: 300 },
    { id: 4, total: 700 }
];

const N = 2;

const topOrders = [...orders]                // copy (immutability)
    .sort((a, b) => b.total - a.total)      // descending sort
    .slice(0, N);                           // take top N

console.log(topOrders);