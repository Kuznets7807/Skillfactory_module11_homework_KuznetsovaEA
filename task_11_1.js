/*Задание 1
В прошлом модуле в юните «Циклы» вы выполняли следующее задание:

Дан массив. Нужно вывести в консоль количество чётных и нечётных элементов в массиве. Если в массиве есть нулевой элемент, то он учитывается и выводится отдельно. 

При выполнении задания необходимо учесть, что массив может содержать не только числа, но и знаки, например null и так далее.

На этот раз оформите решение в виде функции: постарайтесь дать этой функции корректное название, вызовите функцию, проанализируйте синтаксис.*/

function getOddEvenOther(){
 let arr = [0, 1, 2, NaN, 4, 5, "6", 7, 8, 9, 10, 'd', null, 'e', true, '3-a'];
 let calculateEven = 0;
 let calculateOdd = 0;
 let calculateOther = 0;
 
 for (let i = 0; i < arr.length; i++){
     if ((arr[i] === 0) || (typeof(arr[i]) != 'number') || (isNaN(arr[i]))) {
        calculateOther++;
     } else {
         if (arr[i] % 2 === 0) {
            calculateEven++;
         } else {
            calculateOdd++;
         }
     }
 }
 
 console.log("Четных " + calculateEven);
 console.log("Нечетных " + calculateOdd);
 console.log("Остальных " + calculateOther);
}
getOddEvenOther();