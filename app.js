// var ratings =[9.0, 8.0, 8.5, 7.0]

// var sum =0;

// for(var i=0; i < ratings.length; i++){
//     sum = sum + ratings[i]
// }

// var avg = sum / ratings.length;


// console.log(avg)



// var sum = ratings[0] + ratings[1] + ratings[2] + ratings[3]

// console.log(sum)











// // avg rating

// var rating = [3.4,4.5,2.3,5.0];
// // console.log(rating[0]+rating[1]+rating[2]+rating[3]);
// var sum = 0;
// for (var i = 0; i < rating.length; i++) {
//     sum = sum + rating[i];
// // console.log(sum);
// }
// var avg = sum / rating.length;
// console.log(avg);










//                                  Section A: Counting & Printing


//  Print numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//  Print numbers from 10 to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

//  Print numbers from 5 to 15
for (let i = 5; i <= 15; i++) {
    console.log(i);
}

//  Print numbers from 0 to 20
for (let i = 0; i <= 20; i++) {
    console.log(i);
}


//                                    Section B: Even & Odd Numbers

//  Print even numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//  Print odd numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

//  Print numbers divisible by 5 from 1 to 50
for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}


//                                         Section C: Calculations

//  Sum of numbers from 1 to 10
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("Sum 1 to 10:", sum);

//  Sum of even numbers from 1 to 20
let evenSum = 0;
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        evenSum += i;
    }
}
console.log("Sum of even numbers:", evenSum);

//  Square of numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log("Square of " + i + ":", i * i);
}


//                                    Section D: Multiplication Tables

//  Table of 2
for (let i = 1; i <= 10; i++) {
    console.log("2 x " + i + " = " + (2 * i));
}

//  Table of 5
for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}

//  Table of a given number (user input)
let number = prompt("Enter a number for table:");
for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}


//                                      Section E: Thinking Questions

//  Count even numbers between 1 and 50
let evenCount = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        evenCount++;
    }
}
console.log("Even numbers count (1-50):", evenCount);

// Count numbers divisible by 3 between 1 and 100
let div3Count = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0) {
        div3Count++;
    }
}
console.log("Divisible by 3 count (1-100):", div3Count);





