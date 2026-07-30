let arr = [1,2,3];
console.log(arr); // [1,2,3]

//Removefrom END
arr.pop();

//[1,2,3,4,5,6]
arr.splice(2, 1); //removes 1 element from index 2
console.log(arr); // [1,2,4,5,6]