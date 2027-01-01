// Exclamation marks series #11: Replace all vowel to exclamation mark in the sentence
// 8 Kyu 
// https://www.codewars.com/kata/57fb09ef2b5314a8a90001ed/train/javascript

function replace(s) {
  let vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']
  let newArr = []
  s.split('').forEach(x => vowels.includes(x) ? newArr.push('!') : newArr.push(x))
  return newArr.join('');
}