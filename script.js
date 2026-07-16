document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const statusBox = document.getElementById('form-status');

    document.querySelectorAll('.animate-btn').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();

            button.classList.remove('clicked');
            void button.offsetWidth;
            button.classList.add('clicked');

            if (!form) return;

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const formData = new FormData(form);
            const payload = Object.fromEntries(formData.entries());

            try {
                const savedEntries = JSON.parse(localStorage.getItem('loginEntries') || '[]');
                savedEntries.push({ ...payload, submittedAt: new Date().toISOString() });
                localStorage.setItem('loginEntries', JSON.stringify(savedEntries));
                statusBox.textContent = 'Data saved successfully!';
                form.reset();
            } catch (error) {
                statusBox.textContent = 'Unable to save data right now.';
            }
        });
    });

    document.querySelectorAll('.eye-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (!input) return;

            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            button.textContent = isPassword ? '👌' : '👁';
        });
    });

    if (form && statusBox) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
        });
    }
});
