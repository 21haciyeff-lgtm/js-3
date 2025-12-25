let arr = [7, 3, 5, 9, 2, 12];
let newArr = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < 5) {
    newArr.push(arr[i]);
  }

  if (arr[i] > 5) {
    newArr.unshift(arr[i]);
  }
}

console.log(newArr);