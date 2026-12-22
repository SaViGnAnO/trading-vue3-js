// Compiles the web worker only (=> src/helpers/tmp/ww$$$.json, see ww_plugin.js).
// Called by npm after an installation (script prepare), so the result isn't needed in the repository

const os = require('os')
const path = require('path')
const TerserPlugin = require('terser-webpack-plugin')
const WWPlugin = require('./ww_plugin.js')

module.exports = {
    mode: 'production',
    target: 'webworker',
    entry: { 'script_ww.worker': './src/helpers/script_ww.js' },
    output: { path: path.join(os.tmpdir(), 'tvjs-ww'), filename: '[name].js' },
    module: {
        rules: [{ test: /\.js$/, exclude: /node_modules/, loader: 'babel-loader' }]
    },
    plugins: [new WWPlugin()],
    optimization: {
        minimizer: [
            new TerserPlugin({
                extractComments: false,
                terserOptions: {
                    mangle: {
                        reserved: ['_id', '_tf'] // for scripts std
                    }
                }
            })
        ]
    }
}
