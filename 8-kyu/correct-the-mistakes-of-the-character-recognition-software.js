// Correct the mistakes of the character recognition software
// 8 Kyu
// https://www.codewars.com/kata/577bd026df78c19bca0002c0/train/javascript

function correct(string)
{
  let arr = string.split('')
	for (let i = 0; i < arr.length; i++) {
    if (arr[i] === '5') {
      arr[i] = 'S'
    } else if (arr[i] === '0') {
      arr[i] = 'O'
    } else if (arr[i] === '1') {
      arr[i] = 'I'
    }
  }
  return arr.join('')
}