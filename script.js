const deviceForm = document.getElementById("device-form");
const devicesTable = document.querySelector("#devices-table tbody");

const deviceBatteriesCount = {};

deviceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("device-name").value.trim();
    const version = document.getElementById("device-version").value.trim();
    const status = document.getElementById("device-status").value;

    if (!name || !version) {
        alert("Пожалуйста, заполните все поля для устройства.");
        return;
    }

    if (deviceBatteriesCount[name]) {
        alert("Устройство с таким названием уже существует!");
        return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${name}</td>
        <td>${version}</td>
        <td>${status}</td>
    `;
    devicesTable.appendChild(row);

    deviceBatteriesCount[name] = 0;

    deviceForm.reset();
});

const batteryForm = document.getElementById("battery-form");
const batteriesTable = document.querySelector("#batteries-table tbody");

batteryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const device = document.getElementById("battery-device").value.trim();
    const name = document.getElementById("battery-name").value.trim();
    const voltage = document.getElementById("battery-voltage").value.trim();
    const capacity = document.getElementById("battery-capacity").value.trim();
    const life = document.getElementById("battery-life").value.trim();

    if (!device || !name || !voltage || !capacity || !life) {
        alert("Пожалуйста, заполните все поля для аккумулятора.");
        return;
    }

    if (!deviceBatteriesCount.hasOwnProperty(device)) {
        alert(`Устройство "${device}" не найдено. Сначала добавьте его.`);
        return;
    }

    if (deviceBatteriesCount[device] >= 5) {
        alert(`К устройству "${device}" уже подключено 5 аккумуляторов!`);
        return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${name}</td>
        <td>${voltage}</td>
        <td>${capacity}</td>
        <td>${life}</td>
        <td>${device}</td>
    `;
    batteriesTable.appendChild(row);

    deviceBatteriesCount[device]++;

    batteryForm.reset();
});