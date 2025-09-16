import React from 'react'
import { assets } from '../../assets/assets'
import './AppDownload.css'
export const AppDownload = () => {
    return (
        <div className='app-download' id='app-download'>
            <p>For Better Experience Download <br /> Our App</p>
            <div className="app-download-platforms">
                <img src={assets.app_store} alt="App Store" />
                <img src={assets.play_store} alt="Play Store" />
            </div>
        </div>
    )
}
