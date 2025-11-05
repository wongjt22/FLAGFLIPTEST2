// Simple JavaScript for interactivity
document.addEventListener('DOMContentLoaded', function() {
    console.log('Web app loaded successfully!');
    
    // Add some interactive behavior
    const featureBox = document.querySelector('.feature-box');
    if (featureBox) {
        featureBox.addEventListener('click', function() {
            this.style.transform = this.style.transform === 'scale(1.02)' ? 'scale(1)' : 'scale(1.02)';
            this.style.transition = 'transform 0.2s ease';
        });
    }
    
    // Check server health
    fetch('/health')
        .then(response => response.json())
        .then(data => {
            console.log('Server health check:', data);
        })
        .catch(error => {
            console.log('Server health check failed:', error);
        });
});