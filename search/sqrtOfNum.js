function findSquareRoot(num) {
  let low = 0;
  let high = num;
  let result = 0;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    if (mid * mid === num) {
      return mid;
    } else if (mid * mid < num) {
      result = mid; //it might be the integer square root.
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return result;
}

console.log(findSquareRoot(36)); // 6
