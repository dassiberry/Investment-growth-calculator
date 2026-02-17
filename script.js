/*
  Investment Growth Calculator
*/

document.addEventListener("DOMContentLoaded", function () {
    // Get references to HTML elements by their IDs
    const form = document.getElementById("investmentForm");
    const resultBox = document.getElementById("resultBox");
    const resultText = document.getElementById("resultText");

    // Listens for form submission
    form.addEventListener("submit", function (event) {
        // Prevent page refresh
        event.preventDefault();

        // TO DO: calculate the future value of the investment and display the result
        const P = parseFloat(document.getElementById("initialInvestment").value);
        const r = parseFloat(document.getElementById("annualInterestRate").value);
        const retirementYear = parseInt(document.getElementById("retirementYear").value);

        const currentYear = new Date().getFullYear();
        const t = retirementYear - currentYear;

        if (t < 0) {
            alert("Please enter a future year.");
            return;
        }

        const A = P * Math.pow((1 + r / 100), t);
        resultText.textContent = `The future value of the investment when you retire will be $${Math.round(A).toLocaleString()}`;

        resultBox.hidden = false;

        // TIP: You can view the form input values using the console for debugging
        console.log("Form submitted " + resultText.textContent);
    });
});

