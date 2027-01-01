import { renderToStaticMarkup } from 'react-dom/server'
/* imports */
import './app.css'

console.log(
  renderToStaticMarkup(
    <>
      <Examples />
    </>,
  ),
)
