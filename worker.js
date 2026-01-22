import { workerData, parentPort } from 'worker_threads'

const { startIndex, endIndex, chunkSize } = workerData

parentPort.on('message', (data) => {
    for (let index = startIndex; index < endIndex; index++) {

    }
})  
