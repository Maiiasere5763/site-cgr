"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/motion/ThemeProvider";

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_base;
uniform vec3 u_accent;
uniform vec3 u_highlight;
uniform float u_is_light;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 m = u_mouse / u_resolution.xy;

  float dist = distance(uv, vec2(m.x, 1.0 - m.y));
  float light = smoothstep(0.62, 0.0, dist) * 0.22;

  float wave = sin(uv.x * 5.0 + u_time * 0.32) * cos(uv.y * 4.0 - u_time * 0.22);
  float gridX = smoothstep(0.986, 1.0, abs(sin(uv.x * 24.0)));
  float gridY = smoothstep(0.986, 1.0, abs(sin(uv.y * 16.0)));

  vec3 col = mix(
    u_base + u_accent * (0.04 + wave * 0.02 + light),
    u_base - u_accent * ((gridX + gridY) * 0.035),
    u_is_light
  );
  col = mix(
    col + u_accent * (gridX + gridY) * 0.06 + u_highlight * light * 0.16,
    col,
    u_is_light
  );

  gl_FragColor = vec4(col, 1.0);
}
`;

const PALETTES = {
  petrol: {
    dark: {
      // Azul petróleo 20x mais escuro (#000204)
      base: [0.0, 0.002, 0.005],
      accent: [0.008, 0.022, 0.034],
      highlight: [0.898, 0.663, 0.235],
    },
    light: {
      // Branco clínico hospitalar puro (#FFFFFF)
      base: [1.0, 1.0, 1.0],
      accent: [0.05, 0.08, 0.11],
      highlight: [1.0, 1.0, 1.0],
    },
  },
} as const;

export function ArchitecturalShaderCanvas({
  palette = "petrol",
}: {
  palette?: keyof typeof PALETTES;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolved } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    // biome-ignore lint/correctness/useHookAtTopLevel: WebGLRenderingContext.useProgram is a WebGL API, not a React hook
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const baseLoc = gl.getUniformLocation(program, "u_base");
    const accentLoc = gl.getUniformLocation(program, "u_accent");
    const highlightLoc = gl.getUniformLocation(program, "u_highlight");
    const isLightLoc = gl.getUniformLocation(program, "u_is_light");

    const colors = PALETTES[palette][resolved];
    const isLight = resolved === "light" ? 1.0 : 0.0;
    let mouseX = window.innerWidth * 0.55;
    let mouseY = window.innerHeight * 0.35;
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(canvas.clientWidth * dpr);
      canvas.height = Math.floor(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const onMouseMove = (e: MouseEvent) => {
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      mouseX = e.clientX * dpr;
      mouseY = e.clientY * dpr;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const start = performance.now();
    const render = (now: number) => {
      if (isVisible && !document.hidden) {
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, (now - start) * 0.001);
        gl.uniform2f(mouseLoc, mouseX, mouseY);
        gl.uniform3fv(baseLoc, colors.base);
        gl.uniform3fv(accentLoc, colors.accent);
        gl.uniform3fv(highlightLoc, colors.highlight);
        gl.uniform1f(isLightLoc, isLight);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [palette, resolved]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="h-full w-full opacity-95" />
    </div>
  );
}
