// Problem 01:==============================================================>>
function reverseSrting(sentence) {
  let reverse = '';
  for (let i = sentence.length - 1; i >= 0; i--) {
    reverse += sentence[i];
  }
  return reverse;
}

// console.log(reverseSrting('hellow'));

// Problem 02:==============================================================>>
function vowelStringCounter(vowelString) {
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  let count = 0;
  for (let character of vowelString.toLowerCase()) {
    if (vowels.has(character)) {
      count++;
    }
  }
  return count;
}
// console.log(vowelStringCounter('programming'));

// Problem 03:==============================================================>>
function isPalindrome(sentence) {
  const normalText = sentence.toLowerCase();
  let reverse = '';
  for (let i = normalText.length - 1; i >= 0; i--) {
    reverse += normalText[i];
  }
  return normalText === reverse;
}
// console.log(isPalindrome('madam'));

// Problem 04:==============================================================>>

function maxNumberFinder(numbers) {
  if (numbers.length == 0) return 'Empty Numbers Array';
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}
// const numberArray = [14, 25, 7, 3, 45, 9];
// console.log(maxNumberFinder(numberArray));

// Problem 05:==============================================================>>
function removeDuplicateNumber(numbers) {
  if (numbers.length == 0) return 'Empty Numbers ';
  let result = [numbers[0]];
  for (let i = 1; i < numbers.length; i++) {
    if (!result.includes(numbers[i])) {
      result.push(numbers[i]);
    }
  }
  return result;
}

// const dupplicateNumbersArray = [25, 22, 23, 25, 28, 26];
// console.log(removeDuplicateNumber(dupplicateNumbersArray));

// Problem 06:==============================================================>>
function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

// const sumNumbers = [5, 10, 15, 20];
// console.log(sumArray(sumNumbers));

// Problem 07:==============================================================>>
function evenNumberFinder(numbers) {
  const result = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      result.push(numbers[i]);
    }
  }

  return result;
}
// const numbersArray = [1, 2, 3, 4, 5, 6, 25, 22];
// console.log(evenNumberFinder(numbersArray));

// Problem 08:==============================================================>>
function capitalizeWords(inputWord) {
  const words = inputWord.split(' ');
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > 0) {
      words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
  }
  return words.join(' ');
}

// const word = 'hanif sikder';
// console.log(capitalizeWords(word));

// Problem 09:==============================================================>>

function factorialFinder(number) {
  if (number < 0) return 'Invalid input';
  if (number === 0 || number === 1) return 1;

  let result = 1;
  for (let i = 2; i <= number; i++) {
    result *= i;
  }

  return result;
}

console.log(factorialFinder(5));

// Problem 10:==============================================================>>
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('PingPong');
    } else if (i % 3 === 0) {
      console.log('Ping');
    } else if (i % 5 === 0) {
      console.log('Pong');
    } else {
      console.log(i)
    }
  }
}

pingPong();

