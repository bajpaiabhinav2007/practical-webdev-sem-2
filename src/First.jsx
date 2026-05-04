import React from "react";


function First() {
  const [liked, setLiked] = React.useState(false);  
    const toggleLike = () => {
        setLiked(!liked);
    }
  return (
    <div>
      <button onClick={toggleLike} >
        {liked ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default First;