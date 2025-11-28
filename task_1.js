let age = 24;
let hasSecurityPass = true;
let isBlacklisted = false;
let clearanceLevel = 3; // from 1 to 5

// Rule 1: Blacklisted
if (isBlacklisted === true) {
    console.log("تم رفض الدخول: المستخدم محظور.");
}

// Rule 2: Age < 18 OR no security pass
else if (age < 18 || hasSecurityPass === false) {
    console.log("تم رفض الدخول: الشروط الأساسية غير مكتملة.");
}

// Rule 3: clearanceLevel >= 4
else if (clearanceLevel >= 4) {
    console.log("تم السماح بالدخول: صلاحية كاملة.");
}

// Rule 4: clearanceLevel between 2 and 3
else if (clearanceLevel >= 2 && clearanceLevel <= 3) {
    console.log("تم السماح بالدخول: صلاحية محدودة.");
}

// Rule 5: clearanceLevel = 1
else if (clearanceLevel === 1) {
    console.log("تم السماح بالدخول: صلاحية زائر فقط.");
}

// Fallback (optional)
else {
    console.log("بيانات غير صالحة.");
}
