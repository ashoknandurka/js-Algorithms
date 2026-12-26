/*
1. Problem statement
Koko has several piles of bananas. She has h hours to eat all the bananas.

She can choose how many bananas to eat per hour (k).

Rules:
1. Koko can eat only from one pile per hour.
2. She can eat at most k bananas in an hour.
3. If a pile has fewer than k bananas, she eats the entire pile and waits for the next hour.
4. Find the minimum eating speed k that allows her to finish all bananas within h hours.
*/

function minEatingSpeed(piles, h) {
  let low = 1;
  let high = Math.max(...piles);

  let answer = high;

  // Binary Search
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    let totalHours = 0;
    // Calculate total hours required
    for (let pile of piles) {
      totalHours += Math.ceil(pile / mid);
    }

    // Check if Koko can finish within h hours
    if (totalHours <= h) {
      answer = mid;
      // Try a smaller eating speed
      high = mid - 1;
    } else {
      // Need a higher eating speed
      low = mid + 1;
    }
  }
  return answer;
}

// Example
const piles = [3, 6, 7, 11];
const h = 8;

console.log(minEatingSpeed(piles, h));
