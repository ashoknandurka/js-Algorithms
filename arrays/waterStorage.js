// calculate the maximum water storage with given co-ordiantes

function maxWaterStorage(arr) {
  let water = 0;
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let currentWater = Math.min(arr[left], arr[right]) * (right - left); // height * length
    water = Math.max(water, currentWater);
    if (arr[left] > arr[right]) {
      right--;
    } else {
      left++;
    }
  }
  return water;
}

const coordinatesArray = [1, 8, 6, 2, 5, 4, 8, 3, 7];

console.log("maxWaterStorage::", maxWaterStorage(coordinatesArray));

// time complexity : O(n)
// space complexity : O(1)
