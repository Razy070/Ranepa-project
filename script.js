let currentPercent = 72.2;
let isAllowed = true;

function checkShelfLife() {
    const prodStr = document.getElementById('prodDate').value;
    const expStr = document.getElementById('expDate').value;
    const minPercent = parseFloat(document.getElementById('minPercent').value);

    if (!prodStr || !expStr) {
        alert('Укажите обе даты!');
        return;
    }

    const prodDate = new Date(prodStr);
    const expDate = new Date(expStr);
    const today = new Date('2026-11-26'); // Текущая дата смены

    if (prodDate >= expDate) {
        alert('Ошибка: дата изготовления не может быть позже даты окончания срока!');
        return;
    }

    const msPerDay = 1000 * 60 * 60 * 24;
    const totalDays = Math.round((expDate - prodDate) / msPerDay);
    const leftDays = Math.round((expDate - today) / msPerDay);
    
    const statusBox = document.getElementById('statusBox');
    const statusTitle = document.getElementById('statusTitle');

    if (leftDays <= 0) {
        currentPercent = 0;
        isAllowed = false;
        statusBox.className = 'status-box status-bad';
        statusTitle.innerText = 'Товар просрочен — отказ в приёмке';
    } else {
        currentPercent = (leftDays / totalDays) * 100;
        if (currentPercent >= minPercent) {
            isAllowed = true;
            statusBox.className = 'status-box status-ok';
            statusTitle.innerText = 'Приёмка разрешена';
        } else {
            isAllowed = false;
            statusBox.className = 'status-box status-bad';
            statusTitle.innerText = 'Отказ в приёмке (недостаточный остаток)';
        }
    }

    // Расчёт даты уценки (за 5 дней до окончания срока)
    const discountDate = new Date(expDate.getTime() - 5 * msPerDay);

    document.getElementById('totalDays').innerText = totalDays + ' сут.';
    document.getElementById('leftDays').innerText = (leftDays > 0 ? leftDays : 0) + ' сут.';
    document.getElementById('percentLeft').innerText = currentPercent.toFixed(1) + ' %';
    document.getElementById('discountDate').innerText = discountDate.toLocaleDateString('ru-RU');
}

function addToJournal() {
    const name = document.getElementById('itemName').value || 'Без названия';
    const tbody = document.getElementById('journalBody');
    const row = document.createElement('tr');

    const badgeClass = isAllowed ? 'badge-ok' : 'badge-bad';
    const badgeText = isAllowed ? 'Допущен' : 'Отказ';

    row.innerHTML = `
        <td>${name}</td>
        <td>${currentPercent.toFixed(1)}%</td>
        <td><span class="badge ${badgeClass}">${badgeText}</span></td>
    `;
    tbody.appendChild(row);
}

function clearJournal() {
    document.getElementById('journalBody').innerHTML = '';
}
