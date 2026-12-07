const original = {
  name: "Auto Cover",
  details: {
    premium: 500,
  },
};
const shallow = { ...original };

shallow.name = "Home Cover";
shallow.details.premium = 900;

console.log(original.name); // Auto Cover
console.log(original.details.premium); //900

/*
name is a primitive value. The copied object has its own property.

Therefore:
- original.name remains "Auto Cover".
- shallow.name becomes "Home Cover".

details is a nested object, and both objects reference the same nested object.

Therefore, changing its premium property affects both objects.
*/

// Deep Copy
// Use structuredClone() to create an independent copy of nested objects.
// => structuredClone() is a built-in JavaScript method used to create a deep copy of an object or array,

const original2 = {
  name: "Auto Cover",
  details: {
    premium: 500,
  },
};

const deep = structuredClone(original);

deep.name = "Home Cover";
deep.details.premium = 900;

console.log(original2.name); // Auto Cover
console.log(original2.details.premium); // 500
