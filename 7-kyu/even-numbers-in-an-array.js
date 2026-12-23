// Even numbers in an array
// 7 Kyu
// https://www.codewars.com/kata/5a431c0de1ce0ec33a00000c/train/javascript

function evenNumbers(array, number) {
  let newArr = []
  let counter = 0
  array = array.filter(x => x%2 === 0)
  
  while (counter < number) {
    newArr.unshift(array.pop())
    counter++
  }
  
  return newArr
}