// import React, { useEffect, useState } from "react";
// import "./sidebar.css";
// import SidebarButton from "./SidebarButton";
// import { MdFavorite } from "react-icons/md";
// import { FaGripfire, FaPlay } from "react-icons/fa";
// import { FaSignOutAlt } from "react-icons/fa";
// import { IoLibrary } from "react-icons/io5";
// import { MdSpaceDashboard } from "react-icons/md";
// import apiClient from "../../spotify";

// function Sidebar() {
//   const [image, setImage] = useState("https://imgs.search.brave.com/5JZAjLNcMKhWWnnY6JY06UBFAoQlTWKYTs1SAQB9kCw/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aXN0b2NrcGhvdG8u/Y29tL3Jlc291cmNl/cy9pbWFnZXMvUGhv/dG9GVExQL1AzLWlT/dG9jay1TRVBULTIx/NjIxMzQzMjUuanBn")
//   useEffect(()=>{
//   apiClient.get("me").then((response)=>{
//   setImage(response.data.images[0].url)
//   })
//   },[]);
//   return <div className="sidebar-cont">
//     <img src={image} className="profile-image" alt="profile-imaage" />
//     <div>
//       <SidebarButton title="Feed" to="/feed" icon={<MdSpaceDashboard />} />
//       <SidebarButton title="Trending" to="/trending" icon={<FaGripfire />}/>
//       <SidebarButton title="Player" to="/player" icon={<FaPlay />} />
//       <SidebarButton title="Favorites" to="/favorites" icon={<MdFavorite />} />
//       <SidebarButton title="Library" to="/" icon={<IoLibrary />} />
//     </div>
//     <SidebarButton title="Sign Out" to="" icon={<FaSignOutAlt />} />
//   </div>
// }

// export default Sidebar;

import React, { useEffect, useState } from "react";
import "./sidebar.css";
import SidebarButton from "./SidebarButton";
import { MdFavorite } from "react-icons/md";
import { FaGripfire, FaPlay } from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";
import { IoLibrary } from "react-icons/io5";
import { MdSpaceDashboard } from "react-icons/md";
import apiClient from "../../spotify";

function Sidebar() {
  const [image, setImage] = useState(
    "https://dosbg3xlm0x1t.cloudfront.net/images/items/9784088748238/1200/9784088748238.jpg"
  );

  useEffect(() => {
    apiClient
      .get("me")
      .then((response) => {
        // Check if images exist and are not empty
        if (response.data.images && response.data.images.length > 0) {
          setImage(response.data.images[0].url);
        }
      })
      .catch((error) => {
        console.error("Error fetching profile image:", error);
      });
  }, []);

  return (
    <div className="sidebar-cont">
      <img src={image} className="profile-image" alt="profile-image" />
      <div>
        <SidebarButton title="Feed" to="/feed" icon={<MdSpaceDashboard />} />
        <SidebarButton title="Trending" to="/trending" icon={<FaGripfire />} />
        <SidebarButton title="Player" to="/player" icon={<FaPlay />} />
        <SidebarButton title="Favorites" to="/favorites" icon={<MdFavorite />} />
        <SidebarButton title="Library" to="/" icon={<IoLibrary />} />
      </div>
      <SidebarButton title="Sign Out" to="" icon={<FaSignOutAlt />} />
    </div>
  );
}

export default Sidebar;
