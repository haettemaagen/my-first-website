// Hent elementer fra HTML
const countDisplay = document.getElementById('count');
const incrementBtn = document.getElementById('incrementBtn');
const resetBtn = document.getElementById('resetBtn');

// Initialiser tæller
let count = 0;

// Funktion til at opdatere tællervisningen
function updateDisplay() {
    countDisplay.textContent = count;
}

// Event listener for increment knappen
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
    console.log('Tæller øget til:', count);
});

// Event listener for reset knappen
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
    console.log('Tæller nulstillet');
});

// Velkomstbesked i konsollen
console.log('Velkommen! Hjemmesiden er loadet succesfuldt.');
