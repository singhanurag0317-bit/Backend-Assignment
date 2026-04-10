const orders =[
    {id : 1, status: 'completed'},
    {id:2, status: 'pending'},
    {id:3, status : 'completed'},
    {id:4, status: 'pending'}
];
const completedorders = orders.filter(order => order.status === 'completed');
console.log(completedorders);