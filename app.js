const generateButton = document.getElementById('generateButton');
const resetButton = document.getElementById('resetButton');
const spellArea = document.getElementById('spellArea');
const ingredientsList = document.getElementById('ingredientsList');

const defaultText = 'Your spell will appear here...';
const defaultBgColor = '#2e1065';
let countdownInterval = null;

// Helper function to generate a random RGB color
function getRandomColor() {
    const r = Math.floor(Math.random() * 200);
    const g = Math.floor(Math.random() * 200);
    const b = Math.floor(Math.random() * 200);
    return `rgb(${r}, ${g}, ${b})`;
}

// Generate Spell with 3-second countdown
generateButton.addEventListener('click', () => {
    clearInterval(countdownInterval);
    generateButton.disabled = true;

    let count = 3;
    spellArea.textContent = `Casting spell in ${count}...`;

    countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            spellArea.textContent = `Casting spell in ${count}...`;
        } else {
            clearInterval(countdownInterval);

            // Select a random ingredient from the list
            const ingredients = ingredientsList.getElementsByTagName('li');
            const randomIndex = Math.floor(Math.random() * ingredients.length);
            const chosenIngredient = ingredients[randomIndex].textContent;

            // Update spellArea text and background color
            spellArea.textContent = `You cast a spell with ${chosenIngredient}!`;
            spellArea.style.backgroundColor = getRandomColor();

            generateButton.disabled = false;
        }
    }, 1000);
});

// Reset spellArea back to its default state
resetButton.addEventListener('click', () => {
    clearInterval(countdownInterval);
    generateButton.disabled = false;
    spellArea.textContent = defaultText;
    spellArea.style.backgroundColor = defaultBgColor;
});