// import React, { useEffect, useState } from 'react'
// import './player.css'
// import { useLocation } from 'react-router-dom'
// import apiClient from "../../spotify"
// import SongCard from '../../components/songCard/Index';
// import Queue from '../../components/queue/Index';

// function Player() {
//   const location = useLocation();
//   const [track, setTrack] = useState([]);
//   const [currentTrack, setCurrentTrack] = useState({});
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect (()=>{
//   if(location.state){
//     apiClient.get("playlists/" + location.state?.id + "/tracks")
//     .then((res)=>{
//        setTrack(res.data.items);
//        setCurrentTrack(res.data.items[0].track);
//     })
//   }
//   },[location.state])
//   return (
//     <div className="screen-container flex">
//       <div className='left-player-body'>
      
//       </div>
//       <div className='right-player-body'>
//         <SongCard album={currentTrack.album} />
//         <Queue />
//       </div>
//     </div>
//   )
// }

// export default Player

import React, { useEffect, useState } from 'react';
import './player.css';
import { useLocation } from 'react-router-dom';
import apiClient from "../../spotify";
import SongCard from '../../components/songCard/Index';
import Queue from '../../components/queue/Index';
import AudioPlayer from '../../components/audioPlayer';
import Widgets from '../../components/widgets';

function Player() {
  const location = useLocation();
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch playlist tracks when component mounts or location changes
  useEffect(() => {
    if (location.state) {
      apiClient.get("playlists/" + location.state?.id + "/tracks")
        .then((res) => {
          setTracks(res.data.items || []); // Safely set tracks
          setCurrentTrack(res.data.items[0]?.track || null); // Safely set the first track
        })
        .catch((err) => console.error("Error fetching playlist tracks:", err));
    }
  }, [location.state]);

  // Update the current track when the index changes
  useEffect(() => {
    if (tracks.length > 0 && currentIndex < tracks.length) {
      setCurrentTrack(tracks[currentIndex].track);
    }
  }, [currentIndex, tracks]);

  return (
    <div className="screen-container flex">
      <div className='left-player-body'>
        <AudioPlayer  currentTrack={currentTrack} total={tracks} currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} />


        <Widgets artistId={currentTrack?.album?.artists[0]?.id} />


      </div>
      <div className='right-player-body'>
        {/* Render SongCard only if `currentTrack` and `currentTrack.album` are defined */}
        {currentTrack && currentTrack.album ? (
          <SongCard album={currentTrack.album} />
        ) : (
          <div>Loading...</div> // Show a loading message until the album is available
        )}
        <Queue tracks={tracks} setCurrentIndex={setCurrentIndex} />
      </div>
    </div>
  );
}

export default Player;
