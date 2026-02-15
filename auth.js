document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const formTitle = document.getElementById('form-title');
    const submitText = document.getElementById('submit-text');
    const toggleText = document.getElementById('toggle-text');
    const toggleLink = document.getElementById('toggle-auth');
    const errorMsg = document.getElementById('error-msg');

    let isLogin = true;

    toggleLink.addEventListener('click', () => {
        isLogin = !isLogin;
        updateUI();
    });

    function updateUI() {
        if (isLogin) {
            formTitle.textContent = 'Welcome Back';
            submitText.textContent = 'Sign In';
            toggleText.textContent = "Don't have an account?";
            toggleLink.textContent = 'Create one';
        } else {
            formTitle.textContent = 'Create Account';
            submitText.textContent = 'Sign Up';
            toggleText.textContent = 'Already have an account?';
            toggleLink.textContent = 'Sign In';
        }
        errorMsg.style.display = 'none';
        authForm.reset();
    }

    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const endpoint = isLogin ? '/api/login' : '/api/register';
        
        try {
            submitText.textContent = 'Processing...';
            
            // Note: This expects the backend to be running on localhost:5000 or same origin if proxied
            // For now, we assume same origin or configured CORS
            const response = await fetch(`http://localhost:5000${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert(isLogin ? 'Login detailed success!' : 'Registration successful! Please login.');
                if (!isLogin) {
                    isLogin = true;
                    updateUI();
                } else {
                    // Redirect or store token
                    localStorage.setItem('token', data.token);
                    window.location.href = 'index.html';
                }
            } else {
                showError(data.message || 'An error occurred');
            }
        } catch (error) {
            console.error('Error:', error);
            showError('Failed to connect to server. Ensure backend is running.');
        } finally {
            submitText.textContent = isLogin ? 'Sign In' : 'Sign Up';
        }
    });

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.style.display = 'block';
    }
});
