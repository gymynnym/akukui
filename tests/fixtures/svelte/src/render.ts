import { render } from 'svelte/server'
import App from './App.svelte'
import './app.css'

console.log(render(App).body)
