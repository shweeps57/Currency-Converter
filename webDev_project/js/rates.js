
const ratesTable = document.getElementById("rates-table");

// Currency information
const currencies = [
    { code: "USD", name: "US Dollar", flag: "🇺🇸" },
    { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
    { code: "EUR", name: "Euro", flag: "🇪🇺" },
    { code: "GBP", name: "British Pound", flag: "🇬🇧" },
    { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
    { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" }
];

// Load exchange rates
async function loadPopularRates() {

    try {

        const response = await fetch(
            "https://api.frankfurter.dev/v2/rates?base=USD&quotes=INR,EUR,GBP,JPY,CAD"
        );

        if (!response.ok) {
            throw new Error("Unable to load exchange rates");
        }

        const rates = await response.json();

        ratesTable.innerHTML = "";

        // Display each currency
        currencies.forEach(function(currency) {

            const row = document.createElement("tr");

            const currencyCell = document.createElement("td");
            const rateCell = document.createElement("td");

            currencyCell.classList.add("currency-name");

            currencyCell.textContent =
                `${currency.flag}  ${currency.name} (${currency.code})`;

            // USD is the base currency
            if (currency.code === "USD") {

                rateCell.textContent = "1.00";
                row.classList.add("base-currency");

            }
            else {

                const rateData = rates.find(function(item) {
                    return item.quote === currency.code;
                });

                rateCell.textContent = rateData
                    ? rateData.rate.toFixed(4)
                    : "Unavailable";

            }

            row.appendChild(currencyCell);
            row.appendChild(rateCell);

            ratesTable.appendChild(row);

        });

    }
    catch (error) {

        ratesTable.innerHTML =
            "<tr><td colspan='2'>Unable to load exchange rates.</td></tr>";

        console.log(error);

    }

}

// Load rates when page opens
loadPopularRates();
