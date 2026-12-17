// Love vs friendship
// 8 Kyu
// https://www.codewars.com/kata/59706036f6e5d1e22d000016/train/javascript

function wordsToMarks(string){
  let total = 0
  string.split('').forEach(x => {
    total += x.charCodeAt(0) - 96
  })
  return total
}