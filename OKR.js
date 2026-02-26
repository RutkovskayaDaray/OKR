//Вариант 3
//task 1: ответ в) filter()
//task 2:
function task2(){
    for(let i=1; i<=15;i++){
        if(i%2===0){
            console.log(i**2);
        }
    }
}
task2();
//task 3:
function task3(arr){
    return arr.reduce((max, current) =>
    current.score > max.score ? current : max).name;
}
const arr = [
    { name: 'Dima', score: 85 },
    { name: 'Masha', score: 97 },
    { name: 'Ira', score: 69 }
];
console.log(task3(arr));
//task 4:
function task4(arr){
    return arr.reduce((acc, num) => {
        const index = num % 3;
        if (!acc[index]) {
            acc[index] = [];
        }
        acc[index].push(num);
        return acc;
    }, {});
}
    
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(task4(numbers));