const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const result = document.getElementById("result");
const amountInput = document.getElementById("amount");
const convertBtn = document.getElementById("convert-btn");

const API_URL = "https://api.exchangerate-api.com/v4/latest/USD";

async function loadCurrencies(){
    try{
        const res = await fetch(API_URL);
        const data = await res.json();

        const currencies  = Object.keys(data.rates);

        currencies.forEach((cur) => {
            const option1 = document.createElement("option");
            const option2 = document.createElement("option");

            option1.value = option2.value = cur;
            option1.textContent = option2.textContent = cur;

            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);
        });

        fromCurrency.value = "USD";
        toCurrency.value = "INR";       
    }
    catch(error){
        result.innerText = "Failed to load currencies.";
    }
}
loadCurrencies();

convertBtn.addEventListener("click", async() => {
    const amount = parseFloat(amountInput.value);
    if(isNaN(amount) || amount<= 0){
        result.innerText = "Enter a valid amount!";
        return;
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;

    try{
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();

        const rate = data.rates[to];
        const converted = (amount * rate).toFixed(2);

        result.innerHTML = `
            <p>${amount} ${from} = </p>
            <h2>${converted} ${to}</h2>
        `;
    }
    catch(error){
        result.innerText = "Error fetching exchange rate.";
    }
});
