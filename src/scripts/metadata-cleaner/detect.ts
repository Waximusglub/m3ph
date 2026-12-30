export function detectFormat(bytes: Uint8Array) {

    if (matches(bytes, [0xFF, 0xD8, 0xFF])) return "jpeg";
    if (matches(bytes, [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])) return "png";
    if (matches(bytes, [0x52, 0x49, 0x46, 0x46]) &&
        matches(bytes, [0x57, 0x45, 0x42, 0x50], 8)) return "webp";
        
    return null;


}


function matches(
    bytes: Uint8Array,
    signature: number[],
    offset = 0
): boolean {
    return signature.every((byte, i) => byte === bytes[offset + i]);
}

