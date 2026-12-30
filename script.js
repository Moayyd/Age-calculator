function calculateAge() {
    const day = document.getElementById('day').value;
    const month = document.getElementById('month').value;
    const year = document.getElementById('year').value;

    if (!day || !month || !year) {
        alert("Please enter a valid date.");
        return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    // new Date() silently rolls over impossible dates (e.g. 31 Feb), so check them
    const isRealDate = birthDate.getFullYear() === Number(year) &&
        birthDate.getMonth() === month - 1 &&
        birthDate.getDate() === Number(day);
    if (!isRealDate || birthDate > today) {
        alert("Please enter a valid date.");
        return;
    }

    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    if (ageDays < 0) {
        ageMonths--;
        ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }

    document.getElementById('years').textContent = ageYears;
    document.getElementById('months').textContent = ageMonths;
    document.getElementById('days').textContent = ageDays;
}
