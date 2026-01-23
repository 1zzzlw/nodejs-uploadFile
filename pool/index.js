import { createWorker } from './createWorker.js'

const result = await createWorker()

// console.log(result)

for (const datas of result) {
    for (const data of datas) {
        const { fileIndex, chunkHash, blob } = data
        const formData = new FormData()
        formData.append('file', blob)
        formData.append('index', fileIndex)
        formData.append('hash', chunkHash)
        formData.append('name', 'test.txt')

        const res = await fetch('http://localhost:8081/message/uploadChunk', {
            method: 'POST',
            body: formData,
        });
    }
}
