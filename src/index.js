function uniquePathsObstacles(grid) {
    let m = grid.length;
    let n = grid[0].length;
    let dp = Array(m).fill().map(() => Array(n).fill(0));
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                dp[i][j] = 0;
            } else if (i === 0 && j === 0) {
                dp[i][j] = 1;
            } else if (i === 0) {
                dp[i][j] = dp[i][j - 1];
            } else if (j === 0) {
                dp[i][j] = dp[i - 1][j];
            } else {
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }
    }
    
    return dp[m - 1][n - 1];
}

let grid = [
    [0,0,0],
    [0,1,0],
    [0,0,0]
];
console.log(uniquePathsObstacles(grid)); // 2
```

Kodda, biz grid kattaligidagi m va n o'zgaruvchilarini belgilab olamiz. Keyin, biz dp massivini yaratamiz, unda har bir hujdurgi joyda noyob yo'llar soni saqlanadi. Keyin, biz gridni tekshiramiz. Agar griddagi bir joyda to'siq bor bo'lsa, biz dp massivida ushbu joyga 0 qo'yamiz. Agar biz gridning chapdan boshlagan bo'lsak, ya'ni i = 0 bo'lsa, biz dp massivida ushbu joyga chapdagi joydan kelgan noyob yo'llar sonini qo'yamiz. Agar biz gridning ustidan boshlagan bo'lsak, ya'ni j = 0 bo'lsa, biz dp massivida ushbu joyga ustdagi joydan kelgan noyob yo'llar sonini qo'yamiz. Agar biz gridning chapdan va ustidan boshlagan bo'lsak, ya'ni i > 0 va j > 0 bo'lsa, biz dp massivida ushbu joyga chapdagi joydan kelgan noyob yo'llar sonini va ustdagi joydan kelgan noyob yo'llar sonini qo'yamiz. Keyin, biz dp massivining oxirgi joyiga noyob yo'llar sonini qaytarib beramiz.
