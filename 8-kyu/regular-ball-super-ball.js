// Regular Ball Super Ball
// 8 Kyu
// https://www.codewars.com/kata/53f0f358b9cb376eca001079/train/javascript

var Ball = function(ballType) {
  !ballType ? this.ballType = "regular" : this.ballType = "super"
};