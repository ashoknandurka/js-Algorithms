for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}

/* 
4
4
4

=> var has function scope, not block scope.
=> All three callbacks share the same i variable.
=> By the time callbacks execute, the loop has finished and i is 4.
*/

for (let i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}

/* 
1
2
3

=> let creates a new binding for each loop iteration.
=> Each callback remembers its own i value through a closure.
*/

/*
Remember these three points:
1. Both let and var support closures.
2. let is block-scoped; var is function-scoped.
3. The difference becomes particularly important when closures are created inside loops.

*/
