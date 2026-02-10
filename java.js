(function(){
    const output = document.getElementById('output');
    function writeln(text = ''){
        output.textContent += text + '\n';
        output.scrollTop = output.scrollHeight;
    }

    // Question 1: Print numbers from 1 to 10
    function printNumbers(){
        let line = '';
        for (let i = 1; i <= 10; i++) line += i + ' ';
        writeln(line.trim());
    }

    // Question 2: Multiplication table
    function multiplicationTable(num){
        for (let i = 1; i <= 10; i++){
            writeln(`${num} x ${i} = ${num * i}`);
        }
    }

    // Question 3: Check prime number
    function isPrime(num){
        num = Math.floor(num);
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0) return false;
        for (let i = 3; i * i <= num; i += 2){
            if (num % i === 0) return false;
        }
        return true;
    }

    function checkPrime(num){
        writeln(isPrime(num) ? 'Prime number' : 'Not a prime number');
    }

    // Question 5: Square of a number
    function square(num){
        return num * num;
    }

    // Question 6: Sum, Subtraction, Multiplication
    function calculate(a, b){
        writeln(`Sum = ${a + b}`);
        writeln(`Subtraction = ${a - b}`);
        writeln(`Multiplication = ${a * b}`);
    }

    // Question 7: Total and Average of 5 numbers
    function totalAndAverage(nums){
        if (!Array.isArray(nums) || nums.length !== 5){
            writeln('Please enter exactly 5 numbers (comma separated).');
            return;
        }
        const total = nums.reduce((s, n) => s + n, 0);
        const average = total / 5;
        writeln(`Total = ${total}`);
        writeln(`Average = ${average}`);
    }

    // Question 8: Student Grading System
    function gradeSystem(marks){
        if (marks >= 80) writeln('Grade A');
        else if (marks >= 60) writeln('Grade B');
        else if (marks >= 40) writeln('Grade C');
        else writeln('Fail');
    }

    // Wire up UI
    document.getElementById('btnPrintNumbers').addEventListener('click', () => {
        printNumbers();
    });

    document.getElementById('btnTable').addEventListener('click', () => {
        const v = document.getElementById('tableNum').value;
        const n = Number(v);
        if (!Number.isFinite(n)) { writeln('Enter a valid number for table.'); return; }
        multiplicationTable(n);
    });

    document.getElementById('btnPrime').addEventListener('click', () => {
        const v = document.getElementById('primeNum').value;
        const n = Number(v);
        if (!Number.isFinite(n)) { writeln('Enter a valid number to check prime.'); return; }
        checkPrime(n);
    });

    document.getElementById('btnSquare').addEventListener('click', () => {
        const v = document.getElementById('sqNum').value;
        const n = Number(v);
        if (!Number.isFinite(n)) { writeln('Enter a valid number to square.'); return; }
        writeln(`Square = ${square(n)}`);
    });

    document.getElementById('btnCalc').addEventListener('click', () => {
        const a = Number(document.getElementById('aNum').value);
        const b = Number(document.getElementById('bNum').value);
        if (!Number.isFinite(a) || !Number.isFinite(b)) { writeln('Enter valid numbers for a and b.'); return; }
        calculate(a, b);
    });

    document.getElementById('btnTotalAvg').addEventListener('click', () => {
        const txt = document.getElementById('fiveNums').value.trim();
        if (!txt){ writeln('Enter five numbers separated by commas.'); return; }
        const parts = txt.split(',').map(s => Number(s.trim()));
        if (parts.some(x => !Number.isFinite(x))){ writeln('All five entries must be valid numbers.'); return; }
        if (parts.length !== 5){ writeln('Please enter exactly 5 numbers.'); return; }
        totalAndAverage(parts);
    });

    document.getElementById('btnGrade').addEventListener('click', () => {
        const v = Number(document.getElementById('marks').value);
        if (!Number.isFinite(v)) { writeln('Enter valid marks.'); return; }
        gradeSystem(v);
    });

})();
