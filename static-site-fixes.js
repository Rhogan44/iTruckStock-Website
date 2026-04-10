// This script helps with client-side routing in a static hosting environment
// It gets injected into the HTML to handle direct URL access

// Add this to index.html before the closing </body> tag
console.log('Static site router initialized');

// Handle 404s by redirecting to index.html
if (window.location.pathname !== '/' && !window.location.pathname.includes('.')) {
  console.log('Handling SPA route:', window.location.pathname);
}

