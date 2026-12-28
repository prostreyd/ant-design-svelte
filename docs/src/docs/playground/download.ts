// ZIP with stored (uncompressed) UTF-8 entries. File names come from the flat list of Svelte files.
export function archive(files: Record<string, string>) {
  const chunks: BlobPart[] = [];
  const directory: BlobPart[] = [];
  const encoder = new TextEncoder();
  let offset = 0;
  let directorySize = 0;
  const names = Object.keys(files);

  for (const name of names) {
    const bytes = encoder.encode(files[name]);
    const filename = encoder.encode(name);
    let crc = -1;
    for (const byte of bytes) {
      crc ^= byte;
      for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (-(crc & 1) & 0xedb88320);
    }

    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(6, 0x800, true); // UTF-8
    header.setUint16(12, 33, true); // 1980-01-01
    header.setUint32(14, ~crc, true);
    header.setUint32(18, bytes.length, true);
    header.setUint32(22, bytes.length, true);
    header.setUint16(26, filename.length, true);
    chunks.push(header, filename, bytes);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    new Uint8Array(entry.buffer, 6).set(new Uint8Array(header.buffer, 4));
    entry.setUint32(42, offset, true);
    directory.push(entry, filename);
    offset += header.byteLength + filename.length + bytes.length;
    directorySize += entry.byteLength + filename.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, names.length, true);
  end.setUint16(10, names.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...chunks, ...directory, end], { type: 'application/zip' });
}

export function download(files: Record<string, string>, id: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(archive(files));
  link.download = id.replace('/', '-') + '.zip';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
