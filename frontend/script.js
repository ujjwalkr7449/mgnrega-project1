async function loadData() {
  const district = document.getElementById("district").value;
  const res = await fetch(`https://your-backend-url.onrender.com/api/district/${district}`);
  const data = await res.json();

  const months = data.map(d => d.month);
  const households = data.map(d => d.households_worked);

  new Chart(document.getElementById("chart"), {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: `Households Worked in ${district}`,
        data: households
      }]
    }
  });
}

