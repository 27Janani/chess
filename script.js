function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    let height = parseFloat(document.getElementById('height').value);
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;

    const resultDiv = document.getElementById('result');
    const tipsDiv = document.getElementById('tips');

    // Clear old results
    resultDiv.innerHTML = '';
    tipsDiv.innerHTML = '';