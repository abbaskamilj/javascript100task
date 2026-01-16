
// فنكشن تعيد مجموع رقمين 1. 
function sum(a, b) {

    return a + b;
}

// فنكشن تعيد حاصل ضرب رقمين 2. 
function multiply(a, b) {
    return a * b;
}


// فنكشن تتحقق إذا كان الرقم 3. 
// (false أو true زوجيا )تعيد ً
function isEven(n) {
    return n % 2 === 0;
}

// فنكشن تتحقق إذا كان الرقم 4. 
// فردياً
function isOdd(n) {
    return n % 2 !== 0;
}

// فنكشن تحول السنوات إلى أيام )بافتراض السنة 365 يوم 5. 
function yearsToDays(years) {

    return years * 365;
}

// 6 "Minor" "إذا كان 18 فما فوق، وغير ذلك "Adult "فنكشن تأخذ العمر وتعيد . 
// let age = prompt("enter ur age");
// age = Number(age);
// function checkAge(age) {
//     if (isNaN(age)) {
//         return "PLEASE ENTER YOUR AGE AS A NUMBER";
//     }
//     return age >= 18 ? "adult" : "minor";
// }
// console.log(checkAge(age));



// 7(Value Absolute (فنكشن تعيد القيمة المطلقة لرقم . 
function getAbs(n) {

    return Math.abs(n);
}



// 8  فنكشن تحول الساعات إلى  ثواني

function hoursToSeconds(hours) {
    return hours * 60 * 60;
}


// 9 (فنكشن تحسب مساحة المثلث )القاعدة * االرتفاع / 2. 
function triangleArea(base, height) {
    return base * height / 2;
}


// فنكشن تتحقق إذا كان الرقم يقبل القسمة على 10
function isDivisibleByTen(n) {

    return n % 10 === 0;
}

// 11. نﺷﻛﻧﻓ قﻘﺣﺗﺗ اذإ نﺎﻛ مﻗرﻟا لﺑﻘﯾ ﺔﻣﺳﻘﻟا ﻰﻠﻋ 10 
function isDivisibleByTen(n) {
    return n % 10 === 0;
}

// / 12. نﺷﻛﻧﻓ دﯾﻌﺗ بﻌﻛﻣ مﻗرﻟا (n^3) 
function cube(n) {

    return Math.pow(n, 3);
}

// 13. نﺷﻛﻧﻓ ذﺧﺄﺗ مﺳﻻا دﯾﻌﺗو ﺔﻟﺎﺳر بﯾﺣرﺗ "Hello [name]" 
function greet(name) {

    return "hello " + name;
}
console.log(greet("abbas"))


// 14. نﺷﻛﻧﻓ قﻘﺣﺗﺗ اذإ نﺎﻛ صﻧﻟا ً ﺎﻏرﺎﻓ 
function isEmpty(str) {
    return str.length===0;
} 

// or
function isEmpty(str){
    if(str.length===0){
        return true;
    }
    else 
        return false;
}
console.log(isEmpty("gg")) //false

// 15. نﺷﻛﻧﻓ دﯾﻌﺗ لوط صﻧﻟا ددﻋ) فورﺣﻟا ) 
function strLength(str) {
    return str.length;
} 

// 15. فنكشن تعيد طول النص (عدد الحروف)
function strLength(str) {
    return str.length;
}

// 16. فنكشن تقارن بين نصين
// إذا كانا متطابقين تعيد true
function compareStrings(str1, str2) {
    return str1 === str2;
}

// 17. فنكشن تعيد الرقم الأصغر بين رقمين
function getMin(a, b) {
    return a < b ? a : b;
}

// 18. فنكشن تعيد الرقم الأكبر بين رقمين
function getMax(a, b) {
    return a > b ? a : b;
}

// 19. فنكشن تحول الكيلومتر إلى متر
function kmToMeters(km) {
    return km * 1000;
}

// 20. فنكشن تحول السليزيوس إلى فهرنهايت
function celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
}

// 21. فنكشن تعيد أول عنصر في المصفوفة
function getFirstElement(arr) {
    return arr[0];
}

// 22. فنكشن تعيد آخر عنصر في المصفوفة
function getLastElement(arr) {
    return arr[arr.length - 1];
}

// 23. فنكشن تعيد مجموع كل الأرقام في المصفوفة
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// 24. فنكشن تعيد متوسط أرقام المصفوفة
function averageArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum / arr.length;
}

// 25. فنكشن تبحث عن عنصر داخل المصفوفة
// إذا وجد تعيد true
function findElement(arr, elem) {
    return arr.includes(elem);
}

// 26. فنكشن تعيد مصفوفة جديدة تحتوي على الأرقام الزوجية فقط
function filterEvens(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            result.push(arr[i]);
        }
    }
    return result;
}

// 27. فنكشن تعكس ترتيب المصفوفة
function reverseArray(arr) {
    return arr.slice().reverse();
}

// 28. فنكشن تعكس النص (مثال: "abc" تصبح "cba")
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 29. فنكشن تحول جميع حروف النص إلى حروف كبيرة (Uppercase)
function toUpper(str) {
    return str.toUpperCase();
}

// 30. فنكشن تحذف المسافات من بداية ونهاية النص
function trimString(str) {
    return str.trim();
}

// 31. فنكشن تدمج مصفوفتين في مصفوفة واحدة
function mergeArrays(arr1, arr2) {
    return arr1.concat(arr2);
}

// 32. فنكشن تعيد أكبر رقم في مصفوفة
function findMax(arr) {
    return Math.max(...arr);
}

// 33. فنكشن تعيد أصغر رقم في مصفوفة
function findMin(arr) {
    return Math.min(...arr);
}

// 34. فنكشن تحسب عدد مرات تكرار حرف معين في نص
function countChar(str, char) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count++;
        }
    }
    return count;
}

// 35. فنكشن تحول النص إلى مصفوفة كلمات
function splitToWords(str) {
    return str.split(" ");
}

// 36. فنكشن تتحقق إذا كانت المصفوفة تحتوي على رقم سالب
function hasNegative(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            return true;
        }
    }
    return false;
}

// 37. فنكشن تعيد مصفوفة تحتوي على أطوال الكلمات في مصفوفة نصوص
function wordsLengths(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i].length);
    }
    return result;
}

// 38. فنكشن تحول مصفوفة من الأرقام إلى نصوص
function numsToStrings(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(String(arr[i]));
    }
    return result;
}

// 39. فنكشن تعيد النص مكرر n من المرات
function repeatStr(str, n) {
    return str.repeat(n);
}

// 40. فنكشن تحذف العنصر الأخير من المصفوفة وتعيد مصفوفة جديدة
function removeLast(arr) {
    let newArr = arr.slice();
    newArr.pop();
    return newArr;
}

// 41. Factorial - فنكشن تحسب مضروب الرقم
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) result *= i;
    return result;
}

// 42. فنكشن تولد رقم عشوائي بين 1 و 10
function randomTen() {
    return Math.floor(Math.random() * 10) + 1;
}

// 43. فنكشن تتحقق إذا كان النص ينتهي بحرف معين
function endsWith(str, char) {
    return str.endsWith(char);
}

// 44. فنكشن تحسب عدد حروف العلة (a,e,i,o,u)
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";
    for (let c of str) if (vowels.includes(c)) count++;
    return count;
}

// 45. فنكشن تحذف العناصر المكررة من المصفوفة
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// 46. فنكشن ترتب المصفوفة تصاعدياً
function sortAsc(arr) {
    return arr.slice().sort((a, b) => a - b);
}

// 47. فنكشن ترتب المصفوفة تنازلياً
function sortDesc(arr) {
    return arr.slice().sort((a, b) => b - a);
}

// 48. Palindrome - فنكشن تتحقق إذا كانت الكلمة تقرأ من الجهتين
function isPalindrome(str) {
    let s = str.toLowerCase();
    return s === s.split("").reverse().join("");
}

// 49. فنكشن تحول أول حرف من كل كلمة إلى حرف كبير
function capitalizeWords(str) {
    return str.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
}

// 50. فنكشن تعيد الأرقام المشتركة بين مصفوفتين
function getIntersection(arr1, arr2) {
    return arr1.filter(x => arr2.includes(x));
}

// 51. Binary - فنكشن تحول الرقم إلى نظام ثنائي
function decimalToBinary(n) {
    return n.toString(2);
}

// 52. فنكشن تحسب عدد الكلمات في جملة
function wordCount(str) {
    return str.trim().split(/\s+/).length;
}

// 53. فنكشن تستبدل كلمة بكلمة أخرى في نص
function replaceWord(str, oldW, newW) {
    return str.replaceAll(oldW, newW);
}

// 54. Prime Number - فنكشن تتحقق إذا كان الرقم أولي
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++)
        if (n % i === 0) return false;
    return true;
}

// 55. Objects - فنكشن تعيد أسماء المستخدمين
function getNames(users) {
    return users.map(u => u.name);
}

// 56. فنكشن تحسب العمر بناءً على سنة الميلاد
function calcAge(birthYear) {
    return new Date().getFullYear() - birthYear;
}

// 57. Color Hex - فنكشن تولد لون عشوائي
function randomHexColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

// 58. فنكشن تتحقق إذا كانت المصفوفة مرتبة
function isSorted(arr) {
    for (let i = 1; i < arr.length; i++)
        if (arr[i] < arr[i - 1]) return false;
    return true;
}

// 59. Objects - فنكشن تدمج كائنين
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}

// 60. فنكشن تحسب مجموع أرقام عدد
function sumDigits(n) {
    return n.toString().split("").reduce((a, b) => a + Number(b), 0);
}

// 61. Flatten - فنكشن تحول مصفوفة ثنائية إلى واحدة
function flattenArray(arr) {
    return arr.flat(Infinity);
}

// 62. Promise - فنكشن تنفذ تأخير زمني
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 63. Async/Await - فنكشن تسحب بيانات من API
async function fetchData(url) {
    let res = await fetch(url);
    return res.json();
}

// 64. Query String - تحويل كائن إلى query string
function objectToQueryString(obj) {
    return new URLSearchParams(obj).toString();
}

// 65. Deep Comparison - مقارنة كائنين
function deepEqual(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
}

// 66. فنكشن تعيد الأرقام التي لم تتكرر أبداً
function uniqueOnly(arr) {
    return arr.filter(x => arr.indexOf(x) === arr.lastIndexOf(x));
}

// 67. Chunking - تقسيم المصفوفة
function chunkArray(arr, size) {
    let res = [];
    for (let i = 0; i < arr.length; i += size)
        res.push(arr.slice(i, i + size));
    return res;
}

// 68. فنكشن تحسب الفرق بالأيام بين تاريخين
function daysBetween(d1, d2) {
    return Math.abs((new Date(d2) - new Date(d1)) / (1000 * 60 * 60 * 24));
}

// 69. Debounce
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// 70. camelCase إلى snake_case
function camelToSnake(str) {
    return str.replace(/[A-Z]/g, l => "_" + l.toLowerCase());
}

// 71. فنكشن تعيد أكثر عنصر تكراراً
function mostFrequent(arr) {
    let map = {}, max = 0, res;
    for (let x of arr) {
        map[x] = (map[x] || 0) + 1;
        if (map[x] > max) { max = map[x]; res = x; }
    }
    return res;
}

// 72. فنكشن تخفي رقم البطاقة عدا آخر 4
function maskCard(num) {
    return num.slice(-4).padStart(num.length, "*");
}

// 73. فنكشن تتحقق إذا النص أرقام فقط
function isNumeric(str) {
    return /^\d+$/.test(str);
}

// 74. فنكشن تبدل حالة الأحرف
function swapCase(str) {
    return [...str].map(c =>
        c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()
    ).join("");
}

// 75. Simple Interest
function simpleInterest(p, r, t) {
    return (p * r * t) / 100;
}

// 76. Keys
function getKeys(obj) {
    return Object.keys(obj);
}

// 77. Values
function getValues(obj) {
    return Object.values(obj);
}

// 78. تحويل مصفوفة إلى كائن
function arrayToObject(arr) {
    let obj = {};
    arr.forEach((v, i) => obj[i] = v);
    return obj;
}

// 79. Fibonacci
function fibonacci(n) {
    let arr = [0, 1];
    for (let i = 2; i < n; i++)
        arr.push(arr[i - 1] + arr[i - 2]);
    return arr.slice(0, n);
}

// 80. Perfect Square
function isPerfectSquare(n) {
    return Number.isInteger(Math.sqrt(n));
}

// 81. Compact - حذف falsy values
function compact(arr) {
    return arr.filter(Boolean);
}

// 82. الفرق بين مصفوفتين
function arrayDiff(arr1, arr2) {
    return arr1.filter(x => !arr2.includes(x));
}

// 83. تحويل الوقت 12h → 24h
function timeConvert12to24(time) {
    let [t, m] = time.split(" ");
    let [h, min] = t.split(":");
    if (m === "PM" && h !== "12") h++;
    if (m === "AM" && h === "12") h = "00";
    return `${h}:${min}`;
}

// 84. الأيام المتبقية لنهاية السنة
function daysUntilYearEnd() {
    let now = new Date();
    let end = new Date(now.getFullYear(), 11, 31);
    return Math.ceil((end - now) / (1000 * 60 * 60 * 24));
}

// 85. أصغر رقم موجب مفقود
function firstMissingPositive(arr) {
    let s = new Set(arr);
    let i = 1;
    while (s.has(i)) i++;
    return i;
}

// 86. تكرار الكلمات
function wordFrequency(str) {
    let map = {};
    str.split(" ").forEach(w => map[w] = (map[w] || 0) + 1);
    return map;
}

// 87. Shuffle
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

// 88. Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// 89. CSV
function toCSV(data) {
    let keys = Object.keys(data[0]);
    return [
        keys.join(","),
        ...data.map(o => keys.map(k => o[k]).join(","))
    ].join("\n");
}

// 90. تنسيق رقم بفواصل
function formatNumber(n) {
    return n.toLocaleString();
}

// 91. أرقام عشوائية غير مكررة
function uniqueRandoms(count, min, max) {
    let set = new Set();
    while (set.size < count)
        set.add(Math.floor(Math.random() * (max - min + 1)) + min);
    return [...set];
}

// 92. Leap Year
function isLeapYear(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

// 93. اسم اليوم
function getDayName(date) {
    return new Date(date).toLocaleDateString("en-US", { weekday: "long" });
}

// 94. Truncate
function truncate(str, limit) {
    return str.length > limit ? str.slice(0, limit) + "..." : str;
}

// 95. Distance
function distance(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
}

// 96. أكثر حرف تكراراً
function maxChar(str) {
    let map = {}, max = 0, res;
    for (let c of str) {
        map[c] = (map[c] || 0) + 1;
        if (map[c] > max) { max = map[c]; res = c; }
    }
    return res;
}

// 97. هل تحتوي مصفوفة فرعية
function hasSubArray(arr) {
    return arr.some(Array.isArray);
}

// 98. مجموع الأرقام الفردية
function sumOdds(arr) {
    return arr.filter(x => x % 2 !== 0).reduce((a, b) => a + b, 0);
}

// 99. URL Slug
function toSlug(str) {
    return str.toLowerCase().trim().replace(/\s+/g, "-");
}

// 100. UUID بسيط
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

