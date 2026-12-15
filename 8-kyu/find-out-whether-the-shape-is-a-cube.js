// Find out whether the shape is a cube
// 8 Kyu
// https://www.codewars.com/kata/58d248c7012397a81800005c/train/javascript

function cubeChecker(volume, side){
  return volume === side ** 3 && volume > 0 && side > 0;
};