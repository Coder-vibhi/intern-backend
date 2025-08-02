function showDashboard() {
  document.querySelector('.login').style.display = 'none';
  document.querySelector('.dashboard').style.display = 'block';

  fetch('http://localhost:5000/api/user')
    .then(response => response.json())
    .then(data => {
      document.getElementById('name').textContent = data.name;
      document.getElementById('code').textContent = data.referralCode;
      document.getElementById('donation').textContent = data.donationRaised;
    })
    .catch(error => console.error('Error fetching data:', error));
}

// Dark mode toggle
document.getElementById('darkModeToggle').addEventListener('change', function () {
  document.body.classList.toggle('dark-mode');
});
