function updateDashboard() {
    fetch("/data")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const connection = document.getElementById("sensorConnection");

if (
    data.last_updated &&
    (Date.now() / 1000 - Number(data.last_updated)) <= 10
) {
    connection.textContent = "🟢 SENSOR CONNECTED";
    connection.style.background = "#dcfce7";
    connection.style.color = "#166534";
}
else {
    connection.textContent = "🔴 SENSOR DISCONNECTED";
    connection.style.background = "#fee2e2";
    connection.style.color = "#991b1b";
}
            document.getElementById("temperature").textContent = data.temperature + " °C";
            const temp = Number(data.temperature);
const tempStatus = document.getElementById("temperatureStatus");

if (temp < 20) {
    tempStatus.textContent = "❄️ Cool";
}
else if (temp < 30) {
    tempStatus.textContent = "🌿 Comfortable";
}
else if (temp < 35) {
    tempStatus.textContent = "☀️ Warm";
}
else {
    tempStatus.textContent = "🔥 Very Hot";
}
            document.getElementById("humidity").textContent = data.humidity + " %";
            const humidity = Number(data.humidity);
const humidityStatus = document.getElementById("humidityStatus");

if (humidity < 30) {
    humidityStatus.textContent = "🏜️ Low Humidity";
}
else if (humidity <= 60) {
    humidityStatus.textContent = "🌿 Comfortable Humidity";
}
else {
    humidityStatus.textContent = "💧 High Humidity";
}
            document.getElementById("air").textContent = data.air_quality;
            const status = document.getElementById("hotspotStatus");
const message = document.getElementById("hotspotMessage");
const panel = document.querySelector(".status-section");

if (Number(data.temperature) >= 35) {
    status.textContent = "🚨 CRITICAL HOTSPOT";
    message.textContent = "Dangerously high temperature detected!";
    panel.style.background = "#fee2e2";
    panel.style.borderColor = "#ef4444";
}
else if (Number(data.temperature) >= 30) {
    status.textContent = "⚠️ HIGH TEMPERATURE";
    message.textContent = "Temperature is above normal.";
    panel.style.background = "#fef3c7";
    panel.style.borderColor = "#f59e0b";
}
else {
    status.textContent = "✅ NORMAL CONDITIONS";
    message.textContent = "Environmental conditions are comfortable.";
    panel.style.background = "#dcfce7";
    panel.style.borderColor = "#86efac";
}
        })
        .catch(error => console.log(error));
}

updateDashboard();
setInterval(updateDashboard, 2000);

function showZone(area) {

    const details = document.getElementById("zone-details");

    if (area === "Area A") {
        details.innerHTML = `
            <h3>Area A - Zone A</h3>
            <p>Temperature: 24°C</p>
            <p>Humidity: 40%</p>
            <p>Air Quality Score: 45</p>
            <p>Status: Comfortable</p>
        `;
    }

    else if (area === "Area B") {
        details.innerHTML = `
            <h3>Area B - Zone B</h3>
            <p>Temperature: 29°C</p>
            <p>Humidity: 60%</p>
            <p>Air Quality Score: 55</p>
            <p>Status: Moderate</p>
        `;
    }

    else if (area === "Area C") {
        details.innerHTML = `
            <h3>Area C - Zone C</h3>
            <p>Temperature: 32°C</p>
            <p>Humidity: 75%</p>
            <p>Air Quality Score: 70</p>
            <p>Status: Hot Zone</p>
        `;
    }
}
function detectHotspot() {

    fetch("/data")
        .then(response => response.json())
        .then(data => {

            const temperature = Number(data.temperature);

            if (temperature >= 35) {
                alert("🚨 CRITICAL HOTSPOT! Temperature: " + temperature + "°C");
            }

            else if (temperature >= 30) {
                alert("⚠️ HIGH TEMPERATURE WARNING! Temperature: " + temperature + "°C");
            }

            else {
                alert("✅ NORMAL CONDITIONS! Temperature: " + temperature + "°C");
            }

        });
}
// TEMPERATURE GRAPH

const ctx = document.getElementById("temperatureChart");

const temperatureChart = new Chart(ctx, {
    type: "line",

    data: {
        labels: ["1", "2", "3", "4", "5"],
        datasets: [{
            label: "Temperature (°C)",
            data: [],
            borderWidth: 3,
            tension: 0.4
        }]
    },

    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: false
            }
        }
    }
});
let temperatureHistory = [];

function updateTemperatureGraph() {

    fetch("/data")
        .then(response => response.json())
        .then(data => {

            temperatureHistory.push(data.temperature);

            if (temperatureHistory.length > 10) {
                temperatureHistory.shift();
            }

            temperatureChart.data.labels =
                temperatureHistory.map((_, index) => index + 1);

            temperatureChart.data.datasets[0].data =
                temperatureHistory;

            temperatureChart.update();

        });
}

setInterval(updateTemperatureGraph, 2000);
const humidityCtx = document.getElementById("humidityChart");

const humidityChart = new Chart(humidityCtx, {
    type: "line",

    data: {
        labels: [],
        datasets: [{
            label: "Humidity (%)",
            data: [],
            borderWidth: 3,
            tension: 0.4
        }]
    },

    options: {
        responsive: true
    }
});
let humidityHistory = [];

function updateHumidityGraph() {

    fetch("/data")
        .then(response => response.json())
        .then(data => {

            humidityHistory.push(data.humidity);

            if (humidityHistory.length > 10) {
                humidityHistory.shift();
            }

            humidityChart.data.labels =
                humidityHistory.map((_, index) => index + 1);

            humidityChart.data.datasets[0].data =
                humidityHistory;

            humidityChart.update();
        });
}

setInterval(updateHumidityGraph, 2000);
function analyzeAreas() {

    fetch("/data")
        .then(response => response.json())
        .then(data => {

            const areas = [
                {
                    name: "Area A",
                    temperature: Number(data.temperature),
                    humidity: Number(data.humidity)
                },
                {
                    name: "Area B",
                    temperature: 29,
                    humidity: 60
                },
                {
                    name: "Area C",
                    temperature: 32,
                    humidity: 75
                }
            ];

            const hottest = [...areas].sort(
                (a, b) => b.temperature - a.temperature
            )[0];

            const coolest = [...areas].sort(
                (a, b) => a.temperature - b.temperature
            )[0];

            const humid = [...areas].sort(
                (a, b) => b.humidity - a.humidity
            )[0];

            document.getElementById("hottestArea").textContent =
                "Hottest Area: " + hottest.name;

            document.getElementById("coolestArea").textContent =
                "Coolest Area: " + coolest.name;

            document.getElementById("humidArea").textContent =
                "Highest Humidity: " + humid.name;
        });
}

setInterval(analyzeAreas, 2000);
function updateDateTime() {

    const now = new Date();

    document.getElementById("currentDate").textContent =
        now.toLocaleDateString();

    document.getElementById("currentTime").textContent =
        now.toLocaleTimeString();

}

updateDateTime();

setInterval(updateDateTime, 1000);

function downloadReport() {

    fetch("/data")
        .then(response => response.json())
        .then(data => {

            const temperature = Number(data.temperature);
            const humidity = Number(data.humidity);

            let status = "Normal Conditions";

            if (temperature >= 35) {
                status = "Critical Hotspot";
            }
            else if (temperature >= 30) {
                status = "High Temperature Warning";
            }

            const report = `
SMART MICROCLIMATE MAPPING SYSTEM
ENVIRONMENTAL REPORT
================================

Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

AREA A - LIVE SENSOR DATA

Temperature: ${temperature} °C
Humidity: ${humidity} %
Air Quality Score: ${data.air_quality}

Environmental Status: ${status}

AREA B - SAMPLE DATA
Temperature: 29 °C
Humidity: 60 %

AREA C - SAMPLE DATA
Temperature: 32 °C
Humidity: 75 %

================================
Report generated successfully.
Note: Area B and Area C contain sample data.
Air Quality Score is a simulated placeholder.
`;

            const blob = new Blob([report], {
                type: "text/plain"
            });

            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "MicroClimate_Report.txt";
            link.click();

            URL.revokeObjectURL(link.href);

        });
}
