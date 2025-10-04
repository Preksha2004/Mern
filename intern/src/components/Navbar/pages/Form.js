import React from 'react'
import './css/Form.css'
export default function Form() {
return (
<div class="container">
        <div class="text-section">
            <h1>Try Salesforce for free. No credit card required, no software to install.</h1>
            <div class="buttons">
                <button class="btn primary">Start free trial</button>
                <button class="btn secondary">See pricing</button>
            </div>
        </div>
        <div class="image-section">
            <img src="/images/deal.png"/>
        </div>
    </div>
   )
}
