// Реение задания 6.4
function crossAndZero() {
    const board = [
        ['x', 'o', 'x'],
        ['o', 'x', 'o'],
        ['x', 'o', 'x']
    ];
    
    for (let row of board) {
        console.log(row.join(' '));
    }
}

crossAndZero();