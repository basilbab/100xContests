//Q1 
// let data = [
//   { user: "A", amount: 100 },
//   { user: "B", amount: 200 },
//   { user: "A", amount: 50 }
// ];

// const result = data.reduce((acc, { user, amount }) => {
//   acc[user] = (acc[user] || 0) + amount;
//   return acc;
// }, {});

// console.log(result); 

//Q2
// let api=[
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" }
// ]
// const user = api.reduce((acc, { id, name }) => {
//   acc[id] = name;
//   return acc;
// }, {});
// console.log(user); 

//Q3
// const userData = { a: 0, b: null, c: "hello", d: undefined, e: 5 }
// let obj = {}
// let name2 = "name"
// for(let key in userData)
// {
//     if(userData[key]){
//       obj[key]=userData[key]
//     }
// }
//console.log(obj)
// const data=Object.fromEntries(
//     Object.entries(userData).filter(([key,value])=>Boolean(value))
// );
// console.log(data)

 //Q4
// let roles = { 
//   admin: ["read", "write"], 
//   user: ["read"], 
//   staff: ["write"] 
// };
// checkRole="user",
// action="read"
// let access='false'
// Object.entries(roles).forEach(([role, permissions]) => {
//     if(role===checkRole && permissions===action )
//       {
//         console.log('checking '+role+' and '+ permissions)  
//         access='true'
//       }
 
// });
// console.log(access)