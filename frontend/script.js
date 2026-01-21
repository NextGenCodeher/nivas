lucide.createIcons();

const matchBtn = document.getElementById('matchBtn');
const resultsDiv = document.getElementById('results');

// Replace with your Render URL after deployment
const API_URL = "http://127.0.0.1:8000/match"; 

matchBtn.addEventListener('click', async () => {
    matchBtn.innerText = "Analyzing Compatibility...";
    
    const donor = { name: "Donor-Alpha", blood_type: "O+", lat: 15.82, lon: 78.03, urgency: 0 };
    const recipients = [
        { name: "Patient A", blood_type: "O+", lat: 17.38, lon: 78.48, urgency: 9 },
        { name: "Patient B", blood_type: "O+", lat: 13.08, lon: 80.27, urgency: 7 }
    ];

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ donor, recipients })
        });
        const data = await response.json();
        
        resultsDiv.innerHTML = data.map(m => `
            <div class="match-card">
                <h3>${m.name} <span class="badge">${m.status}</span></h3>
                <div class="score">${m.score}% Match</div>
                <p>Distance: ${m.distance}</p>
            </div>
        `).join('');
    } catch (err) {
        alert("Check if backend is running!");
    } finally {
        matchBtn.innerText = "Run Real-Time Match";
    }
});