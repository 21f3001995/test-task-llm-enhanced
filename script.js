const salesData = [];
const currencyRates = {};

async function fetchData() {
    const salesResponse = await fetch('data.csv');
    const salesText = await salesResponse.text();
    const salesRows = salesText.split('\n').slice(1);
    salesRows.forEach(row => {
        const [product, sales] = row.split(',');
        salesData.push({ product, sales: parseFloat(sales) });
    });

    const ratesResponse = await fetch('rates.json');
    currencyRates = await ratesResponse.json();

    updateProductSales();
}

function updateProductSales(region = 'all') {
    const tbody = document.querySelector('#product-sales tbody');
    tbody.innerHTML = '';
    let totalSales = 0;

    salesData.forEach(({ product, sales }) => {
        if (region === 'all' || product.startsWith(region)) {
            const row = document.createElement('tr');
            row.innerHTML = `<td>${product}</td><td>${sales}</td>`;
            tbody.appendChild(row);
            totalSales += sales;
        }
    });

    updateTotalSales(totalSales);
}

function updateTotalSales(total) {
    const currency = document.querySelector('#currency-picker').value;
    const convertedTotal = total * currencyRates[currency];
    document.getElementById('total-sales').innerText = convertedTotal.toFixed(2);
}

document.getElementById('currency-picker').addEventListener('change', updateTotalSales);

document.getElementById('region-filter').addEventListener('change', (event) => {
    updateProductSales(event.target.value);
});

async function loadMarkdown() {
    const response = await fetch('input.md');
    const markdownText = await response.text();
    document.getElementById('markdown-output').innerHTML = marked(markdownText);
}

fetchData();
loadMarkdown();