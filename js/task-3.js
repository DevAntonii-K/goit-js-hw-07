const input = document.querySelector('#name-input');
let nameOutput = document.querySelector('#name-output');

input.addEventListener('input', changeOutput);

function changeOutput(event) {
    const inputValue = event.target.value.trim();
    if (inputValue.length > 0) {
        nameOutput.innerHTML = inputValue;
    } else {
        nameOutput.innerHTML= 'Anonymous'
    }
}