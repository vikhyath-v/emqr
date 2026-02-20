import LZString from 'lz-string';

/**
 * Compress a payload object to a URI-safe string
 */
export function packPayload(payload) {
    return LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

/**
 * Decompress a URI-safe string back to a payload object
 */
export function unpackPayload(packed) {
    const decompressed = LZString.decompressFromEncodedURIComponent(packed);
    if (!decompressed) {
        throw new Error('Decompression failed — corrupted data');
    }
    return JSON.parse(decompressed);
}
