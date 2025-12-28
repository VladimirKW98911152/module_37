// Решение задание 6.5
const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
};

function collectObjectValues(obj) {
    const arrValues = [];
    
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            const value = obj[key];
            
            if (Array.isArray(value)) {
                for (let item of value) {
                    arrValues.push(item);
                }
            } else {
                arrValues.push(value);
            }
        }
    }
    
    console.log(arrValues);
    return arrValues;
}

collectObjectValues(obj);