import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

interface OpeningCurtainProps {
  isCurtainsVisible: boolean;
  isScrollLocked: boolean;
  onStartAudio: () => void;
  onCurtainsPart?: () => void;
  onCardArrive: () => void;
  onUnlockScroll: () => void;
  onComplete: () => void;
}

const EASE_CALM = [0.25, 0.08, 0.25, 1] as const;

const VERTEX_SHADER_SRC = `
  attribute vec2 a_position;
  varying vec2 v_texCoord;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  }
`;

const FRAGMENT_SHADER_SRC = `
  precision mediump float;
  varying vec2 v_texCoord;
  uniform sampler2D u_video;
  uniform vec2 u_uvScale;
  uniform float u_keyStrength;

  void main() {
    // Crop bottom floor strip & corner sparkle watermark while centering wide desktop frames
    float ySpan = 0.85 * u_uvScale.y;
    float yOffset = (0.85 - ySpan) * 0.35;
    vec2 uv = vec2(
      (v_texCoord.x - 0.5) * u_uvScale.x + 0.5,
      v_texCoord.y * ySpan + yOffset
    );
    vec4 color = texture2D(u_video, uv);

    float maxC = max(color.r, max(color.g, color.b));
    float minC = min(color.r, min(color.g, color.b));
    float sat = maxC - minC;
    float luma = dot(color.rgb, vec3(0.299, 0.587, 0.114));

    // Key out the pure-white backdrop cleanly while keeping emerald velvet & gold embroidery opaque
    float key = smoothstep(0.76, 0.90, luma) * (1.0 - smoothstep(0.14, 0.30, sat));
    float alpha = clamp(1.0 - key * u_keyStrength, 0.0, 1.0);

    gl_FragColor = vec4(color.rgb, alpha);
  }
`;

interface GlResources {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  texture: WebGLTexture;
  vertexShader: WebGLShader;
  fragmentShader: WebGLShader;
  uvScaleLoc: WebGLUniformLocation | null;
  keyStrengthLoc: WebGLUniformLocation | null;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initWebGLKeyer(canvas: HTMLCanvasElement): GlResources | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (!buffer || !texture) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );

  const posLoc = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.useProgram(program);
  gl.clearColor(0, 0, 0, 0);

  return {
    gl,
    program,
    buffer,
    texture,
    vertexShader,
    fragmentShader,
    uvScaleLoc: gl.getUniformLocation(program, "u_uvScale"),
    keyStrengthLoc: gl.getUniformLocation(program, "u_keyStrength"),
  };
}

function releaseWebGL(res: GlResources | null) {
  if (!res) return;
  const { gl, program, buffer, texture, vertexShader, fragmentShader } = res;
  try {
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
  } catch {
    // Ignore context teardown errors
  }
}

/**
 * Seamless Velvet Curtain Video Compositor (`OpeningCurtain.tsx`):
 * - Idle: Instant `<img src="/images/curtain-panel.png" />` (zero black flash) while `<video>` preloads silently
 * - Tap: Starts Wedding Nasheed (`1.8s` ramp) + `video.play()` synchronously inside click handler
 * - Playback: 60fps WebGL luma-key `<canvas>` makes bright ivory center mist transparent cleanly over the
 *   live Bismillah & Countdown page, settling page scale `0.97 -> 1.0`, fading final `1.0s` smoothly, and
 *   falling back cleanly if WebGL or video stalls/fails.
 */
export const OpeningCurtain: React.FC<OpeningCurtainProps> = ({
  isCurtainsVisible,
  isScrollLocked,
  onStartAudio,
  onCurtainsPart,
  onCardArrive,
  onUnlockScroll,
  onComplete,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [hasFirstVideoFrame, setHasFirstVideoFrame] = useState(false);
  const [isCanvasFading, setIsCanvasFading] = useState(false);
  const [renderMode, setRenderMode] = useState<"webgl" | "video-fallback" | "poster-fallback">(
    "webgl",
  );
  const [posterFadeOut, setPosterFadeOut] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const isOpeningRef = useRef(false);
  const finishedRef = useRef(false);
  const handoffStartedRef = useRef(false);
  const arrivalTriggeredRef = useRef(false);
  const tapStartMsRef = useRef(0);
  const firstFrameSeenRef = useRef(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glRef = useRef<GlResources | null>(null);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const stopCompositeLoop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    releaseWebGL(glRef.current);
    glRef.current = null;
  };

  // Lock page vertical scrolling strictly while curtain overlay is active
  useEffect(() => {
    if (!isScrollLocked) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyOverflowY = document.body.style.overflowY;
    const prevHtmlOverflowY = document.documentElement.style.overflowY;

    document.body.style.overflow = "hidden";
    document.body.style.overflowY = "hidden";
    document.documentElement.style.overflowY = "hidden";

    return () => {
      document.body.style.overflow = prevBodyOverflow || "";
      document.body.style.overflowY = prevBodyOverflowY || "";
      document.documentElement.style.overflowY = prevHtmlOverflowY || "";
    };
  }, [isScrollLocked]);

  // Reset overlay state cleanly when "Replay Opening Cover" is triggered
  useEffect(() => {
    if (isCurtainsVisible) {
      isOpeningRef.current = false;
      finishedRef.current = false;
      handoffStartedRef.current = false;
      arrivalTriggeredRef.current = false;
      firstFrameSeenRef.current = false;
      setIsOpening(false);
      setShowSkip(false);
      setHasFirstVideoFrame(false);
      setIsCanvasFading(false);
      setPosterFadeOut(false);
      setRenderMode("webgl");

      if (videoRef.current) {
        videoRef.current.muted = true;
        videoRef.current.defaultMuted = true;
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    } else {
      clearAllTimers();
      stopCompositeLoop();
    }

    return () => {
      clearAllTimers();
      stopCompositeLoop();
    };
  }, [isCurtainsVisible]);

  const finishAndUnmount = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllTimers();
    stopCompositeLoop();

    if (videoRef.current) {
      videoRef.current.pause();
    }

    document.body.style.overflow = "";
    document.body.style.overflowY = "";
    document.documentElement.style.overflowY = "";
    onCurtainsPart?.();
    onCardArrive();
    onUnlockScroll();
    onComplete();
  };

  const triggerGracefulHandoff = (durationMs = 1000) => {
    if (handoffStartedRef.current) return;
    handoffStartedRef.current = true;
    setIsCanvasFading(true);
    onCurtainsPart?.();
    onCardArrive();
    onUnlockScroll();
    timersRef.current.push(window.setTimeout(finishAndUnmount, durationMs));
  };

  const triggerPosterFallbackOut = () => {
    setRenderMode("poster-fallback");
    setPosterFadeOut(true);
    onCurtainsPart?.();
    onCardArrive();
    onUnlockScroll();
    timersRef.current.push(window.setTimeout(finishAndUnmount, 1050));
  };

  const startWebGLCompositor = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) {
      setRenderMode("video-fallback");
      return;
    }

    if (!glRef.current) {
      glRef.current = initWebGLKeyer(canvas);
    }

    const res = glRef.current;
    if (!res) {
      setRenderMode("video-fallback");
      return;
    }

    const renderFrame = (now: number) => {
      if (finishedRef.current) return;

      const curVideo = videoRef.current;
      const curCanvas = canvasRef.current;
      const curRes = glRef.current;
      if (!curVideo || !curCanvas || !curRes) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = Math.max(1, Math.floor(curCanvas.clientWidth * dpr));
      const displayH = Math.max(1, Math.floor(curCanvas.clientHeight * dpr));
      if (curCanvas.width !== displayW || curCanvas.height !== displayH) {
        curCanvas.width = displayW;
        curCanvas.height = displayH;
      }

      if (curVideo.readyState >= 2 && curVideo.videoWidth > 0 && curVideo.videoHeight > 0) {
        if (!firstFrameSeenRef.current && curVideo.currentTime > 0.02) {
          firstFrameSeenRef.current = true;
          setHasFirstVideoFrame(true);
        }

        const elapsedSec = Math.max(0, (now - tapStartMsRef.current) / 1000);
        // Ramps smoothly 0.0 -> 1.0 early (0.15s -> 0.55s after tap) so center opens cleanly on first split
        const keyStrength = Math.min(1, Math.max(0, (elapsedSec - 0.15) / 0.4));
        const duration = Number.isFinite(curVideo.duration) && curVideo.duration > 0 ? curVideo.duration : 10;
        const progress = Math.min(1, Math.max(0, curVideo.currentTime / duration));

        if (!arrivalTriggeredRef.current && progress >= 0.16) {
          arrivalTriggeredRef.current = true;
          onCurtainsPart?.();
          onCardArrive();
        }

        // Start smooth 0.9s canvas fade-out once curtains finish parting (~4.0s) instead of holding to 10s
        if (!handoffStartedRef.current && (curVideo.currentTime >= 4.0 || duration - curVideo.currentTime <= 0.9)) {
          triggerGracefulHandoff(900);
        }

        const { gl } = curRes;
        gl.viewport(0, 0, displayW, displayH);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const canvasAspect = displayW / displayH;
        const videoAspect = curVideo.videoWidth / (curVideo.videoHeight * 0.85);
        const uvScaleX = canvasAspect < videoAspect ? Math.min(1.0, (canvasAspect / videoAspect) * 1.14) : 1.0;
        const uvScaleY = canvasAspect > videoAspect ? videoAspect / canvasAspect : 1.0;

        gl.useProgram(curRes.program);
        gl.bindTexture(gl.TEXTURE_2D, curRes.texture);
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, curVideo);
        } catch {
          setRenderMode("video-fallback");
          return;
        }

        if (curRes.uvScaleLoc) gl.uniform2f(curRes.uvScaleLoc, uvScaleX, uvScaleY);
        if (curRes.keyStrengthLoc) gl.uniform1f(curRes.keyStrengthLoc, keyStrength);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!curVideo.ended && !finishedRef.current) {
        rafRef.current = window.requestAnimationFrame(renderFrame);
      }
    };

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(renderFrame);
  };

  const handleTriggerOpen = () => {
    if (isOpeningRef.current) return;
    // 1. Start persistent root <audio> SYNCHRONOUSLY on the very first line of tap handler
    onStartAudio();

    isOpeningRef.current = true;
    tapStartMsRef.current = performance.now();
    setIsOpening(true);

    if (shouldReduceMotion) {
      triggerPosterFallbackOut();
      return;
    }

    // Quiet Skip text link after 0.6s
    timersRef.current.push(
      window.setTimeout(() => {
        setShowSkip(true);
      }, 600),
    );

    const video = videoRef.current;
    if (!video || renderMode === "poster-fallback") {
      triggerPosterFallbackOut();
      return;
    }

    // Enforce muted & defaultMuted DOM properties before play() so mobile browsers never delay <audio>
    video.muted = true;
    video.defaultMuted = true;

    // 2. Call video.play() synchronously inside tap handler (muted + playsInline)
    try {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          triggerPosterFallbackOut();
        });
      }
    } catch {
      triggerPosterFallbackOut();
      return;
    }

    // Start 60fps WebGL compositor immediately (falls back automatically to video-fallback if WebGL unavailable)
    if (renderMode === "webgl") {
      startWebGLCompositor();
    }

    // Stall guard: if video fails to advance within 3.2s (slow mobile buffer/codec fault), never freeze
    timersRef.current.push(
      window.setTimeout(() => {
        const cur = videoRef.current;
        if (!finishedRef.current && (!cur || cur.currentTime < 0.05)) {
          triggerPosterFallbackOut();
        }
      }, 3200),
    );

    // Final safety unmount after trimmed 4.0s hold + 0.9s fade
    const safetyMs =
      Number.isFinite(video.duration) && video.duration > 0
        ? Math.min(Math.ceil(video.duration * 1000) + 300, 5600)
        : 5600;
    timersRef.current.push(
      window.setTimeout(() => {
        if (!finishedRef.current) {
          finishAndUnmount();
        }
      }, safetyMs),
    );
  };

  return (
    <AnimatePresence>
      {isCurtainsVisible && (
        <motion.div
          key="webgl-curtain-video-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE_CALM } }}
          onClick={handleTriggerOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleTriggerOpen();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Tap anywhere on the emerald velvet curtains to open Owais and Fatima Wedding Invitation"
          tabIndex={0}
          className={`fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden select-none focus:outline-none ${
            isScrollLocked ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
          }`}
        >
          {/* Layer 1: Instant Closed Velvet Curtain Image (zero black flash before tap or video decode) */}
          <motion.img
            src="/images/curtain-panel.png"
            alt="Closed deep forest-emerald velvet wedding curtains"
            initial={false}
            animate={{
              opacity:
                renderMode === "poster-fallback"
                  ? posterFadeOut
                    ? 0
                    : 1
                  : hasFirstVideoFrame || isCanvasFading
                    ? 0
                    : 1,
            }}
            transition={{
              duration: renderMode === "poster-fallback" ? 1.0 : 0.3,
              ease: EASE_CALM,
            }}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover scale-[1.06]"
          />

          {/* Preloaded Muted Curtain Video Source (no duplicate poster fetch since curtain-panel.png img sits directly above) */}
          <motion.video
            ref={videoRef}
            src="/videos/curtain-open.mp4"
            muted
            playsInline
            preload="auto"
            crossOrigin="anonymous"
            aria-hidden="true"
            animate={{
              opacity:
                renderMode === "video-fallback" && hasFirstVideoFrame && !isCanvasFading ? 1 : 0,
            }}
            transition={{
              duration: isCanvasFading ? 0.9 : 0.25,
              ease: EASE_CALM,
            }}
            onError={() => {
              if (isOpeningRef.current) {
                triggerPosterFallbackOut();
              } else {
                setRenderMode("poster-fallback");
              }
            }}
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              if (!firstFrameSeenRef.current && vid.currentTime > 0.02) {
                firstFrameSeenRef.current = true;
                setHasFirstVideoFrame(true);
              }
              if (renderMode === "video-fallback" && vid.duration > 0) {
                const progress = vid.currentTime / vid.duration;
                if (!arrivalTriggeredRef.current && progress >= 0.16) {
                  arrivalTriggeredRef.current = true;
                  onCurtainsPart?.();
                  onCardArrive();
                }
                if (!handoffStartedRef.current && (vid.currentTime >= 4.0 || vid.duration - vid.currentTime <= 0.9)) {
                  triggerGracefulHandoff(900);
                }
              }
            }}
            onEnded={() => {
              finishAndUnmount();
            }}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover scale-[1.06] ${
              renderMode === "video-fallback" ? "z-20" : "-z-10"
            }`}
          />

          {/* Layer 2: 60fps WebGL Luma-Key Canvas Compositor */}
          {renderMode === "webgl" && (
            <motion.div
              initial={false}
              animate={{
                opacity: !hasFirstVideoFrame ? 0 : isCanvasFading ? 0 : 1,
              }}
              transition={{
                duration: isCanvasFading ? 0.9 : 0.22,
                ease: EASE_CALM,
              }}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            >
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="block h-full w-full"
              />
            </motion.div>
          )}

          {/* Layer 3: Minimal Idle Overlay UI (pt-16 Bismillah & pb-16 Tap to Open pill) */}
          <motion.div
            animate={isOpening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_CALM }}
            className="pointer-events-none relative z-30 flex h-full w-full flex-col items-center justify-between px-6 pt-16 pb-16 text-center"
          >
            <div className="inline-flex items-center justify-center rounded-full border border-[#E6C682]/35 bg-[#082419]/58 px-6 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.48)]">
              <p
                dir="rtl"
                style={{
                  color: "#E6C682",
                  textShadow: "0 2px 14px rgba(0, 0, 0, 0.85)",
                }}
                className="font-arabic text-[26px] sm:text-[30px] leading-relaxed"
              >
                {weddingConfig.verses.bismillahArabic}
              </p>
            </div>

            <div className="relative inline-flex flex-col items-center rounded-full border border-[#E6C682]/40 bg-[#0B2E21]/55 px-8 py-3 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.52)]">
              {!shouldReduceMotion && !isOpening && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [0.97, 1.1, 0.97], opacity: [0.25, 0.58, 0.25] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute -inset-2 rounded-full border border-[#FFE9B0]/45"
                />
              )}
              <p
                style={{
                  color: "#FBF8F1",
                  textShadow: "0 2px 14px rgba(0, 0, 0, 0.8)",
                }}
                className="font-serif italic text-[27px] sm:text-[31px] font-medium leading-tight tracking-wide"
              >
                Tap to Open
              </p>
              <p
                style={{ color: "#E6C682" }}
                className="mt-1 font-sans text-[10px] font-medium tracking-[0.22em] uppercase"
              >
                With Wedding Nasheed
              </p>
            </div>
          </motion.div>

          {/* Quiet Skip pill (0.6s after tap) with subtle dark backing for legibility over both dark velvet & pale ivory */}
          {showSkip && (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.78 }}
              whileHover={{ opacity: 1 }}
              onClick={(e) => {
                e.stopPropagation();
                finishAndUnmount();
              }}
              aria-label="Skip curtain opening"
              className="pointer-events-auto fixed bottom-6 right-5 z-[60] rounded-full border border-[#D4AF6A]/45 bg-[#0E3A2B]/72 px-3.5 py-1.5 backdrop-blur-sm font-sans text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#FBF8F1] shadow-[0_4px_14px_rgba(0,0,0,0.35)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C682]"
            >
              Skip
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
