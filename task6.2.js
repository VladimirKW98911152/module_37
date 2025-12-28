// Задача 6.2
const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know'];

const uniqueValues1 = [...new Set(arr)];
console.log(uniqueValues1);

const uniqueValues2 = arr.filter((item, index) => arr.indexOf(item) === index);
console.log(uniqueValues2);

const uniqueValues3 = arr.reduce((acc, current) => {
    if (!acc.includes(current)) {
        acc.push(current);
    }
    return acc;
}, []);

console.log(uniqueValues3);