import { createHash } from 'crypto';

const computedFileChunkHash = (data) => {
    const { fileIndex, chunkBuffer } = data

    const buffer = Buffer.from(chunkBuffer);

    const chunkHash = createHash('md5').update(buffer).digest('hex')

    const blob = new Blob([buffer])

    return {
        fileIndex,
        chunkHash,
        blob
    }
}

export {
    computedFileChunkHash
}