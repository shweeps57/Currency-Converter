
// Get HTML elements
const historyTable = document.getElementById("history-table");
const searchInput = document.getElementById("search-history");
const filterCurrency = document.getElementById("filter-currency");
const sortHistory = document.getElementById("sort-history");

// Load saved conversions
let conversions = JSON.parse(localStorage.getItem("conversions")) || [];

// Save updated conversions
function saveConversions() {
    localStorage.setItem("conversions", JSON.stringify(conversions));
}


// Update currency filter using conversion history
function updateCurrencyFilter() {

    const selectedCurrency = filterCurrency.value;

    // Get unique currencies from conversion history
    const currencies = [...new Set(
        conversions.flatMap(function(record) {
            return [record.from, record.to];
        })
    )];

    // Clear existing options
    filterCurrency.innerHTML =
        '<option value="all">All Currencies</option>';

    // Add only currencies found in history
    currencies.sort().forEach(function(currency) {

        const option = document.createElement("option");

        option.value = currency;
        option.textContent = currency;

        filterCurrency.appendChild(option);

    });

    // Preserve the selected filter if it still exists
    if (currencies.includes(selectedCurrency)) {
        filterCurrency.value = selectedCurrency;
    }
    else {
        filterCurrency.value = "all";
    }

}


// Display conversion history
function displayHistory() {

    updateCurrencyFilter();

    historyTable.innerHTML = "";

    let filteredConversions = [...conversions];

    // Search by currency pair
    const searchValue = searchInput.value.toLowerCase();

    filteredConversions = filteredConversions.filter(function(record) {

        const pair = `${record.from} ${record.to}`.toLowerCase();

        return pair.includes(searchValue);

    });

    // Filter by currency
    const selectedCurrency = filterCurrency.value;

    if (selectedCurrency !== "all") {

        filteredConversions = filteredConversions.filter(function(record) {

            return record.from === selectedCurrency ||
                   record.to === selectedCurrency;

        });

    }

    // Sort conversion history
    const sortValue = sortHistory.value;

    if (sortValue === "newest") {

        filteredConversions.sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );

    }
    else if (sortValue === "oldest") {

        filteredConversions.sort((a, b) =>
            new Date(a.date) - new Date(b.date)
        );

    }
    else if (sortValue === "amount-low") {

        filteredConversions.sort((a, b) => a.amount - b.amount);

    }
    else if (sortValue === "amount-high") {

        filteredConversions.sort((a, b) => b.amount - a.amount);

    }

    // Display each record
    if (filteredConversions.length === 0) {

        historyTable.innerHTML =
            `<tr><td colspan="5">No conversion records found.</td></tr>`;

        return;
    }

    filteredConversions.forEach(function(record) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${record.from} → ${record.to}</td>
            <td>${record.amount}</td>
            <td>${record.result.toFixed(2)} ${record.to}</td>
            <td>${new Date(record.date).toLocaleString()}</td>
            <td>
                <button class="edit-button" data-id="${record.id}">
                    Edit
                </button>

                <button class="delete-button" data-id="${record.id}">
                    Delete
                </button>
            </td>
        `;

        historyTable.appendChild(row);

    });

}

// Edit a conversion record
async function editConversion(id) {

    const record = conversions.find(function(item) {
        return item.id === id;
    });

    if (!record) return;

    const newAmount = Number(
        prompt("Enter the new amount:", record.amount)
    );

    if (!Number.isFinite(newAmount) || newAmount <= 0) {
        alert("Please enter a valid amount greater than 0.");
        return;
    }

    try {

        let rate = 1;

        if (record.from !== record.to) {

            const response = await fetch(
                `https://api.frankfurter.dev/v2/rate/${record.from}/${record.to}`
            );

            if (!response.ok) {
                throw new Error("Unable to fetch exchange rate.");
            }

            const data = await response.json();

            rate = data.rate;

        }

        // Update the record
        record.amount = newAmount;
        record.result = Number((newAmount * rate).toFixed(2));
        record.date = new Date().toISOString();

        saveConversions();
        displayHistory();

    }
    catch (error) {

        alert("Could not update conversion: " + error.message);

    }

}

// Delete a conversion record
function deleteConversion(id) {

    const confirmed = confirm("Delete this conversion record?");

    if (!confirmed) return;

    conversions = conversions.filter(function(record) {
        return record.id !== id;
    });

    saveConversions();
    displayHistory();

}

// Handle Edit and Delete button clicks
historyTable.addEventListener("click", function(event) {

    const id = event.target.dataset.id;

    if (!id) return;

    if (event.target.classList.contains("edit-button")) {

        editConversion(id);

    }

    if (event.target.classList.contains("delete-button")) {

        deleteConversion(id);

    }

});

// Search, filter and sort event listeners
searchInput.addEventListener("input", displayHistory);

filterCurrency.addEventListener("change", displayHistory);

sortHistory.addEventListener("change", displayHistory);

// Display history when the page loads
displayHistory();
