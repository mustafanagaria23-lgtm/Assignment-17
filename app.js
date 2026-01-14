// ==============================================
// ----------------------------------------
// 1. Print All Elements
// Print all values of the following array.
// ----------------------------------------

var numbers = [10, 20, 30, 40, 50];
for ( var i = 0 ; i < numbers.length ; i++ ) {
    console.log(numbers[i]);
}

// ==============================================

console.log("----------------------");


// =================================================
// -------------------------------------------
// 2. Print Array in Reverse Order
// Print the array from last element to first.
// -------------------------------------------

var colors = ["red", "blue", "green", "yellow"];
for ( var i = colors.length - 1 ; i >= 0 ; i-- ) {
        console.log(colors[i]);
    }

// =================================================

console.log("----------------------");

// ===========================================
// -------------------------------------------
// 3. Find Sum of Array Numbers
// Calculate and print the sum of all numbers.
// -------------------------------------------

var marks = [50, 60, 70, 80];
var sum = 0
for ( var i = 0 ; i < marks.length ; i++ ) {  
    sum += marks[i]
}
console.log(sum);

// ===========================================

console.log("----------------------");

// ========================================================
// --------------------------------------------------------
// 4. Count Total Elements
// Count how many elements exist in the array using a loop.
// --------------------------------------------------------

var fruits = ["apple", "banana", "mango", "orange"];
var count = 0;
for ( var i = 0 ; i < fruits.length ; i++ ) {
    count++
}
console.log(count);

// ========================================================

console.log("----------------------");

// ================================================
// ------------------------------------------------
// 5. Find the Largest Number
// Find and print the largest number in the array.
// ------------------------------------------------

var nums = [45, 22, 89, 14, 77];
var sum = nums[0];
for ( var i = 0 ; i < nums.length ; i++ ) {
    if (nums[i] > sum) sum = nums[i]
}
console.log(sum);

// ================================================

console.log("----------------------");

// ================================================
// ------------------------------------------------
// 6. Find the Smallest Number
// Find and print the Smallest number in the array.
// ------------------------------------------------

var values = [9, 3, 15, 1, 6];
var sum = values[0];
for ( var i = 0 ; i < values.length ; i++ ) {
    if (values[i] < sum) sum = values[i]
}
console.log(sum);

// ================================================

console.log("----------------------");

// =============================================
// ---------------------------------------------
// 7. Count Even Numbers
// Count how many even numbers are in the array.
// ---------------------------------------------

var numbers = [1, 2, 3, 4, 5, 6, 7, 8];
var count = 0;
for ( var i = 0 ; i < numbers.length ; i++ ) {
    if ( numbers[i] % 2 === 0) {
        count += 1
    }
}
console.log(count);

// =============================================

console.log("----------------------");

// ========================================
// --------------------------------------
// 8. Print Only Odd Numbers
// Print only odd numbers from the array.
// --------------------------------------

var nums = [11, 22, 33, 44, 55];
for ( var i = 0 ; i < nums.length ; i++ ) {
    if ( nums[i] % 2 !== 0) {
        console.log(nums[i]);
    }
}

// ========================================

console.log("----------------------");

// =======================================================
// -------------------------------------------------------
// 9. Multiply Each Value by 2
// Create a new array where each value is multiplied by 2.
// -------------------------------------------------------

var numbers = [2, 4, 6, 8];
var NewNums = []
for ( var i = 0 ; i < numbers.length ; i++ ) {
    NewNums.push(numbers[i] * 2)
}
console.log(NewNums);

// =======================================================

console.log("----------------------");

// ======================================================
// ------------------------------------------------------
// 10. Search a Value
// Check whether the value 30 exists in the array or not.
// ------------------------------------------------------

var arr = [10, 20, 30, 40, 50];
var Num = 30
var IsFound = false
for ( var i = 0 ; i < arr.length ; i++ ) {
    if ( arr[i] === Num ) IsFound = true
}

if (IsFound) {console.log("Found", Num);}
else {console.log("Not Found", Num);}

// ======================================================

console.log("----------------------");

// ======================================================================
// ----------------------------------------------------------------------
// 11. Count Pass and Fail Students
// Marks greater than or equal to 50 are considered Pass, otherwise Fail.
// Count total pass and fail students.
// ----------------------------------------------------------------------

var marks = [45, 67, 32, 90, 50, 41];
for ( var i = 0 ; i < marks.length ; i++ ) {
    if (marks[i] >= 50) console.log("Pass" , marks[i]);
    else console.log("Fail" , marks[i]);
}

// ======================================================================

console.log("----------------------");

// ===============================================
// -----------------------------------------------
// 12. Print Index with Value
// Print both index and value of each element.
// -----------------------------------------------

var fruits = ["apple", "banana", "cherry"];
for ( var i = 0 ; i < fruits.length ; i++ ) {
    console.log(i , fruits[i]);
}

// ===============================================

console.log("----------------------");

// ===============================================
// -----------------------------------------------
// 13. Calculate Average
// Calculate and print the average of the numbers.
// -----------------------------------------------

var scores = [80, 70, 90, 100];
var sum = 0;
for ( var i = 0 ; i < scores.length ; i++ ) {
    sum += scores[i]
}
var avg = sum / scores.length
console.log(avg);

// ===============================================

console.log("----------------------");

// ===========================================
// -------------------------------------------
// 14. Print Positive Numbers
// Print only positive numbers from the array.
// -------------------------------------------

var nums = [-5, 10, -3, 7, -1, 8];
for ( var i = 0 ; i < nums.length ; i++ ) {
    if ( nums[i] >= 0) console.log("positive" , nums[i]);
    else console.log("Negative" , nums[i]);
}

// ===========================================

console.log("----------------------");

// ============================================================================
// ----------------------------------------------------------------------------
// 15. Copy an Array
// Create a new array and copy all values from the original array using a loop.
// ----------------------------------------------------------------------------

var original = [1, 2, 3, 4];
var New = []
for ( var i = 0 ; i < original.length ; i++ ) {
    New.push(original[i])
}
console.log(New);

// ============================================================================