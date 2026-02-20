import CryptoJS from 'crypto-js';

/**
 * Generate a random secret key using crypto.randomUUID()
 */
export function generateKey() {
    return crypto.randomUUID();
}

/**
 * Obfuscate the key by splitting and base64-encoding with a marker
 */
export function obfuscateKey(key) {
    const partA = key.slice(0, 16);
    const partB = key.slice(16);
    return btoa(partB + '_EMR_' + partA);
}

/**
 * Reverse the obfuscation to recover the original key
 */
export function deobfuscateKey(mixed) {
    const decoded = atob(mixed);
    const [b, a] = decoded.split('_EMR_');
    return a + b;
}

/**
 * Encrypt a data object with AES using the given key
 */
export function encryptData(data, key) {
    return CryptoJS.AES.encrypt(JSON.stringify(data), key).toString();
}

/**
 * Decrypt AES-encrypted string back to an object
 */
export function decryptData(cipherText, key) {
    const bytes = CryptoJS.AES.decrypt(cipherText, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    if (!decrypted) {
        throw new Error('Decryption failed — invalid key or corrupted data');
    }
    return JSON.parse(decrypted);
}
