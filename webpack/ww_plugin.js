
// Plugin for saving compiled webworker
// for further use as a Blob content (see script_ww_api.js)

const path = require('path')
const fs = require('fs')
const lz = require('lz-string')

const PATH = `./src/helpers/tmp/`

module.exports = class WWPlugin {
    apply(compiler) {
        compiler.hooks.afterEmit.tap('AfterEmitPlugin', (compilation) => {
            // Read the compiled ww directly instead of requesting it from the dev
            // server: the port could be the one of another app
            const file = path.join(compiler.outputPath, 'script_ww.worker.js')
            let data
            try {
                data = compiler.outputFileSystem.readFileSync(file).toString()
            } catch(e) {
                console.log('Error: ' + e.message)
                return
            }

            let json = JSON.stringify([lz.compressToBase64(data)])
            let prev
            try {
                prev = fs.readFileSync(PATH + 'ww$$$.json').toString()
            } catch(e) {}

            // Write new compiled ww only if the src changed
            if (json != prev) {
                fs.writeFileSync(PATH + 'ww$$$.json', json)
            }
        })
    }
}
