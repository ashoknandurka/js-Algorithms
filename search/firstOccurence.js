//write a program to Find the first occurrence of 2.
// const arr = [1, 2, 2, 2, 3, 4, 5];

function findFirstOccurence(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      result = mid; // store index
      right = mid - 1; // search left half
    } else if (arr[mid] < target) {
      left = mid + 1; // search right half
    } else {
      right = mid - 1; // search lef half
    }
  }
  return result;
}

const arr = [1, 2, 2, 2, 3, 4, 5];

console.log(findFirstOccurence(arr, 2));
