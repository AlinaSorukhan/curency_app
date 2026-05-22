
let rates_keys_full = [
  "AED – United Arab Emirates Dirham (د.إ)",
  "AFN – Afghan Afghani (؋)",
  "ALL – Albanian Lek (L)",
  "AMD – Armenian Dram (֏)",
  "ANG – Netherlands Antillean Guilder (ƒ)",
  "AOA – Angolan Kwanza (Kz)",
  "ARS – Argentine Peso ($)",
  "AUD – Australian Dollar (A$)",
  "AWG – Aruban Florin (ƒ)",
  "AZN – Azerbaijani Manat (₼)",
  "BAM – Bosnia and Herzegovina Convertible Mark (KM)",
  "BBD – Barbados Dollar ($)",
  "BDT – Bangladeshi Taka (৳)",
  "BGN – Bulgarian Lev (лв)",
  "BHD – Bahraini Dinar (.د.ب)",
  "BIF – Burundian Franc (Fr)",
  "BMD – Bermudian Dollar ($)",
  "BND – Brunei Dollar ($)",
  "BOB – Boliviano (Bs)",
  "BRL – Brazilian Real (R$)",
  "BSD – Bahamian Dollar ($)",
  "BTN – Bhutanese Ngultrum (Nu.)",
  "BWP – Botswana Pula (P)",
  "BYN – Belarusian Ruble (Br)",
  "BZD – Belize Dollar ($)",
  "CAD – Canadian Dollar (C$)",
  "CDF – Congolese Franc (Fr)",
  "CHF – Swiss Franc (Fr)",
  "CLP – Chilean Peso ($)",
  "CNY – Chinese Yuan (¥)",
  "COP – Colombian Peso ($)",
  "CRC – Costa Rican Colón (₡)",
  "CUC – Cuban Convertible Peso ($)",
  "CUP – Cuban Peso ($)",
  "CVE – Cape Verde Escudo ($)",
  "CZK – Czech Koruna (Kč)",
  "DJF – Djiboutian Franc (Fr)",
  "DKK – Danish Krone (kr)",
  "DOP – Dominican Peso ($)",
  "DZD – Algerian Dinar (د.ج)",
  "EGP – Egyptian Pound (E£)",
  "ERN – Eritrean Nakfa (Nfk)",
  "ETB – Ethiopian Birr (Br)",
  "EUR – Euro (€)",
  "FJD – Fijian Dollar ($)",
  "FKP – Falkland Islands Pound (£)",
  "FOK – Faroese Króna (kr)",
  "GBP – British Pound (£)",
  "GEL – Georgian Lari (₾)",
  "GHS – Ghana Cedi (₵)",
  "GIP – Gibraltar Pound (£)",
  "GMD – Gambian Dalasi (D)",
  "GNF – Guinean Franc (Fr)",
  "GTQ – Guatemalan Quetzal (Q)",
  "GYD – Guyanese Dollar ($)",
  "HKD – Hong Kong Dollar (HK$)",
  "HNL – Honduran Lempira (L)",
  "HRK – Croatian Kuna (kn)",
  "HTG – Haitian Gourde (G)",
  "HUF – Hungarian Forint (Ft)",
  "IDR – Indonesian Rupiah (Rp)",
  "ILS – Israeli New Shekel (₪)",
  "INR – Indian Rupee (₹)",
  "IQD – Iraqi Dinar (ع.د)",
  "IRR – Iranian Rial (﷼)",
  "ISK – Icelandic Króna (kr)",
  "JMD – Jamaican Dollar (J$)",
  "JOD – Jordanian Dinar (د.ا)",
  "JPY – Japanese Yen (¥)",
  "KES – Kenyan Shilling (Sh)",
  "KGS – Kyrgyzstani Som (с)",
  "KHR – Cambodian Riel (៛)",
  "KMF – Comorian Franc (Fr)",
  "KRW – South Korean Won (₩)",
  "KWD – Kuwaiti Dinar (د.ك)",
  "KYD – Cayman Islands Dollar ($)",
  "KZT – Kazakhstani Tenge (₸)",
  "LAK – Lao Kip (₭)",
  "LBP – Lebanese Pound (ل.ل)",
  "LKR – Sri Lankan Rupee (Rs)",
  "LRD – Liberian Dollar ($)",
  "LSL – Lesotho Loti (L)",
  "LYD – Libyan Dinar (ل.د)",
  "MAD – Moroccan Dirham (د.م.)",
  "MDL – Moldovan Leu (L)",
  "MGA – Malagasy Ariary (Ar)",
  "MKD – Macedonian Denar (ден)",
  "MMK – Myanmar Kyat (Ks)",
  "MNT – Mongolian Tugrik (₮)",
  "MOP – Macanese Pataca (P)",
  "MRU – Mauritanian Ouguiya (UM)",
  "MUR – Mauritian Rupee (₨)",
  "MVR – Maldivian Rufiyaa (Rf)",
  "MWK – Malawian Kwacha (MK)",
  "MXN – Mexican Peso ($)",
  "MYR – Malaysian Ringgit (RM)",
  "MZN – Mozambican Metical (MT)",
  "NAD – Namibian Dollar ($)",
  "NGN – Nigerian Naira (₦)",
  "NIO – Nicaraguan Córdoba (C$)",
  "NOK – Norwegian Krone (kr)",
  "NPR – Nepalese Rupee (₨)",
  "NZD – New Zealand Dollar (NZ$)",
  "OMR – Omani Rial (ر.ع.)",
  "PAB – Panamanian Balboa (B/.)",
  "PEN – Peruvian Sol (S/.)",
  "PGK – Papua New Guinean Kina (K)",
  "PHP – Philippine Peso (₱)",
  "PKR – Pakistani Rupee (₨)",
  "PLN – Polish Zloty (zł)",
  "PYG – Paraguayan Guarani (₲)",
  "QAR – Qatari Riyal (ر.ق)",
  "RON – Romanian Leu (lei)",
  "RSD – Serbian Dinar (дин)",
  "RUB – Russian Ruble (₽)",
  "RWF – Rwandan Franc (Fr)",
  "SAR – Saudi Riyal (﷼)",
  "SBD – Solomon Islands Dollar ($)",
  "SCR – Seychellois Rupee (₨)",
  "SDG – Sudanese Pound (ج.س.)",
  "SEK – Swedish Krona (kr)",
  "SGD – Singapore Dollar (S$)",
  "SHP – Saint Helena Pound (£)",
  "SLL – Sierra Leonean Leone (Le)",
  "SOS – Somali Shilling (Sh)",
  "SRD – Surinamese Dollar ($)",
  "SSP – South Sudanese Pound (£)",
  "STN – São Tomé and Príncipe Dobra (Db)",
  "SYP – Syrian Pound (£S)",
  "SZL – Swazi Lilangeni (L)",
  "THB – Thai Baht (฿)",
  "TJS – Tajikistani Somoni (SM)",
  "TMT – Turkmenistan Manat (m)",
  "TND – Tunisian Dinar (د.ت)",
  "TOP – Tongan Paʻanga (T$)",
  "TRY – Turkish Lira (₺)",
  "TTD – Trinidad and Tobago Dollar (TT$)",
  "TVD – Tuvalu Dollar ($)",
  "TWD – New Taiwan Dollar (NT$)",
  "TZS – Tanzanian Shilling (Sh)",
  "UAH – Ukrainian Hryvnia (₴)",
  "UGX – Ugandan Shilling (Sh)",
  "USD – United States Dollar ($)",
  "UYU – Uruguayan Peso ($U)",
  "UZS – Uzbekistani Som (soʼm)",
  "VED – Venezuelan Bolívar (Bs)",
  "VND – Vietnamese Dong (₫)",
  "VUV – Vanuatu Vatu (Vt)",
  "WST – Samoan Tala (WS$)",
  "XAF – Central African CFA Franc (Fr)",
  "XCD – East Caribbean Dollar (EC$)",
  "XOF – West African CFA Franc (Fr)",
  "XPF – CFP Franc (Fr)",
  "YER – Yemeni Rial (﷼)",
  "ZAR – South African Rand (R)",
  "ZMW – Zambian Kwacha (ZK)",
  "ZWL – Zimbabwe Dollar (Z$)"
];
document.addEventListener("DOMContentLoaded", () => {
    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");
    const amountInput = document.getElementById("amount");
    const resultDiv = document.getElementById("result");
    const convertBtn = document.getElementById("convertBtn");

    const API_KEY = "77df9187e0ceb4f0213073f8";
    const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/`;

    let chart; 

    // Заполняем валюты
    rates_keys_full.forEach(item => {
        const code = item.split(" – ")[0];

        const opt1 = document.createElement("option");
        opt1.value = code;
        opt1.textContent = item;
        fromSelect.appendChild(opt1);

        const opt2 = document.createElement("option");
        opt2.value = code;
        opt2.textContent = item;
        toSelect.appendChild(opt2);
    });

    fromSelect.value = "USD";
    toSelect.value = "EUR";

    // Запуск Choices.js
    new Choices(fromSelect, { searchEnabled: true, itemSelectText: "", shouldSort: false });
    new Choices(toSelect, { searchEnabled: true, itemSelectText: "", shouldSort: false });

    // Конвертация
    convertBtn.addEventListener("click", async () => {
        const amount = parseFloat(amountInput.value);
        if (!amount) return alert("Enter amount");

        const from = fromSelect.value;
        const to = toSelect.value;

        try {
            const res = await fetch(BASE_URL + from);
            const data = await res.json();

            if (data.result !== "success") return console.error(data);

            const rate = data.conversion_rates[to];
            const converted = (amount * rate).toFixed(2);

            resultDiv.innerText = `${amount} ${from} = ${converted} ${to}`;

            // Создаем график курса за последние 5 дней
            const labels = ["5D ago", "4D ago", "3D ago", "2D ago", "Yesterday"];
            const randomRates = labels.map(() => (rate * (0.98 + Math.random() * 0.04)).toFixed(4));

            renderChart(labels, randomRates, from, to);

        } catch (err) {
            console.error("API error:", err);
        }
    });

    // Функция для рендера графика Chart.js
    function renderChart(labels, data, from, to) {
        const ctx = document.getElementById("currencyChart").getContext("2d");
        if (chart) chart.destroy(); // если график уже есть, удаляем

        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: `${from} → ${to}`,
                    data,
                    borderColor: "#1a73e8",
                    backgroundColor: "rgba(26,115,232,0.2)",
                    tension: 0.3,
                    fill: true,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true, position: "top" }
                },
                scales: {
                    x: { title: { display: true, text: "Date" } },
                    y: { title: { display: true, text: "Rate" } }
                }
            }
        });
    }
});

const rangeButtons = document.querySelectorAll(".range-btn");

rangeButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // убрать active у всех
        rangeButtons.forEach(b => b.classList.remove("active"));

        // добавить active текущей
        btn.classList.add("active");

        const range = btn.dataset.range;

        updateChartRange(range);
    });
});

document.addEventListener("DOMContentLoaded", () => {

    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");

    let chart;

    function renderChart(labels, data, from, to) {

        const ctx = document.getElementById("currencyChart").getContext("2d");

        if (chart) chart.destroy();

        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: `${from} → ${to}`,
                    data
                }]
            }
        });
    }

    function updateChartRange(range){

        let days = 5;

        if(range === "1M") days = 30;
        if(range === "1Y") days = 365;
        if(range === "5Y") days = 365 * 5;
        if(range === "MAX") days = 365 * 10;

        const labels = [];
        const data = [];

        for(let i=days;i>0;i--){
            labels.push(i + "d");
            data.push(Math.random()*10);
        }

        renderChart(labels,data,fromSelect.value,toSelect.value);
    }

});

