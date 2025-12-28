// Задание 6.3
function createArrayFromZeroToN() {

    const input = prompt("Введите любое число:");
    const number = Number(input);
    
    if (isNaN(number)) {
        console.log("Пожалуйста, введите корректное число");
        return;
    }
    
    const result = [];
    for (let i = 0; i <= number; i++) {
        result.push(i);
    }
    
    console.log(result);
    return result;
}

createArrayFromZeroToN();