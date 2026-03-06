"""
EnDecrypt Online - Python Backend (Flask)
Handles all encryption/decryption operations server-side
"""

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.backends import default_backend
from cryptography.hazmat.primitives import padding
import base64
import os
import hashlib
import io

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests


# =============================================
# HELPER FUNCTIONS
# =============================================

def derive_key(passphrase, key_length=32):
    """Derive a fixed-length key from passphrase using SHA-256"""
    return hashlib.sha256(passphrase.encode()).digest()[:key_length]


def pad_data(data):
    """Add PKCS7 padding to data"""
    padder = padding.PKCS7(128).padder()
    padded = padder.update(data) + padder.finalize()
    return padded


def unpad_data(data):
    """Remove PKCS7 padding from data"""
    unpadder = padding.PKCS7(128).unpadder()
    unpadded = unpadder.update(data) + unpadder.finalize()
    return unpadded


def caesar_cipher(text, shift):
    """Caesar cipher implementation"""
    result = []
    for char in text:
        if char.isalpha():
            ascii_offset = 65 if char.isupper() else 97
            shifted = (ord(char) - ascii_offset + shift) % 26
            result.append(chr(shifted + ascii_offset))
        else:
            result.append(char)
    return ''.join(result)


def rot13(text):
    """ROT13 cipher (Caesar with shift 13)"""
    return caesar_cipher(text, 13)



# ENCRYPTION ENDPOINTS


@app.route('/api/encrypt', methods=['POST'])
def encrypt():
    """Handle encryption requests"""
    try:
        data = request.json
        plaintext = data.get('text', '')
        algorithm = data.get('algorithm', 'aes-256-cbc')
        passphrase = data.get('passphrase', '')

        if not plaintext:
            return jsonify({'error': 'Text is required'}), 400

        # AES-256-CBC Encryption
        if algorithm == 'aes-256-cbc':
            if not passphrase:
                return jsonify({'error': 'Passphrase is required for AES'}), 400
            
            key = derive_key(passphrase, 32)  # 256 bits
            iv = os.urandom(16)  # 128-bit IV
            
            cipher = Cipher(algorithms.AES(key), modes.CBC(iv), backend=default_backend())
            encryptor = cipher.encryptor()
            
            padded_data = pad_data(plaintext.encode('utf-8'))
            ciphertext = encryptor.update(padded_data) + encryptor.finalize()
            
            # Combine IV + ciphertext and encode as base64
            result = base64.b64encode(iv + ciphertext).decode('utf-8')
            return jsonify({'result': result})

        # Triple DES (3DES) Encryption
        elif algorithm == 'des3':
            if not passphrase:
                return jsonify({'error': 'Passphrase is required for DES3'}), 400
            
            key = derive_key(passphrase, 24)  # 192 bits for 3DES
            iv = os.urandom(8)  # 64-bit IV for DES
            
            cipher = Cipher(algorithms.TripleDES(key), modes.CBC(iv), backend=default_backend())
            encryptor = cipher.encryptor()
            
            padded_data = pad_data(plaintext.encode('utf-8'))
            ciphertext = encryptor.update(padded_data) + encryptor.finalize()
            
            result = base64.b64encode(iv + ciphertext).decode('utf-8')
            return jsonify({'result': result})

        # Base64 Encoding
        elif algorithm == 'base64':
            result = base64.b64encode(plaintext.encode('utf-8')).decode('utf-8')
            return jsonify({'result': result})

        # Caesar Cipher
        elif algorithm == 'caesar':
            shift = int(passphrase) if passphrase else 3
            result = caesar_cipher(plaintext, shift)
            return jsonify({'result': result})

        # ROT13
        elif algorithm == 'rot13':
            result = rot13(plaintext)
            return jsonify({'result': result})

        else:
            return jsonify({'error': 'Invalid algorithm'}), 400

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/decrypt', methods=['POST'])
def decrypt():
    """Handle decryption requests"""
    try:
        data = request.json
        ciphertext = data.get('text', '')
        algorithm = data.get('algorithm', 'aes-256-cbc')
        passphrase = data.get('passphrase', '')

        if not ciphertext:
            return jsonify({'error': 'Text is required'}), 400

        # AES-256-CBC Decryption
        if algorithm == 'aes-256-cbc':
            if not passphrase:
                return jsonify({'error': 'Passphrase is required for AES'}), 400
            
            key = derive_key(passphrase, 32)
            encrypted_data = base64.b64decode(ciphertext)
            
            iv = encrypted_data[:16]
            actual_ciphertext = encrypted_data[16:]
            
            cipher = Cipher(algorithms.AES(key), modes.CBC(iv), backend=default_backend())
            decryptor = cipher.decryptor()
            
            padded_plaintext = decryptor.update(actual_ciphertext) + decryptor.finalize()
            plaintext = unpad_data(padded_plaintext).decode('utf-8')
            
            return jsonify({'result': plaintext})

        # Triple DES Decryption
        elif algorithm == 'des3':
            if not passphrase:
                return jsonify({'error': 'Passphrase is required for DES3'}), 400
            
            key = derive_key(passphrase, 24)
            encrypted_data = base64.b64decode(ciphertext)
            
            iv = encrypted_data[:8]
            actual_ciphertext = encrypted_data[8:]
            
            cipher = Cipher(algorithms.TripleDES(key), modes.CBC(iv), backend=default_backend())
            decryptor = cipher.decryptor()
            
            padded_plaintext = decryptor.update(actual_ciphertext) + decryptor.finalize()
            plaintext = unpad_data(padded_plaintext).decode('utf-8')
            
            return jsonify({'result': plaintext})

        # Base64 Decoding
        elif algorithm == 'base64':
            result = base64.b64decode(ciphertext).decode('utf-8')
            return jsonify({'result': result})

        # Caesar Cipher
        elif algorithm == 'caesar':
            shift = int(passphrase) if passphrase else 3
            result = caesar_cipher(ciphertext, -shift)
            return jsonify({'result': result})

        # ROT13
        elif algorithm == 'rot13':
            result = rot13(ciphertext)
            return jsonify({'result': result})

        else:
            return jsonify({'error': 'Invalid algorithm'}), 400

    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/generate-password', methods=['POST'])
def generate_password():
    """Generate a strong password"""
    import random
    import string
    
    try:
        data = request.json
        length = data.get('length', 24)
        include_numbers = data.get('include_numbers', True)
        include_symbols = data.get('include_symbols', True)
        
        charset = string.ascii_letters
        if include_numbers:
            charset += string.digits
        if include_symbols:
            charset += string.punctuation
        
        password = ''.join(random.choice(charset) for _ in range(length))
        return jsonify({'password': password})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/encrypt-file', methods=['POST'])
def encrypt_file():
    """Encrypt uploaded file"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        password = request.form.get('password', '')
        
        if not password:
            return jsonify({'error': 'Password is required'}), 400
        
        # Read file content
        file_content = file.read()
        
        # Encrypt using AES-256-CBC
        key = derive_key(password, 32)
        iv = os.urandom(16)
        
        cipher = Cipher(algorithms.AES(key), modes.CBC(iv), backend=default_backend())
        encryptor = cipher.encryptor()
        
        padded_data = pad_data(file_content)
        ciphertext = encryptor.update(padded_data) + encryptor.finalize()
        
        # Combine IV + ciphertext and encode as base64
        encrypted_content = base64.b64encode(iv + ciphertext)
        
        # Return as downloadable file
        return send_file(
            io.BytesIO(encrypted_content),
            mimetype='application/octet-stream',
            as_attachment=True,
            download_name=f"{file.filename}.encr"
        )
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/decrypt-file', methods=['POST'])
def decrypt_file():
    """Decrypt uploaded .encr file"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        password = request.form.get('password', '')
        original_name = request.form.get('original_name', 'decrypted_file')
        
        if not password:
            return jsonify({'error': 'Password is required'}), 400
        
        # Read encrypted content
        encrypted_content = file.read()
        encrypted_data = base64.b64decode(encrypted_content)
        
        # Decrypt using AES-256-CBC
        key = derive_key(password, 32)
        iv = encrypted_data[:16]
        actual_ciphertext = encrypted_data[16:]
        
        cipher = Cipher(algorithms.AES(key), modes.CBC(iv), backend=default_backend())
        decryptor = cipher.decryptor()
        
        padded_plaintext = decryptor.update(actual_ciphertext) + decryptor.finalize()
        plaintext = unpad_data(padded_plaintext)
        
        # Return as downloadable file
        return send_file(
            io.BytesIO(plaintext),
            mimetype='application/octet-stream',
            as_attachment=True,
            download_name=original_name
        )
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'message': 'EnDecrypt API is running'})


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
