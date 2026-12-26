/*
We use Binary Search when we need to find an element or answer efficiently 
by repeatedly dividing a search space into two halves.
*/

//The search space must be sorted or have a property that allows us to
// eliminate half of the remaining possibilities at each step.

function binarySearch(arr, target) {
  let leftIndex = 0;
  let rightIndex = arr.length - 1;

  while (leftIndex <= rightIndex) {
    let middleIndex = Math.floor((leftIndex + rightIndex) / 2);

    if (arr[middleIndex] === target) {
      return middleIndex;
    }
    if (target > arr[middleIndex]) {
      leftIndex = middleIndex + 1;
    } else {
      rightIndex = middleIndex - 1;
    }
  }
  return -1;
}

console.log("binarySearch::", binarySearch([-5, 2, 4, 6, 10], 10)); // 4
console.log("binarySearch::", binarySearch([-5, 2, 4, 6, 10], 6)); // 3
console.log("binarySearch::", binarySearch([-5, 2, 4, 6, 10], 20)); // -1

//Big-O = O(logn)
