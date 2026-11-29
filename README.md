# Currency Converter

A web-based currency conversion application built using **HTML5, CSS3, and JavaScript**. It allows users to convert between different currencies, view popular exchange rates, and maintain a history of their previous conversions.

## Features

### 1. Currency Converter
- Convert between multiple international currencies.
- Dynamically load available currencies.
- Swap the source and target currencies.
- Fetch exchange rates using an external API.
- Display the converted amount and applicable exchange rate.
- Validate user input to prevent invalid or non-positive amounts.

### 2. Popular Exchange Rates
- View exchange rates for commonly used currencies.
- Compare currencies against the US Dollar (USD).
- Retrieve exchange rate data from the Frankfurter API.

### 3. Conversion History
- Automatically save completed conversions.
- Store conversion details using browser Local Storage.
- Search through previous conversions.
- Filter history by currency.
- Sort conversion records by date.
- Edit previous conversion amounts and recalculate results.
- Delete individual conversion records.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Styling and responsive layout |
| JavaScript | Application logic and interactivity |
| DOM Manipulation | Updating page content dynamically |
| Local Storage | Persisting conversion history |
| Fetch API | Retrieving exchange rate data |
| Async/Await & Promises | Handling asynchronous API requests |
| Frankfurter API | Providing exchange rate data |

## Project Structure

```text
Currency-Converter/
│
├── index.html       # Currency converter page
├── rates.html       # Popular exchange rates page
├── history.html     # Conversion history page
│
├── converter.js     # Currency conversion logic
├── rates.js         # Exchange rate retrieval and display
├── history.js       # History management
├── script.js        # Shared navigation functionality
│
├── style.css        # Application styling
└── README.md        # Project documentation
```

## Getting Started

### Prerequisites
- A modern web browser.
- An internet connection for retrieving exchange rate data.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/shweeps57/Currency-Converter.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Currency-Converter
   ```

3. Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code to run the application locally.

## API Reference

This project uses the **[Frankfurter API](https://frankfurter.dev/)** to retrieve exchange rate information.

The API provides reference exchange rates without requiring an API key.

Example endpoint:

```text
https://api.frankfurter.dev/v2/rate/USD/INR
```

The application uses asynchronous JavaScript operations to fetch and process exchange rate information.

**Note:** Frankfurter provides reference exchange rates rather than real-time trading prices. Rate availability depends on the API's published data.

## Data Storage

Conversion history is stored in the browser's Local Storage.

Each conversion record contains:

- `id` – Unique identifier for the conversion.
- `from` – Source currency.
- `to` – Target currency.
- `amount` – Original amount.
- `result` – Converted amount.
- `date` – Date and time of conversion.

History remains available in the same browser unless its Local Storage data is cleared.

## Deployment

The project can be deployed as a static website using **[Vercel](https://vercel.com/)**.

No backend server or build process is required.

## Author

**Shripad Chekka**

- GitHub: [@shweeps57](https://github.com/shweeps57)
- Website: https://currencyconverter57.vercel.app/

---

*Built as a Web Development Foundations project using HTML, CSS, and JavaScript.*
