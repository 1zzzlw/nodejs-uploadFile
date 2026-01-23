import { computedFileChunkHash } from './computedChunkHash.js'

// Piscina 要求导出一个函数，接收任务数据，返回结果
export default function ({ startIndex, endIndex, chunkSize, bufferSize, arrayBuffer }) {

    const results = []

    for (let index = 0; index < endIndex - startIndex; index++) {
        const fileIndex = startIndex + index

        const startChunkSize = index * chunkSize

        let endChunkSize = startChunkSize + chunkSize

        if (endChunkSize > bufferSize) endChunkSize = bufferSize

        const chunkBuffer = arrayBuffer.slice(startChunkSize, endChunkSize)

        const chunkData = computedFileChunkHash({
            fileIndex,
            chunkBuffer
        })

        results.push(chunkData)

    }
    // 返回结果（会被自动发回主线程）
    return results
}

function sleep(time) {
    return new Promise(resolve => setTimeout(resolve, time))
}
