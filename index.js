function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i]; // The element to be inserted
    let j = i - 1; // Work with elements from 0 to i-1

    // Move elements greater than key to one position ahead
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key; // Insert key in the correct place
  }

  return arr;
}

// Example:
console.log(insertionSort([5, 2, 9, 1, 5, 6]));
