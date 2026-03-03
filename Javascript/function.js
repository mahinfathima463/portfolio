// 1)function def
// function greet(user)
// {
//     console.log("hello",user);
// }
// // calling
// greet("mahin")

function add(n1,n2)
{
    let sum=n1+n2
    return sum
}
let res=add(1,2)
if(res%2==0)
    console.log("even");


//3) example
// function calc(ope,v1,v2)
// {
//     if(ope==1)
//         console.log(v1*v2);
//     else if(ope==2)
//         console.log(v1^v2)
//     else
//         console.log("invalid operation")
// }
// calc(1,2,3)

//4) function expression
// let abc=function()
// {
//     console.log("hello");
// }
// abc()

// //5) IIF-Immediately Invoked Functions
// (function()
// {
//     console.log("hello");
// })()


//6) Arrow Functions
// let add= (num1,num2) =>
// {
//     return num1+num2;
// }
 
// no need of return if arrow functions there
// let add=(num1,num2)=>num1+num2
// let sub=()=>console.log("sub is working");


// 7)Arrays
// let marks=[10,20,30,40,50]
// // accessing
// console.log(marks[2]);
// // update
// marks[1]=23
// // delete
// delete marks[2]
// console.log(marks);
// // shift and unshift is for adding and removing at the beginning
// // push and pop is for adding and removing at the end
// marks.push(60)
// console.log(marks);
// marks.pop(60)
// console.log(marks);

// 8)accessing elements through loop
// let arr=[12,13,14,15,16]
// for(i=0;i<=arr.length;i++){
//     document.writeln(arr[i])
// }

// 9)arrow function takes array of numbers and return sum of even numbers in it

// let sumEven=(arr)=>
//     {
//     let sum=0
//     for(let i=0;i<arr.length;i++)
//     {
//         if(arr[i]%2==0)
//         {
//             sum=sum+arr[i]
//         }
//     }
//  return sum;  
// }

// 10)new way
// let users=["bhavani","bhavya","mahesh","arjun"]
// for(user of users){
//     console.log(user);
// }

// 12)
// let search_user = ["mahin", "mahek", "muskan"];
// let userlist = prompt("Enter the username");
// let found = false; // flag

// for (let user of search_user) {
//   if (userlist === user) {
//     document.write("User found");
//     found = true;
//     break; // stop checking once found
//   }
// }

// if (found === false) {
//   document.write("Not found");
// }


// // 13){key:value}
// let stud={'name':'mahin','sem':6,'marks':90,'status':null}
// console.log(stud);
// console.log("Student Name",stud.name);
// // update
// stud.name="arjun"
// // add
// stud.grade="A"
// // delete
// delete stud.status
// console.log("updated",stud);

// // for in loop-default return keys
// for(key in stud){
//     console.log(key);
//     console.log(stud[key]);
// }



