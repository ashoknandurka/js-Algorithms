/*
Problem statement
You have a list of packages with different weights. You need to ship all the packages within days days.
Rules
- Packages must be shipped in their original order.
- You cannot rearrange the packages.
- You cannot exceed the ship's capacity on any day.
- You can ship multiple packages in a day.
- Find the minimum capacity required to ship all packages within the given days.
*/

function shipWithinDays(weights, days) {
  let low = Math.max(...weights);
  let high = weights.reduce((sum, weight) => sum + weight, 0);

  let answer = high;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    let daysRequired = 1;
    let currentWeight = 0;

    // Calculate days required for this capacity
    for (let weight of weights) {
      if (currentWeight + weight > mid) {
        daysRequired++;
        currentWeight = 0;
      }

      currentWeight += weight;
    }

    if (daysRequired <= days) {
      // Valid capacity, try smaller
      answer = mid;
      high = mid - 1;
    } else {
      // Insufficient capacity, try larger
      low = mid + 1;
    }
  }

  return answer;
}

const weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const days = 5;

console.log(shipWithinDays(weights, days)); // 15
