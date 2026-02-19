const { calculateType, scores } = require('./script.js');

function test(expected, extraversion, sensing, thinking, judging) {
    scores.extraversion = extraversion;
    scores.sensing = sensing;
    scores.thinking = thinking;
    scores.judging = judging;

    const result = calculateType();
    if (result === expected) {
        console.log(`✅ Passed: expected ${expected}, got ${result}`);
    } else {
        console.log(`❌ Failed: expected ${expected}, got ${result}`);
        process.exit(1);
    }
}

console.log("Running logic tests...");

// Test cases
// E: >0, I: <=0
// S: >0, N: <=0
// T: >0, F: <=0
// J: >0, P: <=0

test("ESTJ", 1, 1, 1, 1);
test("ENTJ", 1, -1, 1, 1);
test("ISFP", -1, 1, -1, -1);
test("INTJ", -1, -1, 1, 1);
test("ENFP", 1, -1, -1, -1);
test("ISTJ", -1, 1, 1, 1);
test("INTP", -1, -1, 1, -1);

console.log("All logic tests passed!");
