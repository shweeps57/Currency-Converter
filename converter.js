
// Get the HTML elements
const converterForm = document.getElementById("converter-form");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amountInput = document.getElementById("amount");
const swapButton = document.getElementById("swap-button");

const resultText = document.getElementById("conversion-result");
const rateText = document.getElementById("exchange-rate");

// Load saved conversions from Local Storage
let conversions = JSON.parse(localStorage.getItem("conversions")) || [];

// Save conversions to Local Storage
function saveConversions() {
    localStorage.setItem("conversions", JSON.stringify(conversions));
}

// Load available currencies from the API
async function loadCurrencies() {

    try {

        const response = await fetch(
            "https://api.frankfurter.dev/v2/currencies"
        );

        if (!response.ok) {
            throw new Error("Unable to load currencies");
        }

        const currencies = await response.json();

        // Keep actual currencies, excluding metals and crypto
        const availableCurrencies = currencies.filter(function(currency) {
            return currency.type === "currency";
        });

        // Add currencies to both dropdowns
        availableCurrencies.forEach(function(currency) {

            const option1 = document.createElement("option");
            const option2 = document.createElement("option");

            option1.value = currency.iso_code;
            option1.textContent =
                `${currency.iso_code} - ${currency.name}`;

            option2.value = currency.iso_code;
            option2.textContent =
                `${currency.iso_code} - ${currency.name}`;

            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);

        });

        // Set default currencies
        fromCurrency.value = "USD";
        toCurrency.value = "INR";

    }
    catch (error) {

        resultText.textContent = "Could not load currency list.";
        console.log(error);

    }

}

// Load currencies when the page opens
loadCurrencies();

// Class for handling currency conversion
class CurrencyConverter {

    constructor(from, to, amount) {
        this.from = from;
        this.to = to;
        this.amount = amount;
    }

    async getRate() {

        if (this.from === this.to) {
            return {
                rate: 1,
                date: new Date().toISOString().slice(0, 10)
            };
        }

        const url = `https://api.frankfurter.dev/v2/rate/${this.from}/${this.to}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rate.");
        }

        return await response.json();
    }

    async convert() {

        const rateData = await this.getRate();

        const result = this.amount * rateData.rate;

        return {
            rate: rateData.rate,
            result: result,
            rateDate: rateData.date
        };
    }
}

// Handle conversion form submission
converterForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amount = Number(amountInput.value);

    // Validate amount
    if (!Number.isFinite(amount) || amount <= 0) {
        resultText.textContent = "Please enter an amount greater than 0.";
        rateText.textContent = "";
        return;
    }

    resultText.textContent = "Converting...";
    rateText.textContent = "";

    try {

        const converter = new CurrencyConverter(from, to, amount);

        const conversion = await converter.convert();

        const result = conversion.result;

        // Display conversion result
        resultText.textContent =
            `${amount} ${from} = ${result.toFixed(2)} ${to}`;

        rateText.textContent =
            `1 ${from} = ${conversion.rate} ${to} (Rate date: ${conversion.rateDate})`;

        // Create a conversion record
        const record = {
            id: Date.now().toString(),
            from: from,
            to: to,
            amount: amount,
            result: Number(result.toFixed(2)),
            date: new Date().toISOString()
        };

        // Add record to history
        conversions.push(record);

        // Save history
        saveConversions();

    }
    catch (error) {

        resultText.textContent = "Conversion failed. Please try again.";
        rateText.textContent = error.message;

    }

});

// Swap the selected currencies
swapButton.addEventListener("click", function() {

    const temporaryCurrency = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temporaryCurrency;

});
