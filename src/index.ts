import './main.scss'
import { setupCounter } from './counter.ts'

document.querySelector<HTMLDivElement>('#root')!.innerHTML = `
  <div>
    <div class="card">
      <button class="counter" id="counter" type="button"></button>
    </div>
  </div>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
