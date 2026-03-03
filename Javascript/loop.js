// for(let i=100;i>=1;i--)
// {
//     document.write(i);
// }

//  sum of even num
//  let sum=0
//  for(let i=100;i>=1;i--){
//      if(i%2==0){
//     sum=sum+i;
//    }
// }
// document.writeln("sum is"+sum)

// sum of even num except multiples of 5
// let sum=0
// for(let i=100;i>=1;i=i-2){
//     if(i%5==0){
//      continue
//     }
//      sum=sum+i;
// }
// document.writeln("sum is"+sum)

// program crash
// for(let i=100;i>=1;)
// {
//     console.log("hi");
// }


// for loop
// for(let i=100;i>=1;i--){
//     console.log(i)
// }

// while loop
// let i=100
// while(i>=1){
//     console.log(i);
//     i--
// }


// read m and n from user print table of  m upto n times using while loop

// let m=prompt("Enter a num1");
// let n=prompt("Enter a num2");
// let i=1;
// while(i<=n){
//     console.log(m + "*" + i + "=" + (m*i));
//     i++;
// }


// star pattern
// num=Number(prompt("Enter n value:"))
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=i;j++){
//         document.writeln(i);
//     }
//     document.writeln("<br>")
// }


// reverse star pattern
num=Number(prompt("Enter n value:"))
for(let i=num-1;i<=num;i--){
    for(let j=1;j<=i;j--){
        console.log(i);
    }
    console.log("<br>");
}