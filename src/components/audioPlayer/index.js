// src/components/audioPlayer/index.js
import React, { useEffect, useRef, useState, useCallback } from "react";
import "./audioPlayer.css";
import ProgressCircle from "./progressCircle";
import WaveAnimation from "./waveAnimation";
import Controls from "./control";

function AudioPlayer({ currentTrack, currentIndex, setCurrentIndex, total }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackProgress, setTrackProgress] = useState(0);

  // Derive the current preview URL (may be undefined)
  const audioSrc = total[currentIndex]?.track.preview_url;

  // We'll lazily create the Audio object when audioSrc first becomes available
  const audioRef = useRef(null);
  const intervalRef = useRef(null);
  const isFirstLoad = useRef(true);

  // Utility to zero-pad seconds
  const addZero = (n) => (n > 9 ? "" + n : "0" + n);

  // Advance to next track
  const handleNext = useCallback(() => {
    setCurrentIndex((idx) =>
      idx < total.length - 1 ? idx + 1 : 0
    );
  }, [total.length, setCurrentIndex]);

  // Go back to previous track
  const handlePrev = useCallback(() => {
    setCurrentIndex((idx) =>
      idx > 0 ? idx - 1 : total.length - 1
    );
  }, [total.length, setCurrentIndex]);

  // Start our interval timer to update progress
  const startTimer = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (audioRef.current.ended) {
        handleNext();
      } else {
        setTrackProgress(audioRef.current.currentTime);
      }
    }, 1000);
  }, [handleNext]);

  // Whenever the audioSrc changes, (re)initialize the audio element
  useEffect(() => {
    // Clean up any existing audio & timer
    if (audioRef.current) {
      audioRef.current.pause();
      clearInterval(intervalRef.current);
    }

    // If there's no preview URL, bail out
    if (!audioSrc) {
      audioRef.current = null;
      setTrackProgress(0);
      return;
    }

    // Create new audio element
    audioRef.current = new Audio(audioSrc);
    setTrackProgress(0);

    // If this isn't our very first load, auto-play
    if (!isFirstLoad.current) {
      setIsPlaying(true);
      audioRef.current
        .play()
        .then(startTimer)
        .catch((err) => console.warn("Playback failed:", err));
    } else {
      isFirstLoad.current = false;
    }

    // Cleanup when track changes unmounted
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      clearInterval(intervalRef.current);
    };
  }, [audioSrc, startTimer]);

  // Whenever `isPlaying` toggles, play or pause the current audio
  useEffect(() => {
    if (!audioRef.current) return; // nothing to do

    if (isPlaying) {
      audioRef.current
        .play()
        .then(startTimer)
        .catch((err) => console.warn("Playback failed:", err));
    } else {
      audioRef.current.pause();
      clearInterval(intervalRef.current);
    }
  }, [isPlaying, startTimer]);

  // Clean up when unmounting the component
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      clearInterval(intervalRef.current);
    };
  }, []);

  // Calculate current % for the progress circle
  const duration = audioRef.current?.duration || 0;
  const currentPercentage = duration
    ? (trackProgress / duration) * 100
    : 0;

  // Gather artist names
  const artists = currentTrack?.album?.artists
    ?.map((a) => a.name)
    .join(" | ");

  return (
    <div className="player-body flex">
      {!audioSrc && (
        <div className="no-source">
          <p>No preview available for this track.</p>
        </div>
      )}
      <div className="player-left-body">
        <ProgressCircle
          percentage={currentPercentage}
          isPlaying={isPlaying}
          image={currentTrack?.album?.images[0]?.url}
          size={300}
          color="#C96850"
        />
      </div>
      <div className="player-right-body flex">
        <p className="song-title">{currentTrack?.name}</p>
        <p className="song-artist">{artists}</p>
        <div className="player-right-bottom flex">
          <div className="song-duration flex">
            <p className="duration">
              0:{addZero(Math.round(trackProgress))}
            </p>
            <WaveAnimation isPlaying={isPlaying} />
            <p className="duration">0:{addZero(Math.round(duration || 0))}</p>
          </div>
          <Controls
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            handleNext={handleNext}
            handlePrev={handlePrev}
          />
        </div>
      </div>
    </div>
  );
}

export default AudioPlayer;
