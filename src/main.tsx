import './normalize.scss'
import './index.scss'
import { configure } from 'mobx'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import { installStore } from './store/install'
import { handleBackButtonRouting } from './util/back-button'
//@ts-expect-error
import wasm from '@/assets/zxing_reader.wasm'
import { prepareZXingModule } from 'barcode-detector/ponyfill'

export {}

handleBackButtonRouting()

installStore.initPWAInstaller()

console.re ||= console

configure({
  enforceActions: 'never',
})

prepareZXingModule({
  overrides: {
    locateFile() {
      return wasm
    },
  },
})

const container = document.querySelector('#root') as any
if (!container) throw new Error('Root not found')

const root = ReactDOM.createRoot(container)
root.render(<App />)
