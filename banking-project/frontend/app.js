async function getAccounts() {
    const response = await fetch('/account');
    const data = await response.text();
    document.getElementById('output').innerHTML = data;
}

async function getPayments() {
    const response = await fetch('/payment');
    const data = await response.text();
    document.getElementById('output').innerHTML = data;
}

async function getLoans() {
    const response = await fetch('/loan');
    const data = await response.text();
    document.getElementById('output').innerHTML = data;
}
