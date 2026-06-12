// const p = new Promise((resolve, reject) => {
//     resolve(' promise resolved')
// });

// async function handlePromise() {
//     // const val = await p;
//     // console.log(val);
//    const data = await fetch('https://jsonplaceholder.typicode.com/users');
// const jsonValue = await data.json() 
// console.log(jsonValue)
// }
// handlePromise();

// function checkPalindrome(input) { 
//     let data = input.split("").reverse().join("");
//     console.log('data', data);
//     if(input === data)   console.log('its palindrome');
//      else  console.log('Not a palindrome');
// };
// checkPalindrome('1211')

// let object = {
//     name: 'Akshay',
//     city: 'Dehradun',
//     getIntro: function () {
//         console.log(`${name} is from ${city}`);
//     }
// };

// let object2 = {
//     name: 'Aditya'
// };

// object2.__proto__ = object;

// function x() {
//     for (let i = 0; i <= 5; i++) {
//         setTimeout(function () {
//             console.log(i)
//         }, i * 1000)
//     }
// };

// x()



// const p = new Promise((resolve, reject) => {
//     resolve('promise resolved');
// });

// async function asynFunction() {
//     const value = await fetch('https://jsonplaceholder.typicode.com/todos/1')
//     .then(response => response.json());
//     console.log('value',value)
//     if(value.length > 0) {
//         console.log('value received')
//     }
// }

// const promiseData = asynFunction();

// promiseData.then((res)=> {
//     console.log(res)
// });

// let arr = [
//     { firstName: 'Nitin', lastName: 'kumar', age: 30 },
//     { firstName: 'kumud', lastName: 'Sen', age: 28 },
//     { firstName: 'Manoj', lastName: 'karodiya', age: 35 },
//     { firstName: 'Kailash', lastName: 'yadav', age: 30 },
// ];

// filter whose age is > 30
// const result = arr.filter((x) => x.age < 30);

// console.log('result', result)

// retun age combination {30: 2, 28: 1, 35: 1}

// const output = arr.reduce((acc, current) =>  {
//     console.log('acc',acc);
//     console.log('current',current);

//  if(acc[current.age]) {
//     acc[current.age] = ++acc[current.age];
//   } else {
//     acc[current.age] = 1;
//   }
//   return acc;
// }, {});

// console.log('output', output);

// return fisrname whose age is greater then 30

// const data = arr.reduce(  (acc, curr) => {
//     if(curr.age > 30) {
//         acc.push(curr.firstName);
//     };
//     return acc
// }, [ ]);

// console.log('data', data)

// const output = arr.reduce(function(acc, curr){
//     if (curr.age < 30){
//         acc.push(curr.firstName);
//     }
//     return acc;
// }, [ ])

// console.log(output);
// numbers = [1,2,2,1,4,5]

// const result = numbers.filter((item,index)=> {
//    return numbers.indexOf(item) == index
// })

// console.log('result', result)

// let nums = [2, 7, 11, 15];
// let target = 9;
// let result = nums.reduce((acc,curr,i) => {
//     console.log('acc',acc)
//     console.log('curr', curr)
//     console.log('i', i)
//    return acc+curr

// },0);
// console.log('result', result)

// var twoSum = function(nums, target) {    
// 	// Start accumulator with an empty array, this is the array we will populate to return indexes whose sum is the value of target
//     return nums.reduce((accumulator, curr, index, arr) => {
// 		// if accumulator array doesn't reach 2, keep running the loop
//         if(accumulator.length < 2) {
//             arr.forEach((item, arrIndex) => {
// 				// This is where accumulator is being populated, and checks against sum of values, and that it isn't the same array index
//                 if ((curr + item) === target && index != arrIndex) {
//                     accumulator?.push(index);
//                     accumulator?.push(arrIndex);
//                 }
//             });
//         }

//         return accumulator;
//     }, []);
// };
// console.log(twoSum(nums,target))

// cart = ['phone', 'mobile', 'jacket'];

// createOrder(cart)
// .then(data => console.log(data))
// .catch(err => console.log(err));

// // producer part

// function createOrder(cart) {
//     const pr = new Promise(function (resolve, reject) {
//         if (!validateCart()) {
//             const err = new Error('Cart is not valid');
//             reject(err);
//         }
//         const orderId = '1234';
//         if (orderId) {
//             resolve(orderId)
//         }
//     })

//     return pr;
// }

// function validateCart() {
//     return false;
// }

// const bubbleShort = (arr) => {
//     let len = arr.length;
//     for(let i =0; i < len; i++) {
//         for(let j = 0; j < len; j++) {
//             if(arr[j] > arr[j+1]) {
//                 let temp = arr[j];
//                 arr[j] = arr[j+1];
//                 arr[j+1] = temp;
//             }
//         }
//     }
//     return arr
// };

// console.log('result',bubbleShort([2,4,5,1,3]));

// function removeElement(nums, val) {
//     let i = 0;
    
//     for (let j = 0; j < nums.length; j++) {
//         if (nums[j] !== val) {
//             nums[i] = nums[j];
//             i++;
//         }
//     }
    
//     return i;
// }

// // Example usage:
// let nums = [3, 2, 2, 3];
// let val = 3;
// let length = removeElement(nums, val);
// console.log("New length:", length); // Output: 2
// console.log("Modified array:", nums.slice(0, length)); // Output: [2, 2]

// nums1 = [1,2,3,0,0,0];
// nums2 = [2,2,5,6,6];
// arr = [...nums1, ...nums2];

// console.log(new Set(arr))

// function curry(fn) {
//     return function curried(...args) {
//         if (args.length >= fn.length) {
//             return fn(...args);
//         } else {
//             console.log('else')
//             return (...nextArgs) => curried(...args, ...nextArgs);
//         }
//     };
// }

// // Original function
// const join = (a, b, c) => {
//     return `${a}_${b}_${c}`;
// };
// // Curried version of the function
// const curriedJoin = curry(join);

// // Usage examples
// console.log(curriedJoin(1)); // '1_2_3'

 
// var expect = function(val) {
//     return {
//         toBe: function(args) {
//             if(val === args) {
//                 return true
//             } else {
//                 return "Not Equal"
//             } 
//         },
//          notToBe: function(args) {
//             if(val !== args){
//                 return true
//             } else {
//                 throw new Error("Equal");
//             }
//           }
//     }
// };

// console.log(expect(5).toBe(5)); // true
// console.log( expect(5).notToBe(5)); // throws "Equal"

// function checkNumber(num) {
//     if (isNaN(num)) {
//       throw new Error(1);
//     }
//     return num;
//   }
  
//   try {
//     console.log( checkNumber("A"))
//   } catch (e) {
//     console.log(e.message); // Output: Parameter is not a number!
//   }
 
// var createCounter = function(init) {
//     var number = init
//     return {
//       increment: function() {
//         curre
//           return number++
//       } , 
//        decrement: function() {
//           return number -1
//       } , 
//        reset: function() {
//           number = init;
//           return number
//       } , 
//     }
// };


//  const counter = createCounter(5)
//  console.log( counter.increment());
//  console.log( counter.reset());
//  console.log( counter.decrement());
 
// add = function(arr) {
//     let newArr = [];
//     for(i=0; i<=arr.length - 1; i++) {
//       newArr.push(arr[i]+1) 
//     }
//     return newArr;
//  }
// var map = function(arr, fn) {
//     return fn(arr);
// };
// console.log(map([1,2,3],add))

// /**
//  * @param {number[]} arr
//  * @param {Function} fn
//  * @return {number[]}
//  */
// let filterFunction = function(arr) {
//     let filterArray = []
//     for(i=0; i<arr.length - 1; i++) {
//         if(arr[i] > 10)
//        filterArray.push(arr[i])
//     }

//     return filterArray;
// }
// var filter = function(arr, fn) {
//     return fn(arr)
// };

// console.log(filter([0,10,20,30], filterFunction))

// console.log(filter([0,10,20,30], filterFunction))
 
// nums = [1,2,3,4];
 
// console.log('total',  nums.reduce((acc, current) => acc + current), 0);
// let promise = fetch('https://jsonplaceholder.typicode.com/posts');
// promise.then(data => data.json()).
// then(data => console.log(data)).
// catch(error => console.error('error', error));

// const promise = new Promise((resolve,reject)=> {
//         resolve('promise resolve');
//         // reject('promise failed');
// });
// let data = promise.then((value)=>{
//     console.log('value', value)
// }).catch((err) => {
//     console.log('error', err)
// })
// console.log('promise',promise);

// async function getData() {
//  await setTimeout(() => {
//     console.log('i am promise');
    
//   },1000)
// }
// console.log(getData());

// let employee = [
//     {firstName: 'Nitin', lastName: 'Kumar', age: 33},
//     {firstName: 'kumud', lastName: 'Sen', age: 30},
//     {firstName: 'Vrinda', lastName: 'Saini', age: 35},
//     {firstName: 'Manoj', lastName: 'Saini', age: 33},
//     {firstName: 'Rohit', lastName: 'Kumar', age: 30},
// ];

 
//  let output = employee.reduce((acc, curr) => {
//     if(acc[curr.age]){
//         acc[curr.age] = ++acc[curr.age]

//     } else {
//         acc[curr.age] = 1
//     }
//  return acc
//  },{})


// console.log('output', output);

// function sum(int) {
//     let total = 0;
//     for(let i = 1; i <= int; i++){
//         console.log('total', total);
//         console.log('i', i);
        
        
//         total = total + i
//     }
//     return total
// }

// console.log(sum(6));
// function flattenObject(obj) {
//   const flattened = {};

//   function recurse(currentObj, prefix = '') {
//     console.log('Object.keys(currentObj)', Object.keys(currentObj))
//     for (const key of Object.keys(currentObj)) {
//       const value = currentObj[key];
//       const newKey = prefix ? `${prefix}.${key}` : key;

//       // Check if the value is an object, but not an array or null
//       if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
//         // Recurse for nested objects
//         recurse(value, newKey);
//       } else {
//         // Assign non-object values to the flattened object
//         flattened[newKey] = value;
//       }
//     }
//   }

//   recurse(obj);
//   return flattened;
// }

// // Example usage:
// const nestedObject = {
//   name: 'John Doe',
//   age: 30,
//   address: {
//     city: 'New York',
//     country: 'USA',
//     coordinates: {
//       latitude: 40.7128,
//       longitude: -74.0060,
//     },
//   },
//   preferences: {
//     theme: 'dark',
//     notifications: true,
//   },
//   items: [1, 2, 3] // Arrays are not flattened
// };

// const flattenedObject = flattenObject(nestedObject);

// console.log(flattenedObject);

 
//  logMessage = (message) => console.log(message);

 
//  function debounce(fn, wait) {
//   let timer = null;
//   return function(...args) {
     
//     if(timer) {
//       clearTimeout(timer);
//     }  
//     timer =  setTimeout(() => {
//         return fn.apply(this, args)
//       }, wait);
//    }
//  }

//  const call = debounce(logMessage, 500);
//  call('a')
//  call('b')
//  call('c')

 
// function shuffle(arr) {
//  for(let i = arr.length - 1; i > 0; i--){
//  let j = Math.floor(Math.random() * (i + 1));
//   [arr[i],arr[j]] = [arr[j], arr[i]];
//  }
//  return arr;
// }

// console.log(shuffle([1,3,6,7]))

// let items = [
//   {color: 'red', type: 'tv', age: 18}, 
//   {color: 'silver', type: 'phone', age: 20},
//   {color: 'blue', type: 'book', age: 17}
// ]
// console.log(items)

// const excludes = [ 
//   {k: 'color', v: 'silver'}, 
//   {k: 'type', v: 'tv'}, 
//  ]

//  console.log(excludes)

let promise = new Promise((resolve, reject) => {
 setTimeout(() => {
reject('promise reject')
 },2000)
});

promise.then((res) => {
    console.log('res', res)
}).catch((err) => {
    console.log('err', err)
});
 