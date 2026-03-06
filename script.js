/* 
   EnDecrypt Online — script.js
    */

/*  Navigation */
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


/*
   ENCRYPT TOOL
    */

function updateEncryptAlgo() {
    const algo = document.getElementById('encrypt-algo').value;
    const passphraseSection = document.getElementById('encrypt-passphrase-section');

    if (algo === 'base64' || algo === 'rot13') {
        passphraseSection.style.display = 'none';
    } else {
        passphraseSection.style.display = 'block';
    }
}

function performEncryption() {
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
        let result = '';

        switch (algo) {
            case 'aes-256-cbc':
                result = CryptoJS.AES.encrypt(input, passphrase).toString();
                break;
            case 'des3':
                result = CryptoJS.TripleDES.encrypt(input, passphrase).toString();
                break;
            case 'base64':
                result = btoa(unescape(encodeURIComponent(input)));
                break;
            case 'caesar':
                const shift = parseInt(passphrase) || 3;
                result = caesarCipher(input, shift);
                break;
            case 'rot13':
                result = rot13(input);
                break;
        }

        output.value = result;
    } catch (error) {
        alert('Encryption failed: ' + error.message);
    }
}

function clearEncrypt() {
    document.getElementById('encrypt-input').value      = '';
    document.getElementById('encrypt-output').value     = '';
    document.getElementById('encrypt-passphrase').value = '';
}


/* 
   DECRYPT TOOL
    */

function updateDecryptAlgo() {
    const algo = document.getElementById('decrypt-algo').value;
    const passphraseSection = document.getElementById('decrypt-passphrase-section');

    if (algo === 'base64' || algo === 'rot13') {
        passphraseSection.style.display = 'none';
    } else {
        passphraseSection.style.display = 'block';
    }
}

function performDecryption() {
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
        let result = '';

        switch (algo) {
            case 'aes-256-cbc':
                const bytes = CryptoJS.AES.decrypt(input, passphrase);
                result = bytes.toString(CryptoJS.enc.Utf8);
                if (!result) throw new Error('Invalid passphrase or corrupted data');
                break;
            case 'des3':
                const bytes3 = CryptoJS.TripleDES.decrypt(input, passphrase);
                result = bytes3.toString(CryptoJS.enc.Utf8);
                if (!result) throw new Error('Invalid passphrase or corrupted data');
                break;
            case 'base64':
                result = decodeURIComponent(escape(atob(input)));
                break;
            case 'caesar':
                const shift = parseInt(passphrase) || 3;
                result = caesarCipher(input, -shift);
                break;
            case 'rot13':
                result = rot13(input);
                break;
        }

        output.value = result;
    } catch (error) {
        alert('Decryption failed: ' + error.message);
    }
}

function clearDecrypt() {
    document.getElementById('decrypt-input').value      = '';
    document.getElementById('decrypt-output').value     = '';
    document.getElementById('decrypt-passphrase').value = '';
}


/*
   SHARED HELPER FUNCTIONS
   */

function caesarCipher(text, shift) {
    return text.replace(/[a-zA-Z]/g, char => {
        const code        = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base        = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + shift + 26) % 26) + base);
    });
}

function rot13(text) {
    return text.replace(/[a-zA-Z]/g, char => {
        const code        = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base        = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + 13) % 26) + base);
    });
}

function togglePassphrase(type) {
    const input    = document.getElementById(`${type}-passphrase`);
    const checkbox = document.getElementById(`${type}-show-pass`);
    input.type = checkbox.checked ? 'text' : 'password';
}

function generatePassphrase(type) {
    const length  = 16;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let passphrase = '';
    for (let i = 0; i < length; i++) {
        passphrase += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    document.getElementById(`${type}-passphrase`).value = passphrase;
}


/*
   PASSWORD GENERATOR
    */

function updateLengthDisplay() {
    const length = document.getElementById('password-length').value;
    document.getElementById('length-display').textContent = length;
}

function generatePassword() {
    const length         = parseInt(document.getElementById('password-length').value);
    const includeNumbers = document.getElementById('include-numbers').checked;
    const includeSymbols = document.getElementById('include-symbols').checked;

    let charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let password = '';
    for (let i = 0; i < length; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    const output = document.getElementById('password-output');
    output.textContent = password;
    document.getElementById('password-copy-btn').style.display = 'block';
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


/*
   FILE ENCRYPTION
   */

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

function encryptFile() {
    const password = document.getElementById('encrypt-file-password').value;

    if (!encryptFileData) {
        alert('Please select a file');
        return;
    }

    if (!password) {
        alert('Please enter a password');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const fileContent = e.target.result;
        const wordArray   = CryptoJS.lib.WordArray.create(new Uint8Array(fileContent));
        const encrypted   = CryptoJS.AES.encrypt(wordArray, password).toString();

        const blob = new Blob([encrypted], { type: 'text/plain' });
        const url  = URL.createObjectURL(blob);
        const a    = document.createElement('a');
        a.href     = url;
        a.download = encryptFileData.name + '.encr';
        a.click();
        URL.revokeObjectURL(url);

        alert('File encrypted successfully!');
    };
    reader.readAsArrayBuffer(encryptFileData);
}


/*
   FILE DECRYPTION
    */

function handleDecryptFile(input) {
    const file = input.files[0];
    if (file) {
        document.getElementById('decrypt-file-name').textContent = `🔐 ${file.name}`;
        decryptFileData = file;
        document.getElementById('decrypt-file-btn').disabled = false;
    }
}

function decryptFile() {
    const password = document.getElementById('decrypt-file-password').value;

    if (!decryptFileData) {
        alert('Please select a file');
        return;
    }

    if (!password) {
        alert('Please enter a password');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const encryptedContent = e.target.result;
            const decrypted        = CryptoJS.AES.decrypt(encryptedContent, password);
            const wordArray        = decrypted.words;
            const arrayBuffer      = new ArrayBuffer(decrypted.sigBytes);
            const uint8Array       = new Uint8Array(arrayBuffer);

            for (let i = 0; i < decrypted.sigBytes; i++) {
                uint8Array[i] = (wordArray[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
            }

            const blob         = new Blob([uint8Array]);
            const url          = URL.createObjectURL(blob);
            const a            = document.createElement('a');
            a.href             = url;
            const originalName = decryptFileData.name.replace('.encr', '').replace('.encrypted', '');
            a.download         = originalName;
            a.click();
            URL.revokeObjectURL(url);

            alert('File decrypted successfully!');
        } catch (error) {
            alert('Decryption failed. Please check your password.');
        }
    };
    reader.readAsText(decryptFileData);
}


/* 
   DRAG & DROP
    */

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