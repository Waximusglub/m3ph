export function cleanJpeg(bytes: Uint8Array): Blob {
    // 1. Preparar
    const view = new DataView(bytes.buffer);
    const parts: BlobPart[] = [bytes.slice(0, 2)];

    let offset = 2;


    while (offset + 1 < bytes.length) {

        if (bytes[offset] !== 0xFF) {
            throw new Error("Archivo JPEG dañado");
        }

        const marker = bytes[offset + 1];
        

        if (marker === 0xFF) {
            offset++;
            continue;
        }

        if (marker === 0xD9) {
            parts.push(bytes.slice(offset, offset + 2));
            return new Blob(parts, { type: "image/jpeg" });
        }


        let end = offset + 2 + view.getUint16(offset + 2);
        

        if (end > bytes.length) {
            throw new Error("Segmento JPEG fuera de los límites");
        }

        if (marker === 0xDA) {
            while (end + 1 < bytes.length) {
                if (
                    bytes[end] === 0xFF &&
                    bytes[end + 1] !== 0x00 &&
                    bytes[end + 1] !== 0xFF &&
                    !(bytes[end + 1] >= 0xD0 && bytes[end + 1] <= 0xD7)
                ) {
                    break;
                }

                end++;
            }
        }

        const isIccProfile =
            marker === 0xE2 &&
            String.fromCharCode(...bytes.subarray(offset + 4, offset + 15)) === "ICC_PROFILE";

        const isMetadata =
            marker === 0xFE ||
            (marker >= 0xE1 && marker <= 0xEF && marker !== 0xEE && !isIccProfile);

        if (!isMetadata) {
            parts.push(bytes.slice(offset, end));
        }

        offset = end;
    }

    throw new Error("JPEG dañado: falta el marcador FF D9");
}