import { Worker, isMainThread, parentPort, workerData } from 'worker_threads'
import os from 'os'
import fs from 'fs/promises'

const CHUNK_SIZE = 1024 * 1024 * 1
const THREAD_NUMBER = os.cpus().length / 4

const path = 'D:\\下载\\WebStorm-2025.2.4.exe'
// const path = './worker.js'

const buffer = await fs.readFile(path)

const arrayBuffer = buffer.subarray(0).buffer;

console.log(arrayBuffer)

// await fs.writeFile('./buffer-full.txt', buffer);

const fileInfo = await fs.stat(path)

// 计算分块数量
const chunkNumber = Math.ceil(fileInfo.size / CHUNK_SIZE)
// 计算线程处理分块数量
const threadDealChunk = Math.ceil(chunkNumber / THREAD_NUMBER)

console.log(`用了${THREAD_NUMBER}个线程，分块数量是${chunkNumber}，每个线程需要处理${threadDealChunk}块`)

for (let i = 0; i < THREAD_NUMBER; i++) {

    let startIndex = i * threadDealChunk

    let endIndex = (i + 1) * threadDealChunk

    if (endIndex > chunkNumber) endIndex = chunkNumber

    if (startIndex >= endIndex) continue

    let startChunkSize = startIndex * CHUNK_SIZE

    let endChunkSize = endIndex * CHUNK_SIZE

    if (endChunkSize > arrayBuffer.byteLength) endChunkSize = arrayBuffer.byteLength

    const chunkBuffer = arrayBuffer.slice(startChunkSize, endChunkSize)

    // await fs.writeFile('./buffer-chunk.txt', chunkBuffer, {
    //     flag: 'a'
    // });

    const baseData = {
        chunkNumber: chunkNumber,
        threadDealChunk: threadDealChunk,
        index: i,
        buffer: chunkBuffer
    }

    // console.log(baseData)

    const worker = new Worker('./worker.js', {
        workerData: {
            startIndex: startIndex,
            endIndex: endIndex,
            chunkSize: CHUNK_SIZE,
        }
    })

    worker.postMessage({
        buffer: chunkBuffer
    }, [chunkBuffer])


    // worker.on('message', (msg) => {
    //     console.log(msg)
    // })


}

