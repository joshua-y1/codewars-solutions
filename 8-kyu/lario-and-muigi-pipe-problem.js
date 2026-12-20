// Lario and Muigi Pipe Problem
// 8 Kyu
// https://www.codewars.com/kata/56b29582461215098d00000f/train/javascript

function pipeFix(numbers){
  let arr = []
  for (let i = Math.min(...numbers); i <= Math.max(...numbers); i++) {
      arr.push(i)
  }
  return arr
}