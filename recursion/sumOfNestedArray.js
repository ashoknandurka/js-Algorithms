let arr = [1, [2, 3], [4, [5]]];

function sumArray(arr) {
  let sum = 0;

  for (let element of arr) {
    if (Array.isArray(element)) {
      sum += sumArray(element);
    } else {
      sum += element;
    }
  }

  return sum;
}

console.log(sumArray(arr)); //15

// Time Complexity: O(n)
// Space Complexity: O(d), where d is the maximum nesting depth (recursion stack).

/* 
=> Space Complexity: O(d) ?
Every time sumArray() calls itself, JavaScript creates a new function execution context.

Each execution context maintains its own:
- Local variable sum.
- Function arguments (arr).
- Current execution position.

*/
