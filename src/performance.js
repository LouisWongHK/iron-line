/* Device-aware rendering budget for IRON LINE.
   Simulation continues at requestAnimationFrame cadence; only canvas painting is throttled.
*/
(()=>{"use strict";
 const mobile=()=>((window.matchMedia&&matchMedia("(max-width: 700px)").matches)||(navigator.maxTouchPoints>0&&innerWidth<=900));
 let lastPaint=0;
 const api={
  getDpr(){const cap=mobile()?1.5:2;return Math.min(window.devicePixelRatio||1,cap)},
  shouldRender(timestamp){if(document.hidden)return false;const interval=mobile()?1000/30:1000/60;if(timestamp-lastPaint<interval)return false;lastPaint=timestamp;return true},
  reset(){lastPaint=0}
 };
 window.IRON_LINE_PERF=api;
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)api.reset()});
})();