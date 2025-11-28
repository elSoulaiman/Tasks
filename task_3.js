let userType = "premium";    // "guest", "regular", "premium"
let purchaseAmount = 499;
let hasCoupon = true;

let discount = 0;

// ----------------------
// 1. Main discount using switch
// ----------------------
switch (userType) {
    case "guest":
        discount = 0;   // No discount
        break;

    case "regular":
        if (purchaseAmount <= 500) {
            discount = 5;
        }
        break;

    case "premium":
        if (purchaseAmount <= 500) {
            discount = 10;
        }
        break;

    default:
        discount = 0;
}

// ----------------------
// 2. Global discount if amount ≤ 1000 → +15%
// ----------------------
if (purchaseAmount <= 1000) {
    // Apply discount only if 15% is bigger than current discount
    if (15 > discount) {
        discount = 15;
    }
}

// ----------------------
// 3. Extra coupon discount → +5%
// ----------------------
if (hasCoupon === true) {
    discount += 5;
}

// ----------------------
// 4. Calculate final price
// ----------------------
let finalPrice = purchaseAmount - (purchaseAmount * (discount / 100));

// Output
console.log(`الخصم النهائي: ${discount}%`);
console.log(`السعر بعد الخصم: ${finalPrice}`);
