class ReadWriteBytes {
    private view: DataView;
    private offset: number = 0;
    // private encoder = new TextEncoder();
    private decoder = new TextDecoder('iso-8859-1');

    constructor(public buffer: Uint8Array) {
        this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    }

    readShort(): number {
        const val = this.view.getInt16(this.offset, false); // Big-endian
        this.offset += 2;
        return val;
    }

    readInt(): number {
        const val = this.view.getInt32(this.offset, false);
        this.offset += 4;
        return val;
    }

    readString(): string {
        const len = this.readShort();
        const strBytes = this.buffer.slice(this.offset, this.offset + len);
        const str = this.decoder.decode(strBytes);
        this.offset += len;
        return str;
    }

    readBytes(len: number): Uint8Array {
        const bytes = this.buffer.slice(this.offset, this.offset + len);
        this.offset += len;
        return bytes;
    }

    // Helper for compression side
    static createWriter() {
        return new ByteWriter();
    }
}

// Simple helper to build the binary format back up
class ByteWriter {
    private chunks: Uint8Array[] = [];
    private encoder = new TextEncoder();

    writeShort(val: number) {
        const b = new Uint8Array(2);
        new DataView(b.buffer).setInt16(0, val, false);
        this.chunks.push(b);
    }

    writeInt(val: number) {
        const b = new Uint8Array(4);
        new DataView(b.buffer).setInt32(0, val, false);
        this.chunks.push(b);
    }

    writeString(str: string) {
        const strBytes = this.encoder.encode(str); // Note: Uses UTF-8 by default
        this.writeShort(strBytes.length);
        this.chunks.push(strBytes);
    }

    writeBytes(bytes: Uint8Array) {
        this.chunks.push(bytes);
    }

    getFinishedArray(): Uint8Array {
        const totalLen = this.chunks.reduce((acc, curr) => acc + curr.length, 0);
        const result = new Uint8Array(totalLen);
        let offset = 0;
        for (const chunk of this.chunks) {
            result.set(chunk, offset);
            offset += chunk.length;
        }
        return result;
    }
}

export async function decompressData(data: Uint8Array): Promise<Uint8Array> {
    // Check for Gzip magic bytes: 1f 8b 08
    const isGzip = data[0] === 0x1f && data[1] === 0x8b && data[2] === 0x08;
    // Check for Zlib magic bytes: 78 9c
    const isZlib = data[0] === 0x78 && data[1] === 0x9c;

    const format = isGzip ? "gzip" : "deflate";
    // Note: 'deflate' in browser Streams API handles the Zlib header 78 9c automatically.

    const ds = new DecompressionStream(format);
    const writer = ds.writable.getWriter();
    writer.write(data);
    writer.close();

    const response = new Response(ds.readable);
    return new Uint8Array(await response.arrayBuffer());
}

export async function compressData(data: Uint8Array, format: "gzip" | "deflate" = "deflate"): Promise<Uint8Array> {
    const cs = new CompressionStream(format);
    const writer = cs.writable.getWriter();
    writer.write(data);
    writer.close();

    const response = new Response(cs.readable);
    return new Uint8Array(await response.arrayBuffer());
}

/**
 * DECOMPRESS / EXTRACT
 */
export async function processNitroFile(fileBuffer: Uint8Array) {
    const reader = new ReadWriteBytes(fileBuffer);
    const fileCount = reader.readShort();
    const results: { name: string; data: Uint8Array }[] = [];

    for (let i = 0; i < fileCount; i++) {
        const name = reader.readString();
        const length = reader.readInt();
        const compressed = reader.readBytes(length);

        try {
            const decompressed = await decompressData(compressed);
            results.push({ name, data: decompressed });
        } catch (e) {
            console.error(`Failed to decompress ${name}`, e);
        }
    }
    return results;
}

/**
 * COMPRESS / PACK
 * @param files Array of objects containing the filename and the JSON string
 */
export async function createNitroFile(files: { name: string; content: string }[]) {
    const writer = new ByteWriter();
    const encoder = new TextEncoder();

    // Write total file count (Short - 2 bytes)
    writer.writeShort(files.length);

    for (const file of files) {
        // 1. Write the filename
        writer.writeString(file.name);

        // 2. Convert JSON string to Uint8Array
        const data = encoder.encode(file.content);

        // 3. Compress the data (Zlib/Deflate)
        const compressed = await compressData(data, "deflate");

        // 4. Write length of compressed data (Int - 4 bytes)
        writer.writeInt(compressed.length);

        // 5. Write the actual compressed bytes
        writer.writeBytes(compressed);
    }

    return writer.getFinishedArray();
}
