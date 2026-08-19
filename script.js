// 1 — Looping Through an Array

const numbers = [10,20,30,40];

for(i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

numbers.forEach((num) => {
    console.log(num)
})


for (let number of numbers){
    console.log(number);
}

for (let num in  numbers){
    console.log(numbers[num]);
}

//  2 — Loop Through an Object

const student={
    name:"yazir",
    age:21,
    grade:"A"
};
for(key in student){
    console.log(key ,student[key])
}

// 3 — Using map()

const marks=[50,60,70,80];
finalvalue=marks.map(num => num - 10)
console.log(finalvalue);

// 4 — Using filter()
const values =[5,12,8,25,3,15];
greaterValue=values.filter(num => num>= 10)
console.log(greaterValue);

// 5 — Using reduce()

const nums=[5,10,15,20];
total=nums.reduce((sum,num)=>sum+num,0);
console.log(total)