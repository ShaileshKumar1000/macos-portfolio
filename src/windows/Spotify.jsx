import React from 'react'
import Macwin from './Macwin'
import "./spotify.scss"

const Spotify = ({ onClose }) => {
  return (
    <Macwin  
    width='25vw'
    title="Spotify"
    onClose={onClose}
    >
        <div className="spoti-win">
           <iframe
  data-testid="embed-iframe"
  style={{ borderRadius: "12px" }}
  src="https://open.spotify.com/embed/artist/3ozYqVCLohfpXIhalkhM8D?utm_source=generator"
  width="100%"
  height="352"
  frameBorder="0"
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  allowFullScreen
  loading="lazy"
></iframe>
        </div>
    </Macwin>
  )
}

export default Spotify
