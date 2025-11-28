let score = 78;          // من 0 إلى 100
let attendance = 90;     // نسبة الحضور
let cheatingFlag = false;

let result = "";
let grade = "";
let Academic = "";

// Rule 1 — Cheating
if (cheatingFlag === true) {
    result = "النتيجة: مستبعد بسبب الغش.";
}

else if (attendance < 60) {
    result = "النتيجة: راسب بسبب انخفاض الحضور.";
}

else {
    // Grade Calculation
    if (score >= 90 && score <= 100) {
        grade = "A";
    } 
    else if (score >= 80 && score <= 89) {
        grade = "B";
    } 
    else if (score >= 70 && score <= 79) {
        grade = "C";
    } 
    else if (score >= 60 && score <= 69) {
        grade = "D";
    } 
    else {
        grade = "F";
    }

    result = `الدرجة: ${grade}`;

    // Extra Condition — Academic 
    if (score >= 70 && attendance >= 90) {
        Academic = "الحالة: مؤهل للتميز الأكاديمي.";
    }
}

// Output
console.log(result);
if (Academic !== "") {
    console.log(Academic);
}
