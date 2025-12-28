// Решение задания 6.1
function checkPalindrome(word) {
    const cleanWord = word.toLowerCase().replace(/\s/g, '');
    
    const reversedWord = cleanWord.split('').reverse().join('');
    
    if (cleanWord === reversedWord) {
        console.log(`Слово ${word} является палиндромом`);
    } else {
        console.log(`Слово ${word} не является палиндромом`);
    }
}

//Проверка
checkPalindrome("Довод");
checkPalindrome("А роза упала на лапу Азора");
checkPalindrome("Сантимент");