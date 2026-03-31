function ThreeSum(arr) {
  const nums = arr.sort((a, b) => a - b);
  const results = [];
  for (let i = 0; i < nums.length - 2; i++) {
    let left = i + 1;
    let right = nums.length - 1;
    if (i > 0 && nums[i] === nums[i - 1]) continue; // to remove duplicates
    while (left < right) {
      let sum = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        results.push([nums[i], nums[left], nums[right]]);

        while (nums[left] === nums[left + 1]) left++; // to remove duplicates
        while (nums[right] === nums[right - 1]) right--; // to remove duplicates

        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return results;
}

const arr = [-1, 0, 1, 2, -1, -4];
console.log(ThreeSum(arr));

// time complexity : o(n2)
// space complexity : o(n2)
