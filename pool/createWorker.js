import Piscina from 'piscina'
import os from 'os'
import fs from 'fs/promises'

const CHUNK_SIZE = 1024 * 1024 * 1
const THREAD_NUMBER = os.cpus().length / 4

const path = 'D:\\下载\\WebStorm-2025.2.4.exe'
// const path = './test.txt'

const buffer = await fs.readFile(path)

const arrayBuffer = buffer.subarray(0).buffer;

console.log(arrayBuffer)

// await fs.writeFile('./buffer-full.txt', buffer);

const fileInfo = await fs.stat(path)

const createWorker = () => {
    return new Promise(async (resolve, reject) => {
        // 计算分块数量
        const chunkNumber = Math.ceil(fileInfo.size / CHUNK_SIZE)
        // 计算线程处理分块数量
        const threadDealChunk = Math.ceil(chunkNumber / THREAD_NUMBER)

        console.log(`用了${THREAD_NUMBER}个线程，分块数量是${chunkNumber}，每个线程需要处理${threadDealChunk}块`)

        const tasks = []

        // 创建线程池
        const pool = new Piscina({
            filename: './worker.js',
            minThreads: 2,
            maxThreads: THREAD_NUMBER
        })

        for (let i = 0; i < THREAD_NUMBER; i++) {

            let startIndex = i * threadDealChunk

            let endIndex = (i + 1) * threadDealChunk

            if (endIndex > chunkNumber) endIndex = chunkNumber

            if (startIndex >= endIndex) continue

            let startChunkSize = startIndex * CHUNK_SIZE

            let endChunkSize = endIndex * CHUNK_SIZE

            if (endChunkSize > arrayBuffer.byteLength) endChunkSize = arrayBuffer.byteLength

            const chunkBuffer = arrayBuffer.slice(startChunkSize, endChunkSize)

            tasks.push(pool.run({ startIndex: startIndex, endIndex: endIndex, chunkSize: CHUNK_SIZE, bufferSize: chunkBuffer.byteLength, arrayBuffer: chunkBuffer }))
        }

        const results = await Promise.all(tasks)
        resolve(results)
    })
}

export {
    createWorker
}


