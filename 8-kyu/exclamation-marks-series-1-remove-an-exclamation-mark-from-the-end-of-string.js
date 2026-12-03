// Exclamation marks series #1: Remove an exclamation mark from the end of string
// 8 Kyu
// https://www.codewars.com/kata/57fae964d80daa229d000126/train/javascript

function remove (string) {
  if (string[string.length - 1] === '!') {
    string = string.split('')
    string.pop()
    return string.join('')
  }
  return string
}