function productExceptSelf(arr) {
  const n = arr.length;
  let result = new Array(n).fill(1);

  // prefix
  let left = 1;
  for (let i = 0; i < n; i++) {
    result[i] = left;
    left *= arr[i];
  }

  // suffix
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= right;
    right *= arr[i];
  }

  return result;
}

const arr = [1, 2, 3, 4];

console.log(productExceptSelf(arr));

// time complexity : O(n)

// space complexity :
/*
If interviewer includes output array, then:
 Space = O(n)
If interviewer asks for extra space only, then:
 Space = O(1) (correct answer in most cases)
*/
