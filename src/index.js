// Create your game here
let app = document.getElementById('app')
let box = document.createElement('td')

app.appendChild(box)
box.id = "parent"
box.style.display = "flex"
box.style.flexWrap = "wrap"
box.style.justifyContent = "center"
box.style.alignItems = "center"

const parent = document.getElementById('parent')

for (let x = 1; x <= 100; x++) {
    const grid = document.createElement('button');
    grid.style.padding = "15px"
    grid.style.margin = "3px"
    grid.textContent = x;
    box.appendChild(grid);
}

let num = Math.floor(Math.random() * (100 + 1));

let choice = Number(prompt('Guess a number between 1-100'));

for (let i = 10; i >= 0; i--) {

    if (i == 0) {
        alert(`You lost! The answer is ${num}.`);

    } else {
        if (choice == num) {
            while (parent.hasChildNodes()) {
                parent.removeChild(parent.firstChild)
            }
            for (let x = 1; x <= 100; x++) {
                const grid = document.createElement('button');
                grid.style.padding = "15px"
                grid.style.margin = "3px"
                grid.textContent = x;
                box.appendChild(grid);
                if (x == choice) {
                    grid.classList.add("true-number");
                }
            }
            alert(`You won! The answer is ${num}.`);
            i = 0;
        } else if (choice > num) {
            while (parent.hasChildNodes()) {
                parent.removeChild(parent.firstChild)
            }
            for (let x = 1; x <= 100; x++) {
                const grid = document.createElement('button');
                grid.style.padding = "15px"
                grid.style.margin = "3px"
                grid.textContent = x;
                box.appendChild(grid);
                if (x >= choice) {
                    grid.classList.add("not-number");
                }
            }
            choice = Number(prompt(`${choice} is more than the number.`))
        } else if (choice < num) {
            while (parent.hasChildNodes()) {
                parent.removeChild(parent.firstChild)
            }
            for (let x = 1; x <= 100; x++) {
                const grid = document.createElement('button');
                grid.style.padding = "15px"
                grid.style.margin = "3px"
                grid.textContent = x;
                box.appendChild(grid);
                if (x <= choice) {
                    grid.classList.add("not-number");
                }
            }
            choice = Number(prompt(`${choice} is less than the number.`))
        }
    }
}

