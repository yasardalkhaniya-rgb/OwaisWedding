import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ScratchToRevealProps {
  onRevealed?: () => void;
}

export const ScratchToReveal: React.FC<ScratchToRevealProps> = ({ onRevealed }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const width = 228;
    const height = 166;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // Paint metallic cobalt-sapphire & silver-pewter glitter foil coating
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#324F87");
    grad.addColorStop(0.35, "#7E94A6");
    grad.addColorStop(0.65, "#C7D0DC");
    grad.addColorStop(1, "#2A467A");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle speckled zari glitter flecks across scratch foil
    for (let i = 0; i < 420; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 1.4 + 0.3;
      ctx.fillStyle =
        i % 3 === 0
          ? "rgba(255, 255, 255, 0.55)"
          : i % 3 === 1
            ? "rgba(226, 204, 165, 0.5)"
            : "rgba(15, 19, 27, 0.25)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(15, 19, 27, 0.65)";
    ctx.font = '600 11px "Cinzel", Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", width / 2, height / 2 + 4);
  }, [revealed]);

  const completeReveal = () => {
    if (revealed) return;
    setRevealed(true);
    onRevealed?.();
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const total = imgData.length / 4;
      for (let i = 3; i < imgData.length; i += 16) {
        if (imgData[i] < 128) cleared += 4;
      }
      if (cleared / total >= 0.32) {
        completeReveal();
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-[166px] w-[228px] items-center justify-center overflow-hidden rounded-[26px] border-2 border-[#C6A87C]/65 bg-gradient-to-b from-[#FAF6F0] via-[#F4EBE2] to-[#EFE2D7] shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
        {/* Inner Champagne Filigree Border */}
        <div className="pointer-events-none absolute inset-1.5 rounded-[19px] border border-[#C6A87C]/45" />

        {/* Underlying Invitation Date Reveal */}
        <div className="relative z-0 px-3 text-center text-[#0F131B]">
          <p className="font-display italic text-sm text-[#2F518F]">You&apos;re Invited!</p>
          <p className="mt-1 font-display text-xl font-bold leading-tight text-[#0F131B]">
            10 &amp; 11 Jan 2027
          </p>
          <div className="my-1.5 mx-auto h-px w-16 bg-[#C6A87C]/70" />
          <p className="font-engraved text-[9.5px] tracking-[0.14em] uppercase text-[#5E4A32] font-semibold">
            Nikah (Sun) · Walima (Mon)
          </p>
          <p className="mt-0.5 text-[10.5px] text-[#4B5362]">Jogeshwari West, Mumbai</p>
        </div>

        {/* Interactive Scratch Canvas Coating */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              e.stopPropagation();
              isDrawingRef.current = true;
              (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              e.stopPropagation();
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
            }}
            className="absolute inset-0 z-10 h-full w-full cursor-crosshair touch-none"
          />
        )}

        {/* Celebration Sparkles on Reveal */}
        {revealed && !shouldReduceMotion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0], scale: [0.7, 1.25, 1.4] }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            <div className="h-24 w-24 rounded-full border-2 border-[#E2CCA5]/70" />
          </motion.div>
        )}
      </div>

      {/* Accessible Tap Fallback */}
      {!revealed ? (
        <button
          type="button"
          onClick={completeReveal}
          className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#C6A87C]/40 bg-[#152036]/80 px-3 py-1 text-[10px] font-medium text-[#E2CCA5] hover:bg-[#1E2E4E] transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Scratch above or tap to reveal</span>
        </button>
      ) : (
        <p className="mt-2 font-display italic text-xs text-[#E2CCA5]">
          Let the celebration begin ✨
        </p>
      )}
    </div>
  );
};
