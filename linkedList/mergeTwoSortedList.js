class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

function mergeTwoLists(list1, list2) {
  let dummy = new Node(0);
  let current = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.value <= list2.value) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  // Attach remaining nodes
  current.next = list1 || list2;

  return dummy.next;
}

// Create first linked list
const list1 = new Node(1);
list1.next = new Node(2);
list1.next.next = new Node(4);

// Create second linked list
const list2 = new Node(1);
list2.next = new Node(3);
list2.next.next = new Node(4);

// Merge lists
const mergedHead = mergeTwoLists(list1, list2);

// Print merged list
let temp = mergedHead;

while (temp !== null) {
  console.log(temp.value);
  temp = temp.next;
}

/*
Complexity:
- Time: O(n + m) — traverse both lists.
- Space: O(1) — reuse existing nodes.
*/
