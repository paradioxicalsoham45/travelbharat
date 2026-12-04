// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Gallery({ images = [], name }) {
//   const [active, setActive] = useState(0);
//   const [isFullscreen, setIsFullscreen] = useState(false);

//   if (!images.length) {
//     return <div className="h-64 rounded-lg bg-gray-200" />;
//   }
//   const current = images[active] || images[0];

//   return (
//     <div>
//       {/* Main Image with Bottom-Right Fullscreen Button */}
//       <div className="relative overflow-hidden rounded-lg bg-gray-100">
//         <AnimatePresence mode="wait">
//           <motion.img
//             key={active}
//             src={current.url}
//             alt={current.caption || name}
//             initial={{ opacity: 0, scale: 1.02 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25, ease: "easeOut" }}
//             className="w-full h-72 sm:h-96 object-cover rounded-lg bg-gray-100"
//           />
//         </AnimatePresence>

//         <button
//           type="button"
//           onClick={() => setIsFullscreen(true)}
//           aria-label="View fullscreen"
//           className="absolute bottom-3 right-3 p-2.5 rounded-full cursor-pointer bg-gray-100/90 backdrop-blur-sm text-orange-500 border border-gray-200 shadow-md hover:bg-white hover:text-orange-600 hover:scale-105 active:scale-95 transition-all"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-5 w-5"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2.2}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
//             />
//           </svg>
//         </button>
//       </div>

//       {/* Thumbnails */}
//       {images.length > 1 && (
//         <div className="flex gap-2 mt-3 overflow-x-auto">
//           {images.map((img, i) => (
//             <button
//               key={i}
//               onClick={() => setActive(i)}
//               className={`shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
//                 i === active ? "border-orange-500" : "border-transparent"
//               }`}
//             >
//               <img
//                 src={img.url}
//                 alt={img.caption || name}
//                 className="h-16 w-24 object-cover cursor-pointer"
//               />
//             </button>
//           ))}
//         </div>
//       )}

//       {/* Caption */}
//       {current.caption && (
//         <AnimatePresence mode="wait">
//           <motion.p
//             key={active}
//             initial={{ opacity: 0, y: 4 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             className="text-sm text-gray-500 mt-2"
//           >
//             {current.caption}
//           </motion.p>
//         </AnimatePresence>
//       )}

//       {/* Fullscreen Modal */}
//       <AnimatePresence>
//         {isFullscreen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             onClick={() => setIsFullscreen(false)}
//             className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
//           >
//             <button
//               type="button"
//               onClick={() => setIsFullscreen(false)}
//               aria-label="Close fullscreen"
//               className="absolute top-5 right-5 p-2.5 rounded-full bg-gray-100/90 backdrop-blur-sm cursor-pointer text-orange-500 border border-gray-200 shadow-lg hover:bg-white hover:text-orange-600 hover:scale-105 active:scale-95 transition-all"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//                 strokeWidth={2.5}
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>

//             <motion.img
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               src={current.url}
//               alt={current.caption || name}
//               onClick={(e) => e.stopPropagation()}
//               className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
//             />
//             {current.caption && (
//               <p
//                 onClick={(e) => e.stopPropagation()}
//                 className="text-sm text-gray-300 mt-3 text-center"
//               >
//                 {current.caption}
//               </p>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery({ images = [], name }) {
  const [active, setActive] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Automatically slide images every 3 seconds
  useEffect(() => {
    if (images.length <= 1 || isFullscreen) return;

    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length, isFullscreen]);

  // Reset active image if the gallery receives new images
  useEffect(() => {
    setActive(0);
  }, [images]);

  if (!images.length) {
    return <div className="h-64 rounded-lg bg-gray-200" />;
  }

  const current = images[active] || images[0];

  return (
    <div>
      {/* Main Image */}
      <div className="relative overflow-hidden rounded-lg bg-gray-100">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={current.url}
            alt={current.caption || name}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full h-72 sm:h-96 object-cover rounded-lg bg-gray-100"
          />
        </AnimatePresence>

        {/* Fullscreen Button */}
        <button
          type="button"
          onClick={() => setIsFullscreen(true)}
          aria-label="View fullscreen"
          className="absolute bottom-3 right-3 p-2.5 rounded-full cursor-pointer bg-gray-100/90 backdrop-blur-sm text-orange-500 border border-gray-200 shadow-md hover:bg-white hover:text-orange-600 hover:scale-105 active:scale-95 transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
            />
          </svg>
        </button>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                i === active ? "border-orange-500" : "border-transparent"
              }`}
            >
              <img
                src={img.url}
                alt={img.caption || name}
                className="h-16 w-24 object-cover cursor-pointer"
              />
            </button>
          ))}
        </div>
      )}

      {/* Caption */}
      {current.caption && (
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-sm text-gray-500 mt-2"
          >
            {current.caption}
          </motion.p>
        </AnimatePresence>
      )}

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsFullscreen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-gray-100/90 backdrop-blur-sm cursor-pointer text-orange-500 border border-gray-200 shadow-lg hover:bg-white hover:text-orange-600 hover:scale-105 active:scale-95 transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              src={current.url}
              alt={current.caption || name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            />

            {current.caption && (
              <p
                onClick={(e) => e.stopPropagation()}
                className="text-sm text-gray-300 mt-3 text-center"
              >
                {current.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
