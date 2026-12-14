// Remove exclamation marks
// 8 kyu
// https://www.codewars.com/kata/57a0885cbb9944e24c00008e/train/javascript

function removeExclamationMarks(s) {
  let arr = []
  s.split('').forEach(x => {
    if (x !== '!') {
      arr.push(x)
    }
  })
  return arr.join('')
}