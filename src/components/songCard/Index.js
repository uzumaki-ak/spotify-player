import React from 'react';
import './songCard.css';
import AlbumImage from './albumImage';
import AlbumInfo from './albumInfo';

function SongCard({ album }) {
  console.log("Album Object in SongCard:", album); // Log the album object

  return (
    <div className='songCard-body flex'>
      <AlbumImage url={album?.images?.[0]?.url} /> {/* Check if this URL is valid */}
      <AlbumInfo album={album} />
    </div>
  );
}

export default SongCard;
