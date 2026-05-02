"use client";

import { motion } from "framer-motion";

export default function WorldMap() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none z-[2] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 3, delay: 0.5 }}
    >
      {/* Try loading user's image first, fallback to SVG globe */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/worldmap.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      {/* SVG Globe fallback - always visible as subtle layer */}
      <svg
        viewBox="0 0 800 800"
        className="w-[90vh] h-[90vh] max-w-[900px] max-h-[900px] opacity-[0.08]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Globe circle */}
        <circle cx="400" cy="400" r="380" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.5" />

        {/* Latitude lines */}
        {[-60, -30, 0, 30, 60].map((lat) => {
          const y = 400 - (lat / 90) * 350;
          const rx = Math.cos((lat * Math.PI) / 180) * 380;
          return (
            <ellipse
              key={`lat-${lat}`}
              cx="400"
              cy={y}
              rx={rx}
              ry={rx * 0.15}
              stroke="#c9a84c"
              strokeWidth="0.4"
              fill="none"
              opacity="0.4"
            />
          );
        })}

        {/* Longitude lines */}
        {[-60, -30, 0, 30, 60].map((lon) => {
          const rx = Math.abs(Math.sin((lon * Math.PI) / 180)) * 380;
          return (
            <ellipse
              key={`lon-${lon}`}
              cx="400"
              cy="400"
              rx={rx || 2}
              ry="380"
              stroke="#c9a84c"
              strokeWidth="0.4"
              fill="none"
              opacity="0.4"
            />
          );
        })}

        {/* Simplified continents with gold stroke */}
        {/* North America */}
        <path
          d="M 180 200 Q 160 180, 170 160 Q 190 140, 220 135 Q 250 130, 270 140 Q 285 150, 280 170 Q 275 190, 270 210 Q 265 230, 255 245 Q 245 258, 235 265 Q 225 272, 218 268 Q 210 260, 200 248 Q 190 235, 185 220 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.06"
        />

        {/* South America */}
        <path
          d="M 260 320 Q 270 310, 280 315 Q 290 325, 295 345 Q 298 370, 295 400 Q 290 430, 280 455 Q 272 470, 265 475 Q 258 472, 252 460 Q 246 440, 244 415 Q 242 390, 245 365 Q 248 340, 255 328 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.06"
        />

        {/* Europe */}
        <path
          d="M 390 165 Q 400 155, 415 158 Q 425 162, 430 175 Q 432 188, 425 198 Q 418 205, 408 208 Q 398 205, 392 195 Q 388 182, 390 170 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.08"
        />

        {/* UK */}
        <path
          d="M 375 170 Q 378 164, 383 166 Q 386 172, 384 178 Q 380 182, 376 178 Z"
          stroke="#c9a84c"
          strokeWidth="0.6"
          fill="#c9a84c"
          fillOpacity="0.1"
        />

        {/* Africa */}
        <path
          d="M 400 230 Q 415 225, 435 232 Q 450 245, 458 270 Q 462 300, 458 335 Q 452 365, 440 390 Q 428 405, 415 410 Q 402 405, 395 390 Q 388 370, 385 340 Q 382 310, 385 280 Q 388 250, 395 238 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.06"
        />

        {/* Middle East & Pakistan/India */}
        <path
          d="M 460 200 Q 475 192, 495 195 Q 510 200, 520 215 Q 525 235, 520 255 Q 512 270, 500 275 Q 488 272, 478 260 Q 468 245, 462 228 Q 458 212, 460 200 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.08"
        />

        {/* East Asia / China */}
        <path
          d="M 530 170 Q 550 158, 575 160 Q 598 168, 610 185 Q 615 205, 608 222 Q 598 235, 580 240 Q 562 238, 545 228 Q 535 215, 530 198 Q 528 182, 530 170 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.06"
        />

        {/* Japan */}
        <path
          d="M 622 180 Q 626 172, 632 176 Q 635 185, 632 195 Q 628 200, 624 196 Q 621 190, 622 180 Z"
          stroke="#c9a84c"
          strokeWidth="0.5"
          fill="#c9a84c"
          fillOpacity="0.08"
        />

        {/* Southeast Asia */}
        <path
          d="M 555 260 Q 570 255, 585 262 Q 595 275, 588 288 Q 578 295, 565 290 Q 555 280, 553 270 Z"
          stroke="#c9a84c"
          strokeWidth="0.6"
          fill="#c9a84c"
          fillOpacity="0.06"
        />

        {/* Australia */}
        <path
          d="M 580 380 Q 600 370, 625 375 Q 645 385, 650 405 Q 648 425, 635 438 Q 618 445, 600 440 Q 585 430, 578 412 Q 575 395, 580 380 Z"
          stroke="#c9a84c"
          strokeWidth="0.8"
          fill="#c9a84c"
          fillOpacity="0.06"
        />

        {/* Russia */}
        <path
          d="M 430 135 Q 460 120, 500 118 Q 545 120, 580 128 Q 610 138, 625 150 Q 620 158, 605 155 Q 575 148, 540 145 Q 500 142, 465 145 Q 440 148, 430 150 Z"
          stroke="#c9a84c"
          strokeWidth="0.6"
          fill="#c9a84c"
          fillOpacity="0.04"
        />

        {/* Greenland */}
        <path
          d="M 295 110 Q 308 100, 322 105 Q 328 115, 322 125 Q 312 130, 300 125 Q 293 118, 295 110 Z"
          stroke="#c9a84c"
          strokeWidth="0.5"
          fill="#c9a84c"
          fillOpacity="0.04"
        />

        {/* Glowing dots for key cities */}
        {/* Pakistan - Islamabad */}
        <circle cx="495" cy="230" r="3" fill="#c9a84c" opacity="0.6" />
        <circle cx="495" cy="230" r="6" fill="none" stroke="#c9a84c" strokeWidth="0.3" opacity="0.3" />

        {/* UK - London */}
        <circle cx="380" cy="172" r="2.5" fill="#c9a84c" opacity="0.6" />
        <circle cx="380" cy="172" r="5" fill="none" stroke="#c9a84c" strokeWidth="0.3" opacity="0.3" />

        {/* USA - New York area */}
        <circle cx="235" cy="210" r="2.5" fill="#c9a84c" opacity="0.6" />
        <circle cx="235" cy="210" r="5" fill="none" stroke="#c9a84c" strokeWidth="0.3" opacity="0.3" />
      </svg>
    </motion.div>
  );
}
