// How old will I be in 2099?
// 8 Kyu
// https://www.codewars.com/kata/5761a717780f8950ce001473/train/javascript

function  calculateAge(birthYear, countYear) {  
  let answer = ''
  let difference = countYear - birthYear
  let yr = difference === 1 || difference === -1 ? 'year' : 'years'
  if (difference > 0) {
    answer = `You are ${difference} ${yr} old.`
  } else if (countYear === birthYear) {
    answer = 'You were born this very year!'
  } else if (difference < 0) {
    answer = `You will be born in ${Math.abs(difference)} ${yr}.`
  }
  return answer
}

