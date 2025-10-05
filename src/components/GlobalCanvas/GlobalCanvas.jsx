"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function GlobalCanvas() {
  const heroCanvasRef = useRef(null);
  const fireflyCanvasRef = useRef(null);

  // Hero Three.js shader effect (moved from Home page)
  useEffect(() => {
    if (!window.WebGLRenderingContext) return;

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.41, 289.8))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                         mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float value = 0.0; float amplitude = 0.5; float frequency = 2.0;
        for(int i = 0; i < 4; ++i) { value += amplitude * noise(p); p *= frequency; amplitude *= 0.5; }
        return value;
      }
      void main() {
        vec2 uv = (vUv - 0.5) * uResolution.y / uResolution.x;
        vec2 mouseUv = (uMouse / uResolution - 0.5) * uResolution.y / uResolution.x;
        float mouseDist = length(uv - mouseUv) * 2.0;
        float mouseEffect = 1.0 - smoothstep(0.0, 0.4, mouseDist);
        float rippleStrength = 0.05;
        float ripple = sin(mouseDist * 1.0 - uTime * 2.0) * (1.0 - smoothstep(0.0, 0.4, mouseDist)) * rippleStrength;
        vec2 distortedUv = uv + normalize(uv - mouseUv) * ripple;
        float t = uTime * 0.1; float effect = 0.0; float offset = sin(distortedUv.y * 5.0 + t * 0.5) * 0.2;
        float angle = atan(distortedUv.y, distortedUv.x + offset) * 1.0;
        for (int i = 0; i < 4; i++) {
          float dist = length(distortedUv - vec2(0.0));
          float pulse = sin((dist * 50.0 + t * 1.5) + float(i) * 0.5) * 0.5 + 0.5;
          float wave = sin(distortedUv.x * 20.0 + t + float(i)) * 0.1;
          float lineThickness = 0.005;
          float brightness = 1.0 - smoothstep(0.0, lineThickness, abs(dist - wave) * 2.0);
          effect += brightness * pulse * (1.0 - abs(sin(angle * 1.5 + float(i) * 0.2)));
        }
        float noise1 = fbm(distortedUv * 1.5 + t);
        float noise2 = fbm(distortedUv * 3.0 - t * 0.5);
        float combinedNoise = noise1 + noise2;
        float noiseEffect = 1.0 - smoothstep(0.0, 0.1, abs(combinedNoise - 0.5));
        float combinedEffect = effect + noiseEffect * 0.5;
        vec3 finalColor = vec3(0.0);
        vec3 logoBlue = vec3(26.0/255.0, 105.0/255.0, 192.0/255.0);
        vec3 logoGreen = vec3(0.0/255.0, 187.0/255.0, 169.0/255.0);
        vec3 logoOrange = vec3(246.0/255.0, 108.0/255.0, 18.0/255.0);
        vec3 darkBg = vec3(0.0);
        finalColor = mix(darkBg, logoBlue, combinedEffect * 0.6);
        finalColor = mix(finalColor, logoGreen, combinedEffect * 0.5);
        finalColor = mix(finalColor, logoOrange, combinedEffect * 0.4);
        finalColor = mix(finalColor, vec3(1.0), pow(combinedEffect, 10.0));
        float mouseGlowDist = length(uv - mouseUv) * 2.0;
        float mouseGlow = 1.0 - smoothstep(0.0, 0.4, mouseGlowDist);
        mouseGlow *= mouseGlow;
        vec3 baseColor = finalColor;
        float alpha = 1.0 - (mouseGlow * 0.6);
        gl_FragColor = vec4(baseColor, alpha);
      }
    `;

    const canvas = heroCanvasRef.current;
    let renderer, scene, camera, plane, uniforms, clock, animationId;
    let isAnimating = true;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5); // cap DPR for mobile perf

    // Debounced resize/orientation handler
    let resizeRaf = null;
    function onWindowResize() {
      if (!renderer || !uniforms) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setPixelRatio(DPR);
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
    }
    function queueResize() {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(onWindowResize);
    }

    function handlePointerMove(e) {
      if (uniforms) {
        const x = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
        const y = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
        uniforms.uMouse.value.x = x;
        uniforms.uMouse.value.y = window.innerHeight - y;
      }
    }

    if (canvas) {
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 1;
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
      renderer.setPixelRatio(DPR);
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      uniforms = {
        uTime: { value: 0.0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uMouse: { value: new THREE.Vector2(0, 0) }
      };

      const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
      const geometry = new THREE.PlaneGeometry(2, 2);
      plane = new THREE.Mesh(geometry, material);
      scene.add(plane);
      clock = new THREE.Clock();

      window.addEventListener("resize", queueResize, { passive: true });
      window.addEventListener("orientationchange", queueResize, { passive: true });
      window.addEventListener("pointermove", handlePointerMove, { passive: true });

      // Pause animation when tab is hidden (saves battery on mobile)
      const visHandler = () => {
        if (document.hidden) {
          isAnimating = false;
          if (animationId) cancelAnimationFrame(animationId);
        } else {
          isAnimating = true;
          animate();
        }
      };
      document.addEventListener("visibilitychange", visHandler);

      function animate() {
        if (!isAnimating) return;
        uniforms.uTime.value = clock.getElapsedTime();
        renderer.render(scene, camera);
        animationId = requestAnimationFrame(animate);
      }
      animate();
    }

    return () => {
      window.removeEventListener("resize", queueResize);
      window.removeEventListener("orientationchange", queueResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", () => {});
      if (animationId) cancelAnimationFrame(animationId);
      if (plane) {
        plane.geometry.dispose();
        plane.material.dispose();
        scene.remove(plane);
      }
      if (renderer) renderer.dispose();
    };
  }, []);

  // Firefly animation (moved from Home page)
  useEffect(() => {
    const canvas = fireflyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let fireflies = [];
    let numFireflies = 20;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    function resizeCanvas() {
      // Keep style size in CSS pixels, buffer size scaled by DPR for crispness
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.width = Math.round(width * DPR);
      canvas.height = Math.round(height * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      // Adjust firefly population for small screens
      numFireflies = width < 480 ? 12 : width < 768 ? 18 : 30;
    }
    resizeCanvas();

    class Firefly {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 1;
        this.vx = Math.random() * 0.2 - 0.1;
        this.vy = Math.random() * 0.2 - 0.1;
        this.opacity = 0;
        this.fadeSpeed = 0.005;
        this.isFadingIn = true;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        if (this.isFadingIn) { this.opacity += this.fadeSpeed; if (this.opacity >= 1) this.isFadingIn = false; }
        else { this.opacity -= this.fadeSpeed; if (this.opacity <= 0) { this.isFadingIn = true; this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; } }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.shadowColor = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function initFireflies() {
      fireflies = [];
      for (let i = 0; i < numFireflies; i++) fireflies.push(new Firefly());
    }

    function animateFireflies() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const firefly of fireflies) { firefly.update(); firefly.draw(); }
      animationId = requestAnimationFrame(animateFireflies);
    }

    let resizeRaf = null;
    const queueResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeCanvas();
        initFireflies();
      });
    };
    window.addEventListener("resize", queueResize, { passive: true });
    window.addEventListener("orientationchange", queueResize, { passive: true });
    initFireflies();
    animateFireflies();

    return () => {
      window.removeEventListener("resize", queueResize);
      window.removeEventListener("orientationchange", queueResize);
      if (animationId) cancelAnimationFrame(animationId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, []);

  return (
    <>
      <canvas ref={heroCanvasRef} id="hero-canvas" className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none" />
      <canvas ref={fireflyCanvasRef} id="firefly-canvas" className="fixed top-0 left-0 w-full h-full z-10 pointer-events-none" />
    </>
  );
}
