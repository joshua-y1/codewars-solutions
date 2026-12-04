// Student's final grade
// 8 Kyu
// https://www.codewars.com/kata/5ad0d8356165e63c140014d4/train/javascript

function finalGrade (exam, projects) {
  let grade = 0
  if (exam > 90 || projects > 10) {
    grade = 100
  } else if (exam > 75 && projects > 4) {
    grade = 90
  } else if (exam > 50 && projects > 1) {
    grade = 75
  } else {
    grade = 0
  }
  return grade
}