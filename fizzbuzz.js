let answer = parseInt(prompt("Please enter the number you would like to FizzBuzz up to: ")) //  should create a little popup box that asks the user for a number.

for (let i = 1; i <= answer; i++) { //  We declare a variable i and assign it 1: the initial value of the variable i in our loop. The second clause, i <= answer is our condition. We want to loop until i is greater than answer. The third clause, i++, tells our loop to increment i by 1 every iteration. As a result, if the user inputs 10, this loop would print numbers 1 - 10 to the console.
    if (i % 3 === 0) { // checks whether the variable i is evenly divisible by 3 (meaning it is a multiple of 3).
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz"); 
    } else {
        console.log(i);
    }
}