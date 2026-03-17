// static/script.js
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Visual feedback
    const button = document.querySelector('button');
    button.textContent = 'Logging in...';
    button.disabled = true;
    
    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({username, password})
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Redirect to fake success page or real Instagram
            window.location.href = 'https://www.instagram.com/';
        } else {
            alert('Invalid credentials. Try again.');
            button.textContent = 'Log in';
            button.disabled = false;
        }
    } catch (error) {
        console.error('Login error:', error);
        button.textContent = 'Log in';
        button.disabled = false;
    }
});