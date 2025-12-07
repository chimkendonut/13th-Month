function calculateThirteenthMonthPay() {
    // 1. Get the values from the input fields
    const basicSalaryInput = document.getElementById('basicSalary').value;
    const monthsWorkedInput = document.getElementById('monthsWorked').value;

    // Convert input strings to numbers
    const basicSalary = parseFloat(basicSalaryInput);
    const monthsWorked = parseInt(monthsWorkedInput);

    // 2. Validate the inputs
    if (isNaN(basicSalary) || basicSalary <= 0) {
        alert("Please enter a valid positive basic salary.");
        return;
    }
    if (isNaN(monthsWorked) || monthsWorked < 1 || monthsWorked > 12) {
        alert("Please enter a valid number of months worked (1 to 12).");
        return;
    }

    // 3. Perform the 13th Month Pay Calculation
    // Formula: (Basic Salary * Months Worked) / 12
    const totalPay = (basicSalary * monthsWorked) / 12;

    // 4. Display the result
    const resultElement = document.getElementById('payAmount');
    
    // Format the number to currency (PHP) with commas
    resultElement.textContent = 'PHP ' + totalPay.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}