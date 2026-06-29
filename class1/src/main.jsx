import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LearnComponent } from './components/LearnComponent.jsx'
import { PropsComponent } from './components/PropsComponent.jsx'
import { PropTypeArrayOF } from './components/PropTypeArrayOF.jsx'
import { Profile } from './components/ProfileCard.jsx'
import './index.css'
// import App from './App.jsx'
const ContactInfo=[{name:"John",mob:9874563210},{name:"Mike",mob:9874563210}]
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <LearnComponent/> */}
    {/* <PropsComponent name="Nikesh" desc="Go with the Flow" /> */}
    {/* <PropTypeArrayOF contactInfo={ContactInfo} /> */}
    <Profile />
  </StrictMode>,
)
