import React, { useState } from 'react';
import { HeartIcon as HeartOutline, ChatBubbleOvalLeftIcon, ShareIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

const ReelsFeed = ({ videos }) => {
  return (
    <div className="h-[600px] overflow-y-auto snap-y snap-mandatory bg-black rounded-xl custom-scrollbar relative">
      {videos.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400 flex-col">
              <span className="text-4xl mb-2">🎥</span>
              <p>No manifestos uploaded yet.</p>
          </div>
      ) : (
        videos.map((video) => (
            <Reel key={video.id} video={video} />
        ))
      )}
    </div>
  );
};

const Reel = ({ video }) => {
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(video.views ? Math.floor(video.views * 0.1) : 0);

    const handleLike = () => {
        setLiked(!liked);
        setLikesCount(liked ? likesCount - 1 : likesCount + 1);
    };

    return (
        <div className="h-full w-full snap-start relative flex bg-gray-900 border-b border-gray-800">
            {/* Simulated Video Player */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                {video.thumbnailUrl ? (
                    <img src={video.thumbnailUrl} alt="Thumbnail" className="w-full h-full object-cover opacity-60" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-b from-gray-800 to-black flex items-center justify-center">
                         <span className="text-gray-500">▶ Playing Video</span>
                    </div>
                )}
            </div>

            {/* Overlay UI */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 z-10">
                <div className="flex justify-between items-end">
                    <div className="flex-1 pr-12">
                         <h4 className="text-white font-bold text-lg mb-1">{video.candidateName || 'Candidate'}</h4>
                         <p className="text-gray-300 text-sm mb-2">{video.caption}</p>
                         
                         {/* Translated Caption */}
                         {video.translatedCaption && (
                             <div className="bg-black/50 p-2 rounded text-xs text-yellow-300 border border-yellow-500/30">
                                 <span className="block text-[10px] text-gray-400 mb-0.5">AAI Auto-Translate (Tamil):</span>
                                 {video.translatedCaption}
                             </div>
                         )}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col items-center gap-6 pb-4">
                        <button onClick={handleLike} className="flex flex-col items-center group">
                            {liked ? (
                                <HeartSolid className="w-8 h-8 text-red-500 drop-shadow-md transform scale-110 transition-transform" />
                            ) : (
                                <HeartOutline className="w-8 h-8 text-white drop-shadow-md group-hover:scale-110 transition-transform" />
                            )}
                            <span className="text-white text-xs mt-1 drop-shadow-md font-medium">{likesCount.toLocaleString()}</span>
                        </button>
                        <button className="flex flex-col items-center group">
                            <ChatBubbleOvalLeftIcon className="w-8 h-8 text-white drop-shadow-md group-hover:scale-110 transition-transform" />
                            <span className="text-white text-xs mt-1 drop-shadow-md font-medium">84</span>
                        </button>
                        <button className="flex flex-col items-center group">
                            <ShareIcon className="w-8 h-8 text-white drop-shadow-md group-hover:scale-110 transition-transform" />
                            <span className="text-white text-xs mt-1 drop-shadow-md font-medium">Share</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReelsFeed;
