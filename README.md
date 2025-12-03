# Insertion Sort (JavaScript)

This project implements the **Insertion Sort** algorithm in JavaScript.  
Insertion sort works the same way we sort playing cards in our hands:  
each new value is inserted into the correct position within the already-sorted part of the array.

## How It Works

- At each step `i`, only the first **i-1** elements are considered sorted.
- The element `arr[i]` is picked and inserted into its correct position within the range `0` to `i-1`.

## Code

```javascript
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key;
  }
  return arr;
}
```
