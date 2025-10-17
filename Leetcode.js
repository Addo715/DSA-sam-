// Question 1 

/**
 * @return {null|boolean|number|string|Array|Object}
 */
Array.prototype.last = function() {
  // If the array is empty, return -1
  return this.length === 0 ? -1 : this[this.length - 1];
};

/**
 * Examples
 */
const nums1 = [null, {}, 3];
console.log(nums1.last()); // ➞ 3

const nums2 = [];
console.log(nums2.last()); // ➞ -1


// Question 2 
/**
 * @param {number} n
 * @return {Function} counter
 */
var createCounter = function(n) {
  return function() {
    return n++;
  };
};

/** 
 * Examples
 */
const counter = createCounter(10);
console.log(counter()); // ➞ 10
console.log(counter()); // ➞ 11
console.log(counter()); // ➞ 12
