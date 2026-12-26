// we consider 1st element as in sorted order and rest as unsorted element
// we take each element and compare with left sorted elements and keep this element in correct position in left sorted elements
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let numberToInsert = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > numberToInsert) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = numberToInsert;
  }
}

const arr = [8, 20, -2, 4, -6];
insertionSort(arr);
console.log("insertionSort of arr::", arr); //[ -6, -2, 4, 8, 20 ]

//Big-O = O(n^2)

/*
example 
Iteration 2:
- i = 2
- numberToInsert = -2
- j = 1

First while iteration
Shift 20 one position right:
arr[j + 1] = arr[j]
Array becomes: [8, 20, 20, 4, -6]

Second while iteration
j-- → j = 0
Comparison 8 > -2 (true)
Shift 8 one position right:
arr[j + 1] = arr[j]
Array becomes: [8, 8, 20, 4, -6]

Third while iteration
j-- → j = -1
Condition: j >= 0 → -1 >= 0 → false
The while loop stops.
Now execute:
arr[j + 1] = numberToInsert
arr[0] = -2

Final array
[-2, 8, 20, 4, -6]

*/
