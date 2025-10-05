"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const sphereRadius = 250;
const orangeColor = new THREE.Color(1.0, 0.5, 0.0);
const skyBlueColor = new THREE.Color(0.53, 0.81, 0.98);
const continuousRotationSpeedX = 0.0005;
const continuousRotationSpeedY = 0.001;
const rippleIntensity = 25.0;

const HeroTest = () => {
    const mountRef = useRef();
    const rendererRef = useRef();
    const animationRef = useRef();
    const stateRef = useRef({
        scene: null,
        camera: null,
        renderer: null,
        globeGroup: null,
        particles: null,
        geometry: null,
        material: null,
        particleCount: 0,
        mouseX: 0,
        mouseY: 0,
        windowHalfX: window.innerWidth / 2,
        windowHalfY: window.innerHeight / 2,
        raycaster: new THREE.Raycaster(),
        mouse: new THREE.Vector2(),
        invisibleSphere: null,
        rippleCenter: new THREE.Vector3(10000, 10000, 10000),
        isDragging: false,
        previousMousePosition: { x: 0, y: 0 }
    });

    useEffect(() => {
        const state = stateRef.current;

        // --- Core Three.js Setup ---
        state.scene = new THREE.Scene();
        state.scene.fog = new THREE.FogExp2(0x000000, 0.0008);

        state.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            1,
            1000
        );
        state.camera.position.z = 500;

        // Set alpha: true for transparent background
        state.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        state.renderer.setClearColor(0x000000, 0); // Fully transparent
        state.renderer.setPixelRatio(window.devicePixelRatio);
        state.renderer.setSize(window.innerWidth, window.innerHeight);
        rendererRef.current = state.renderer;
        mountRef.current.appendChild(state.renderer.domElement);

        state.globeGroup = new THREE.Group();
        state.scene.add(state.globeGroup);

        // Invisible sphere for raycasting
        const invisibleSphereGeometry = new THREE.SphereGeometry(sphereRadius, 64, 64);
        const invisibleSphereMaterial = new THREE.MeshBasicMaterial({ visible: false });
        state.invisibleSphere = new THREE.Mesh(invisibleSphereGeometry, invisibleSphereMaterial);
        state.globeGroup.add(state.invisibleSphere);

        // Load the Earth map texture to determine particle placement
        const textureLoader = new THREE.TextureLoader();
        textureLoader.load(
            "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
            (texture) => {
                createParticlesFromMap(texture);
            }
        );

        // --- Event Handlers ---
        function onWindowResize() {
            state.windowHalfX = window.innerWidth / 2;
            state.windowHalfY = window.innerHeight / 2;
            state.camera.aspect = window.innerWidth / window.innerHeight;
            state.camera.updateProjectionMatrix();
            state.renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function onDocumentMouseMove(event) {
            state.mouseX = event.clientX - state.windowHalfX;
            state.mouseY = event.clientY - state.windowHalfY;

            state.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            state.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            if (state.isDragging) {
                const deltaX = event.clientX - state.previousMousePosition.x;
                const deltaY = event.clientY - state.previousMousePosition.y;
                state.globeGroup.rotation.y += deltaX * 0.005;
                state.globeGroup.rotation.x += deltaY * 0.005;
            } else {
                state.raycaster.setFromCamera(state.mouse, state.camera);
                const intersects = state.raycaster.intersectObject(state.invisibleSphere);
                if (intersects.length > 0) {
                    state.rippleCenter.copy(intersects[0].point);
                } else {
                    state.rippleCenter.set(10000, 10000, 10000);
                }
            }
            state.previousMousePosition = {
                x: event.clientX,
                y: event.clientY
            };
        }

        function onDocumentMouseDown() {
            state.isDragging = true;
        }

        function onDocumentMouseUp() {
            state.isDragging = false;
        }

        function onDocumentWheel(event) {
            state.camera.position.z += event.deltaY * 0.1;
            state.camera.position.z = Math.max(100, Math.min(1000, state.camera.position.z));
        }

        window.addEventListener("resize", onWindowResize, false);
        window.addEventListener("mousemove", onDocumentMouseMove, false);
        window.addEventListener("mousedown", onDocumentMouseDown, false);
        window.addEventListener("mouseup", onDocumentMouseUp, false);
        window.addEventListener("wheel", onDocumentWheel, { passive: false });

        // --- Particle Creation ---
        function createParticlesFromMap(texture) {
            const tempCanvas = document.createElement("canvas");
            const tempContext = tempCanvas.getContext("2d");
            const mapWidth = 2048;
            const mapHeight = 1024;
            tempCanvas.width = mapWidth;
            tempCanvas.height = mapHeight;
            tempContext.drawImage(texture.image, 0, 0);
            const imageData = tempContext.getImageData(0, 0, mapWidth, mapHeight);
            const pixels = imageData.data;

            const geometry = new THREE.BufferGeometry();
            const positions = [];
            const initialPositions = [];
            const velocities = [];
            const sizes = [];
            const sampleDensity = 4;
            const minBrightness = 15;

            for (let y = 0; y < mapHeight; y += sampleDensity) {
                for (let x = 0; x < mapWidth; x += sampleDensity) {
                    const i = (y * mapWidth + x) * 4;
                    const r = pixels[i];
                    const g = pixels[i + 1];
                    const b = pixels[i + 2];
                    const brightness = (r + g + b) / 3;
                    if (brightness > minBrightness) {
                        const uvX = x / mapWidth;
                        const uvY = y / mapHeight;
                        const theta = uvY * Math.PI;
                        const phi = uvX * 2 * Math.PI;
                        const px = sphereRadius * Math.sin(theta) * Math.cos(phi);
                        const py = sphereRadius * Math.sin(theta) * Math.sin(phi);
                        const pz = sphereRadius * Math.cos(theta);
                        positions.push(px, py, pz);
                        initialPositions.push(px, py, pz);
                        velocities.push(0, 0, 0);
                        sizes.push(2 + Math.random() * 3);
                    }
                }
            }

            geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute("initialPosition", new THREE.Float32BufferAttribute(initialPositions, 3));
            geometry.setAttribute("velocity", new THREE.Float32BufferAttribute(velocities, 3));
            geometry.setAttribute("size", new THREE.Float32BufferAttribute(sizes, 1));
            state.particleCount = positions.length / 3;

            // Shader material for particles
            const material = new THREE.ShaderMaterial({
                uniforms: {
                    pointTexture: { value: new THREE.TextureLoader().load("https://threejs.org/examples/textures/sprites/disc.png") },
                    rippleCenter: { value: state.rippleCenter },
                    orangeColor: { value: orangeColor },
                    skyBlueColor: { value: skyBlueColor }
                },
                vertexShader: `
                    uniform sampler2D pointTexture;
                    uniform vec3 rippleCenter;
                    uniform vec3 orangeColor;
                    uniform vec3 skyBlueColor;
                    attribute float size;
                    attribute vec3 initialPosition;
                    attribute vec3 velocity;
                    varying vec3 vColor;
                    varying float vOpacity;

                    void main() {
                        vec3 pos = position;
                        float dist = distance(pos, rippleCenter);
                        float rippleStrength = 1.0 - smoothstep(0.0, 150.0, dist);
                        float displacement = distance(pos, initialPosition);
                        vColor = mix(vec3(1.0, 1.0, 1.0), orangeColor, rippleStrength);
                        vColor = mix(vColor, skyBlueColor, smoothstep(0.5, 1.0, rippleStrength));
                        vOpacity = 0.8 - smoothstep(1.0, 100.0, displacement);
                        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                        gl_PointSize = size * (300.0 / -mvPosition.z);
                        gl_Position = projectionMatrix * mvPosition;
                    }
                `,
                fragmentShader: `
                    uniform sampler2D pointTexture;
                    varying vec3 vColor;
                    varying float vOpacity;
                    void main() {
                        gl_FragColor = vec4(vColor, vOpacity);
                        gl_FragColor = gl_FragColor * texture2D(pointTexture, gl_PointCoord);
                    }
                `,
                transparent: true,
                blending: THREE.NormalBlending,
                depthTest: true
            });

            const particles = new THREE.Points(geometry, material);
            state.geometry = geometry;
            state.material = material;
            state.particles = particles;
            state.globeGroup.add(particles);

            animate();
        }

        // --- Animation Loop ---
        function animate() {
            animationRef.current = requestAnimationFrame(animate);
            render();
        }

        function render() {
            if (!state.geometry || !state.geometry.attributes.position) {
                state.renderer.render(state.scene, state.camera);
                return;
            }
            const positions = state.geometry.attributes.position.array;
            const initialPositions = state.geometry.attributes.initialPosition.array;
            const velocities = state.geometry.attributes.velocity.array;
            const deltaTime = 0.01;

            if (!state.isDragging) {
                state.globeGroup.rotation.x += continuousRotationSpeedX;
                state.globeGroup.rotation.y += continuousRotationSpeedY;
            }

            for (let i = 0; i < state.particleCount; i++) {
                const i3 = i * 3;
                const pos = new THREE.Vector3(positions[i3], positions[i3 + 1], positions[i3 + 2]);
                const initialPos = new THREE.Vector3(initialPositions[i3], initialPositions[i3 + 1], initialPositions[i3 + 2]);
                const vel = new THREE.Vector3(velocities[i3], velocities[i3 + 1], velocities[i3 + 2]);
                const rippleCenterLocal = state.rippleCenter.clone().applyMatrix4(state.globeGroup.matrixWorld);

                const gravityForce = initialPos.clone().sub(pos).multiplyScalar(0.05);
                let rippleForce = new THREE.Vector3(0, 0, 0);
                const dist = pos.distanceTo(rippleCenterLocal);
                if (dist < 150) {
                    const strength = 1.0 - dist / 150;
                    rippleForce = pos.clone().sub(rippleCenterLocal).normalize().multiplyScalar(strength * rippleIntensity);
                }

                vel.add(gravityForce).add(rippleForce);
                vel.multiplyScalar(0.98);
                pos.add(vel.clone().multiplyScalar(deltaTime * 10));

                positions[i3] = pos.x;
                positions[i3 + 1] = pos.y;
                positions[i3 + 2] = pos.z;
                velocities[i3] = vel.x;
                velocities[i3 + 1] = vel.y;
                velocities[i3 + 2] = vel.z;
            }
            state.geometry.attributes.position.needsUpdate = true;
            state.geometry.attributes.velocity.needsUpdate = true;
            state.material.uniforms.rippleCenter.value = state.rippleCenter;

            state.camera.position.x += (state.mouseX / 20 - state.camera.position.x) * 0.05;
            state.camera.position.y += (-state.mouseY / 20 - state.camera.position.y) * 0.05;
            state.camera.lookAt(state.scene.position);

            state.renderer.render(state.scene, state.camera);
        }

        // --- Cleanup ---
        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener("resize", onWindowResize);
            window.removeEventListener("mousemove", onDocumentMouseMove);
            window.removeEventListener("mousedown", onDocumentMouseDown);
            window.removeEventListener("mouseup", onDocumentMouseUp);
            window.removeEventListener("wheel", onDocumentWheel);
            if (rendererRef.current && mountRef.current) {
                mountRef.current.removeChild(rendererRef.current.domElement);
            }
            // Dispose Three.js objects
            if (state.geometry) state.geometry.dispose();
            if (state.material) state.material.dispose();
            if (state.renderer) state.renderer.dispose();
        };
        // eslint-disable-next-line
    }, []);

    // Info overlay
    return (
       <div className='relative w-full h-full' style={{ background: "transparent" }}>
         <div
            className='absolute -top-20 -left- -left-[60%]'
            ref={mountRef}
            style={{ background: "transparent", width: "100vw", height: "100vh" }}
         >
         </div>
       </div>
    );
};

export default HeroTest;