/* =============================================
   EnDecrypt Online — script.js (Backend Version)
   Connects to Python Flask API
   ============================================= */

// Configuration
const API_BASE_URL = 'http://localhost:5000/api';

/* ---------- Navigation ---------- */
function showTool(toolName) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tool="${toolName}"]`).classList.add('active');

    // Show selected tool
    document.querySelectorAll('.tool-container').forEach(container => {
        container.classList.remove('active');
    });
    document.getElementById(`${toolName}-tool`).classList.add('active');
}


/* =============================================
   ENCRYPT TOOL
   ============================================= */

function updateEncryptAlgo() {
    const algo = document.getElementById('encrypt-algo').value;
    const passphraseSection = document.getElementById('encrypt-passphrase-section');

    if (algo === 'base64' || algo === 'rot13') {
        passphraseSection.style.display = 'none';
    } else {
        passphraseSection.style.display = 'block';
    }
}

async function performEncryption() {
    const input      = document.getElementById('encrypt-input').value;
    const algo       = document.getElementById('encrypt-algo').value;
    const passphrase = document.getElementById('encrypt-passphrase').value;
    const output     = document.getElementById('encrypt-output');

    if (!input) {
        alert('Please enter text to encrypt');
        return;
    }

    if ((algo === 'aes-256-cbc' || algo === 'des3' || algo === 'caesar') && !passphrase) {
        alert('Please enter a passphrase');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/encrypt`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: input,
                algorithm: algo,
                passphrase: passphrase
            })
        });

        const data = await response.json();

        if (response.ok) {
            output.value = data.result;
        } else {
            alert('Encryption failed: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        alert('Connection error: ' + error.message);
    }
}

function clearEncrypt() {
    document.getElementById('encrypt-input').value      = '';
    document.getElementById('encrypt-output').value     = '';
    document.getElementById('encrypt-passphrase').value = '';
}


/* =============================================
   DECRYPT TOOL
   ============================================= */

function updateDecryptAlgo() {
    const algo = document.getElementById('decrypt-algo').value;
    const passphraseSection = document.getElementById('decrypt-passphrase-section');

    if (algo === 'base64' || algo === 'rot13') {
        passphraseSection.style.display = 'none';
    } else {
        passphraseSection.style.display = 'block';
    }
}

async function performDecryption() {
    const input      = document.getElementById('decrypt-input').value;
    const algo       = document.getElementById('decrypt-algo').value;
    const passphrase = document.getElementById('decrypt-passphrase').value;
    const output     = document.getElementById('decrypt-output');

    if (!input) {
        alert('Please enter text to decrypt');
        return;
    }

    if ((algo === 'aes-256-cbc' || algo === 'des3' || algo === 'caesar') && !passphrase) {
        alert('Please enter a passphrase');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/decrypt`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: input,
                algorithm: algo,
                passphrase: passphrase
            })
        });

        const data = await response.json();

        if (response.ok) {
            output.value = data.result;
        } else {
            alert('Decryption failed: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        alert('Connection error: ' + error.message);
    }
}

function clearDecrypt() {
    document.getElementById('decrypt-input').value      = '';
    document.getElementById('decrypt-output').value     = '';
    document.getElementById('decrypt-passphrase').value = '';
}


/* =============================================
   SHARED HELPER FUNCTIONS
   ============================================= */

function togglePassphrase(type) {
    const input    = document.getElementById(`${type}-passphrase`);
    const checkbox = document.getElementById(`${type}-show-pass`);
    input.type = checkbox.checked ? 'text' : 'password';
}

async function generatePassphrase(type) {
    try {
        const response = await fetch(`${API_BASE_URL}/generate-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                length: 16,
                include_numbers: true,
                include_symbols: true
            })
        });

        const data = await response.json();

        if (response.ok) {
            document.getElementById(`${type}-passphrase`).value = data.password;
        } else {
            alert('Failed to generate passphrase');
        }
    } catch (error) {
        alert('Connection error: ' + error.message);
    }
}


/* =============================================
   PASSWORD GENERATOR
   ============================================= */

function updateLengthDisplay() {
    const length = document.getElementById('password-length').value;
    document.getElementById('length-display').textContent = length;
}

async function generatePassword() {
    const length         = parseInt(document.getElementById('password-length').value);
    const includeNumbers = document.getElementById('include-numbers').checked;
    const includeSymbols = document.getElementById('include-symbols').checked;

    try {
        const response = await fetch(`${API_BASE_URL}/generate-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                length: length,
                include_numbers: includeNumbers,
                include_symbols: includeSymbols
            })
        });

        const data = await response.json();

        if (response.ok) {
            const output = document.getElementById('password-output');
            output.textContent = data.password;
            document.getElementById('password-copy-btn').style.display = 'block';
        } else {
            alert('Failed to generate password');
        }
    } catch (error) {
        alert('Connection error: ' + error.message);
    }
}

function copyPassword() {
    const output = document.getElementById('password-output');
    const text   = output.textContent;

    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('password-copy-btn');
        btn.textContent       = '✅ Copied!';
        btn.style.borderColor = 'var(--neon-green)';
        btn.style.color       = 'var(--neon-green)';

        setTimeout(() => {
            btn.textContent       = '📋 Copy';
            btn.style.borderColor = 'var(--neon-cyan)';
            btn.style.color       = 'var(--neon-cyan)';
        }, 2000);
    });
}


/* =============================================
   FILE ENCRYPTION
   ============================================= */

let encryptFileData = null;
let decryptFileData = null;

function handleEncryptFile(input) {
    const file = input.files[0];
    if (file) {
        document.getElementById('encrypt-file-name').textContent = `📄 ${file.name}`;
        encryptFileData = file;
        document.getElementById('encrypt-file-btn').disabled = false;
    }
}

async function encryptFile() {
    const password = document.getElementById('encrypt-file-password').value;

    if (!encryptFileData) {
        alert('Please select a file');
        return;
    }

    if (!password) {
        alert('Please enter a password');
        return;
    }

    try {
        const formData = new FormData();
        formData.append('file', encryptFileData);
        formData.append('password', password);

        const response = await fetch(`${API_BASE_URL}/encrypt-file`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = encryptFileData.name + '.encr';
            a.click();
            URL.revokeObjectURL(url);

            alert('File encrypted successfully!');
        } else {
            const data = await response.json();
            alert('Encryption failed: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        alert('Connection error: ' + error.message);
    }
}


/* =============================================
   FILE DECRYPTION
   ============================================= */

function handleDecryptFile(input) {
    const file = input.files[0];
    if (file) {
        document.getElementById('decrypt-file-name').textContent = `🔐 ${file.name}`;
        decryptFileData = file;
        document.getElementById('decrypt-file-btn').disabled = false;
    }
}

async function decryptFile() {
    const password = document.getElementById('decrypt-file-password').value;

    if (!decryptFileData) {
        alert('Please select a file');
        return;
    }

    if (!password) {
        alert('Please enter a password');
        return;
    }

    try {
        const formData = new FormData();
        formData.append('file', decryptFileData);
        formData.append('password', password);
        
        const originalName = decryptFileData.name.replace('.encr', '').replace('.encrypted', '');
        formData.append('original_name', originalName);

        const response = await fetch(`${API_BASE_URL}/decrypt-file`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = originalName;
            a.click();
            URL.revokeObjectURL(url);

            alert('File decrypted successfully!');
        } else {
            const data = await response.json();
            alert('Decryption failed: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        alert('Connection error: ' + error.message);
    }
}


/* =============================================
   DRAG & DROP
   ============================================= */

const encryptZone = document.getElementById('encrypt-file-zone');
const decryptZone = document.getElementById('decrypt-file-zone');

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    encryptZone.addEventListener(eventName, preventDefaults, false);
    decryptZone.addEventListener(eventName, preventDefaults, false);
});

['dragenter', 'dragover'].forEach(eventName => {
    encryptZone.addEventListener(eventName, () => encryptZone.classList.add('dragover'),    false);
    decryptZone.addEventListener(eventName, () => decryptZone.classList.add('dragover'),    false);
});

['dragleave', 'drop'].forEach(eventName => {
    encryptZone.addEventListener(eventName, () => encryptZone.classList.remove('dragover'), false);
    decryptZone.addEventListener(eventName, () => decryptZone.classList.remove('dragover'), false);
});

encryptZone.addEventListener('drop', e => {
    const files = e.dataTransfer.files;
    document.getElementById('encrypt-file-input').files = files;
    handleEncryptFile({ files });
}, false);

decryptZone.addEventListener('drop', e => {
    const files = e.dataTransfer.files;
    document.getElementById('decrypt-file-input').files = files;
    handleDecryptFile({ files });
}, false);