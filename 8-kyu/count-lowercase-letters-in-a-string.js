// count letters in a string
// 8 kyu 
// https://www.codewars.com/kata/56a946cd7bd95ccab2000055/train/javascript

function lowercaseCount(str){
  return str.split('').filter(x => x !== x.toUpperCase()).length
}