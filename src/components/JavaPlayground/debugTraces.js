/**
 * Pre-computed debug traces for the predefined Java examples.
 * 
 * These serve as reliable fallbacks — if the instrumenter fails on
 * a predefined example, we use these instead. For custom user code,
 * we always use the instrumenter.
 * 
 * Line numbers correspond EXACTLY to the editor line numbers:
 *
 * DEFAULT:        1: // comment  2: // comment  3: (empty)  4: class Main {  5: main()  6: println  7: }  8: }
 * FOR LOOP:       1: // comment  2: class Main {  3: main()  4: for(...)  5: print  6: }  7: println  8: }  9: }
 * IF-ELSE:        1: // comment  2: class Main {  3: main()  4: int number  5: if(...)  6: println Even  7: } else {  8: println Odd  9: }  10: }  11: }
 * FACTORIAL:      1: // comment  2: class Main {  3: main()  4: int num  5: println  6: }  7: (empty)  8: factorial method...  12: }
 * STAR PATTERN:   1: // comment  2: class Main {  3: main()  4: int rows  5: for i  6: for j  7: print  8: }  9: println  10: }  11: }  12: }
 */

const precomputedTraces = {
  // ========== DEFAULT EXAMPLE ==========
  // Only one executable statement: line 6 → System.out.println("Hai, Coding Life fam");
  default: [
    { line: 6, vars: {}, var_changes: {}, stdout: '', event: 'line' },
    { line: -1, vars: {}, var_changes: {}, stdout: 'Hai, Coding Life fam\n', event: 'finished' },
  ],

  // ========== FOR LOOP EXAMPLE ==========
  // Line 4: for (int i = 1; i <= 10; i++)
  // Line 5: System.out.print(i + " ");
  // Line 7: System.out.println();
  forLoop: [
    // i = 1
    { line: 4, vars: { i: '1' }, var_changes: { i: 'created' }, stdout: '', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '1' }, var_changes: {}, stdout: '1 ', event: 'line' },
    // i = 2
    { line: 4, vars: { i: '2' }, var_changes: { i: 'changed' }, stdout: '1 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '2' }, var_changes: {}, stdout: '1 2 ', event: 'line' },
    // i = 3
    { line: 4, vars: { i: '3' }, var_changes: { i: 'changed' }, stdout: '1 2 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '3' }, var_changes: {}, stdout: '1 2 3 ', event: 'line' },
    // i = 4
    { line: 4, vars: { i: '4' }, var_changes: { i: 'changed' }, stdout: '1 2 3 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '4' }, var_changes: {}, stdout: '1 2 3 4 ', event: 'line' },
    // i = 5
    { line: 4, vars: { i: '5' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '5' }, var_changes: {}, stdout: '1 2 3 4 5 ', event: 'line' },
    // i = 6
    { line: 4, vars: { i: '6' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 5 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '6' }, var_changes: {}, stdout: '1 2 3 4 5 6 ', event: 'line' },
    // i = 7
    { line: 4, vars: { i: '7' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 5 6 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '7' }, var_changes: {}, stdout: '1 2 3 4 5 6 7 ', event: 'line' },
    // i = 8
    { line: 4, vars: { i: '8' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 5 6 7 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '8' }, var_changes: {}, stdout: '1 2 3 4 5 6 7 8 ', event: 'line' },
    // i = 9
    { line: 4, vars: { i: '9' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 5 6 7 8 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '9' }, var_changes: {}, stdout: '1 2 3 4 5 6 7 8 9 ', event: 'line' },
    // i = 10
    { line: 4, vars: { i: '10' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 5 6 7 8 9 ', event: 'line', condition: { expression: 'i <= 10', result: 'True' } },
    { line: 5, vars: { i: '10' }, var_changes: {}, stdout: '1 2 3 4 5 6 7 8 9 10 ', event: 'line' },
    // i = 11 → loop exits
    { line: 4, vars: { i: '11' }, var_changes: { i: 'changed' }, stdout: '1 2 3 4 5 6 7 8 9 10 ', event: 'line', condition: { expression: 'i <= 10', result: 'False' } },
    // Line 7: System.out.println()
    { line: 7, vars: { i: '11' }, var_changes: {}, stdout: '1 2 3 4 5 6 7 8 9 10 \n', event: 'line' },
    { line: -1, vars: { i: '11' }, var_changes: {}, stdout: '1 2 3 4 5 6 7 8 9 10 \n', event: 'finished' },
  ],

  // ========== IF-ELSE EXAMPLE ==========
  // Line 4: int number = 29;
  // Line 5: if (number % 2 == 0)
  // Line 8: System.out.println(number + " is Odd");
  ifElse: [
    { line: 4, vars: { number: '29' }, var_changes: { number: 'created' }, stdout: '', event: 'line' },
    { line: 5, vars: { number: '29' }, var_changes: {}, stdout: '', event: 'line', condition: { expression: 'number % 2 == 0', result: 'False' } },
    { line: 8, vars: { number: '29' }, var_changes: {}, stdout: '29 is Odd\n', event: 'line' },
    { line: -1, vars: { number: '29' }, var_changes: {}, stdout: '29 is Odd\n', event: 'finished' },
  ],

  // ========== FACTORIAL EXAMPLE ==========
  // Line 4: int num = 5;
  // Line 5: System.out.println("Factorial of " + num + " is " + factorial(num));
  // (factorial method traced as single call — we don't trace inside helper methods)
  factorial: [
    { line: 4, vars: { num: '5' }, var_changes: { num: 'created' }, stdout: '', event: 'line' },
    { line: 5, vars: { num: '5' }, var_changes: {}, stdout: 'Factorial of 5 is 120\n', event: 'line' },
    { line: -1, vars: { num: '5' }, var_changes: {}, stdout: 'Factorial of 5 is 120\n', event: 'finished' },
  ],

  // ========== STAR PATTERN EXAMPLE ==========
  // Line 4: int rows = 5;
  // Line 5: for (int i = 1; i <= rows; i++)
  // Line 6: for (int j = 1; j <= i; j++)
  // Line 7: System.out.print("* ");
  // Line 9: System.out.println();
  pattern: [
    // rows = 5
    { line: 4, vars: { rows: '5' }, var_changes: { rows: 'created' }, stdout: '', event: 'line' },

    // === Row 1 (i=1) ===
    { line: 5, vars: { rows: '5', i: '1' }, var_changes: { i: 'created' }, stdout: '', event: 'line', condition: { expression: 'i <= rows', result: 'True' } },
    { line: 6, vars: { rows: '5', i: '1', j: '1' }, var_changes: { j: 'created' }, stdout: '', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '1', j: '1' }, var_changes: {}, stdout: '* ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '1', j: '2' }, var_changes: { j: 'changed' }, stdout: '* ', event: 'line', condition: { expression: 'j <= i', result: 'False' } },
    { line: 9, vars: { rows: '5', i: '1' }, var_changes: {}, stdout: '* \n', event: 'line' },

    // === Row 2 (i=2) ===
    { line: 5, vars: { rows: '5', i: '2' }, var_changes: { i: 'changed' }, stdout: '* \n', event: 'line', condition: { expression: 'i <= rows', result: 'True' } },
    { line: 6, vars: { rows: '5', i: '2', j: '1' }, var_changes: { j: 'changed' }, stdout: '* \n', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '2', j: '1' }, var_changes: {}, stdout: '* \n* ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '2', j: '2' }, var_changes: { j: 'changed' }, stdout: '* \n* ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '2', j: '2' }, var_changes: {}, stdout: '* \n* * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '2', j: '3' }, var_changes: { j: 'changed' }, stdout: '* \n* * ', event: 'line', condition: { expression: 'j <= i', result: 'False' } },
    { line: 9, vars: { rows: '5', i: '2' }, var_changes: {}, stdout: '* \n* * \n', event: 'line' },

    // === Row 3 (i=3) ===
    { line: 5, vars: { rows: '5', i: '3' }, var_changes: { i: 'changed' }, stdout: '* \n* * \n', event: 'line', condition: { expression: 'i <= rows', result: 'True' } },
    { line: 6, vars: { rows: '5', i: '3', j: '1' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '3', j: '1' }, var_changes: {}, stdout: '* \n* * \n* ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '3', j: '2' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '3', j: '2' }, var_changes: {}, stdout: '* \n* * \n* * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '3', j: '3' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '3', j: '3' }, var_changes: {}, stdout: '* \n* * \n* * * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '3', j: '4' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * ', event: 'line', condition: { expression: 'j <= i', result: 'False' } },
    { line: 9, vars: { rows: '5', i: '3' }, var_changes: {}, stdout: '* \n* * \n* * * \n', event: 'line' },

    // === Row 4 (i=4) ===
    { line: 5, vars: { rows: '5', i: '4' }, var_changes: { i: 'changed' }, stdout: '* \n* * \n* * * \n', event: 'line', condition: { expression: 'i <= rows', result: 'True' } },
    { line: 6, vars: { rows: '5', i: '4', j: '1' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '4', j: '1' }, var_changes: {}, stdout: '* \n* * \n* * * \n* ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '4', j: '2' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '4', j: '2' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '4', j: '3' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '4', j: '3' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '4', j: '4' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '4', j: '4' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '4', j: '5' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * ', event: 'line', condition: { expression: 'j <= i', result: 'False' } },
    { line: 9, vars: { rows: '5', i: '4' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n', event: 'line' },

    // === Row 5 (i=5) ===
    { line: 5, vars: { rows: '5', i: '5' }, var_changes: { i: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n', event: 'line', condition: { expression: 'i <= rows', result: 'True' } },
    { line: 6, vars: { rows: '5', i: '5', j: '1' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '5', j: '1' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '5', j: '2' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n* ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '5', j: '2' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '5', j: '3' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n* * ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '5', j: '3' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* * * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '5', j: '4' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n* * * ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '5', j: '4' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* * * * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '5', j: '5' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n* * * * ', event: 'line', condition: { expression: 'j <= i', result: 'True' } },
    { line: 7, vars: { rows: '5', i: '5', j: '5' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* * * * * ', event: 'line' },
    { line: 6, vars: { rows: '5', i: '5', j: '6' }, var_changes: { j: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n* * * * * ', event: 'line', condition: { expression: 'j <= i', result: 'False' } },
    { line: 9, vars: { rows: '5', i: '5' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* * * * * \n', event: 'line' },

    // === Loop exit (i=6) ===
    { line: 5, vars: { rows: '5', i: '6' }, var_changes: { i: 'changed' }, stdout: '* \n* * \n* * * \n* * * * \n* * * * * \n', event: 'line', condition: { expression: 'i <= rows', result: 'False' } },
    { line: -1, vars: { rows: '5', i: '6' }, var_changes: {}, stdout: '* \n* * \n* * * \n* * * * \n* * * * * \n', event: 'finished' },
  ],
};

export default precomputedTraces;
