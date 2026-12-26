// USD => CNY
// 8 Kyu
// https://www.codewars.com/kata/5977618080ef220766000022/train/javascript

function usdcny(usd) {
  let value = usd * 6.75
  return `${value.toFixed(2)} Chinese Yuan`
}