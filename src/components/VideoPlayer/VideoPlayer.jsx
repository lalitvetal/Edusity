import React from 'react'
import { useRef } from 'react'
import './VideoPlayer.css'
import video from '../../assets/college-video.mp4'

const VideoPlayer = ({playState , setPlayState}) => {  //playstate and setplaystate are passed props from app.jsx

    const player = useRef(null);

    const closePlayer = (e)=>{
        if(e.target === player.current){
            setPlayState(false);
        }
    }
     

  return (
    <div className={`video-player ${playState ? '' : 'hide'}`} ref={player}
    onClick={closePlayer}>    {/* hide is a class in videoplayer.css file */}
    <video src={video} autoPlay loop  muted controls></video>
    </div>
  )
}

export default VideoPlayer