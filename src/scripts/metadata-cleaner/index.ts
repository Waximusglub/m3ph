import { detectFormat } from "./detect"
import { cleanJpeg } from "./formats/jpeg";

export async function cleanImage(file:File) {

    const bytes= new Uint8Array(await file.arrayBuffer())

    const format = detectFormat(bytes)
    
    switch (format){
        case "jpeg":{
            const cleaned = cleanJpeg(bytes);
            return createFile(cleaned, file.name)
        }
        case "png":{

        }
        case "webp":{

        }
    }
    
    if(!format){
        throw new Error("Formato no soportado")
    }

    return file

}


function createFile(blob:Blob, name: string){
    return new File(
        [blob],
        name,
        { type: "image/jpeg" }
    );

}