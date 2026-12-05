const controlForm = document.getElementById('controlForm');
const lightToggle = document.getElementById('lightToggle');
const lightText = document.getElementById('lightText');
const errorBox = document.getElementById('error-box');
const errMsgText = document.getElementById('error-msg');
const uploadText = document.getElementById('uploadText');
const imageInput = document.getElementById('imageInput');
const proto = location.protocol === "https:" ? "wss:" : "ws:";
let ws = new WebSocket(`${proto}//${location.host}/ws`);

function renderLightToggle(newState) {
    lightToggle.checked = newState;

    if (newState) {
        lightText.textContent = 'ON';
        lightText.className = 'ml-3 text-sm font-semibold text-amber-600';
    } else {
        lightText.textContent = 'OFF';
        lightText.className = 'ml-3 text-sm font-semibold text-slate-500';
    }
}

ws.onmessage = function(event) {
    const data = JSON.parse(event.data);

    if ('relay_on' in data) {
        const newState = data.relay_on;
        renderLightToggle(newState);
    }
};

lightToggle.addEventListener('change', async function() {
    try {
        const response = await fetch('/control', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: 'light=1'
        });

        const result = await response.json();

        // Show error message
        if (result.status === "error") {
            errMsgText.textContent = result.message;
            errorBox.classList.remove('hidden');
        } else {
            errorBox.classList.add('hidden');
            errorMsg.textContent = '';
        }

        if (!response.ok) {
            console.error('Control command transmission failed');
        }
    } catch (error) {
        console.error('Network connection error:', error);
    }
});

imageInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        uploadText.textContent = `Uploading: ${file.name}...`;
        imageInput.form.submit();
    }
});
