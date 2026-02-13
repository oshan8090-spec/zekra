(function() {
    function initFooterContainer() {
        let container = document.getElementById('footer-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'footer-container';
            container.style.width = '100%';
            container.style.marginTop = 'auto';
            document.body.appendChild(container);
        }
        return container;
    }

    async function loadFooter() {
        try {
            document.body.style.display = 'flex';
            document.body.style.flexDirection = 'column';
            document.body.style.minHeight = '100vh';
            
            const mainContent = document.querySelector('.main-content, .container, .dashboard-container, .content, main');
            if (mainContent) {
                mainContent.style.flex = '1 0 auto';
            }
            
            const response = await fetch('footer.html');
            const html = await response.text();
            const container = initFooterContainer();
            container.innerHTML = html;
            
        } catch (error) {
            const container = initFooterContainer();
            container.innerHTML = `
                <footer style="background: linear-gradient(135deg, #d44a5e, #b33a4c); color: white; text-align: center; padding: 30px 20px; width: 100%;">
                    <p style="font-family: 'Cairo', sans-serif;">© 2025 <strong>ذِكري</strong> - كل الحقوق محفوظة ❤️</p>
                </footer>
            `;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadFooter);
    } else {
        loadFooter();
    }
})();