const form = document.querySelector("#fizzbuzz-form");
const limitInput = document.querySelector("#limit");
const results = document.querySelector("#results");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const limit = Number(limitInput.value);
    const items = document.createDocumentFragment();

    for (let i = 1; i <= limit; i++) { // We declare i as 1, then loop until it is greater than limit. The i++ clause increments it by 1 each time, so entering 10 displays results for numbers 1-10 on the page.
        const item = document.createElement("li");

        if (i % 3 === 0 && i % 5 === 0) { // If the current number is divisible by 3 and 5 then display FizzBuzz.
            item.textContent = "FizzBuzz";
        } else if (i % 3 === 0) { // checks whether the variable i is evenly divisible by 3 (meaning it is a multiple of 3).
            item.textContent = "Fizz";
        } else if (i % 5 === 0) { // checks whether the variable i is evenly divisible by 5 (meaning it is a multiple of 5).
            item.textContent = "Buzz";
        } else {
            item.textContent = i;
        }

        items.appendChild(item);
    }

    results.replaceChildren(items);
});