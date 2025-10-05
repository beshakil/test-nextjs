"use client";
import React, { useEffect, useRef } from 'react';
import * as THREE from "three";

const HeroRightSide = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        // --- Global Variables ---
        let scene, camera, renderer, particles, geometry, material;
        let mouseX = 0, mouseY = 0;
        let windowHalfX = window.innerWidth / 2;
        let windowHalfY = window.innerHeight / 2;
        let particleCount = 50000;
        const sphereRadius = 250;
        const orangeColor = new THREE.Color(1.0, 0.5, 0.0);
        const skyBlueColor = new THREE.Color(0.53, 0.81, 0.98);
        const continuousRotationSpeedX = 0.001;
        const continuousRotationSpeedY = 0.002;

        // Raycaster and mouse for interaction
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        let invisibleSphere;
        let rippleCenter = new THREE.Vector3();
        let rippleIntensity = 5.0;

        // Variables for manual rotation
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        // --- Core Three.js Setup ---
        function init() {
            scene = new THREE.Scene();
            // scene.fog = new THREE.FogExp2(0x000000, 0.0008); // Remove fog for transparency

            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);
            camera.position.z = 500;

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); // Enable alpha
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setClearColor(0x000000, 0); // Set background alpha to 0 (transparent)
            mountRef.current.appendChild(renderer.domElement);

            // Create invisible sphere for raycasting
            const sphereGeometry = new THREE.SphereGeometry(sphereRadius, 64, 64);
            const sphereMaterial = new THREE.MeshBasicMaterial({ visible: false });
            invisibleSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
            scene.add(invisibleSphere);

            // Create particles
            geometry = new THREE.BufferGeometry();
            const positions = [];
            const initialPositions = [];
            const velocities = [];
            const colors = [];
            const sizes = [];

            for (let i = 0; i < particleCount; i++) {
                const theta = Math.acos(2 * Math.random() - 1);
                const phi = 2 * Math.PI * Math.random();
                const x = sphereRadius * Math.sin(theta) * Math.cos(phi);
                const y = sphereRadius * Math.sin(theta) * Math.sin(phi);
                const z = sphereRadius * Math.cos(theta);

                positions.push(x, y, z);
                initialPositions.push(x, y, z);
                velocities.push(0, 0, 0);
                colors.push(1, 1, 1);
                sizes.push(2 + Math.random() * 3);
            }

            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute('initialPosition', new THREE.Float32BufferAttribute(initialPositions, 3));
            geometry.setAttribute('velocity', new THREE.Float32BufferAttribute(velocities, 3));
            geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));

            material = new THREE.ShaderMaterial({
                uniforms: {
                    pointTexture: { value: new THREE.TextureLoader().load('https://threejs.org/examples/textures/sprites/disc.png') },
                    rippleCenter: { value: new THREE.Vector3(1000, 1000, 1000) },
                    orangeColor: { value: orangeColor },
                    skyBlueColor: { value: skyBlueColor }
                },
                vertexShader: `
                    uniform sampler2D pointTexture;
                    uniform vec3 rippleCenter;
                    uniform vec3 orangeColor;
                    uniform vec3 skyBlueColor;
                    attribute float size;
                    attribute vec3 color;
                    attribute vec3 initialPosition;
                    attribute vec3 velocity;
                    varying vec3 vColor;
                    varying float vOpacity;

                    void main() {
                        vec3 pos = position;
                        float dist = distance(pos, rippleCenter);
                        float rippleStrength = 1.0 - smoothstep(0.0, 300.0, dist);
                        float displacement = distance(pos, initialPosition);
                        vColor = mix(color, orangeColor, rippleStrength);
                        vColor = mix(vColor, skyBlueColor, smoothstep(0.5, 1.0, rippleStrength));
                        vOpacity = 1.0 - smoothstep(1.0, 50.0, displacement);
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
                blending: THREE.AdditiveBlending,
                depthTest: false
            });

            particles = new THREE.Points(geometry, material);
            scene.add(particles);

            document.addEventListener('mousemove', onDocumentMouseMove, false);
            document.addEventListener('mousedown', onDocumentMouseDown, false);
            document.addEventListener('mouseup', onDocumentMouseUp, false);
            window.addEventListener('resize', onWindowResize, false);
        }

        function onWindowResize() {
            windowHalfX = window.innerWidth / 2;
            windowHalfY = window.innerHeight / 2;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function onDocumentMouseMove(event) {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);

            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            if (isDragging) {
                const deltaX = event.clientX - previousMousePosition.x;
                const deltaY = event.clientY - previousMousePosition.y;
                particles.rotation.y += deltaX * 0.005;
                particles.rotation.x += deltaY * 0.005;
            } else {
                raycaster.setFromCamera(mouse, camera);
                const intersects = raycaster.intersectObject(invisibleSphere);
                if (intersects.length > 0) {
                    rippleCenter = intersects[0].point;
                } else {
                    rippleCenter.set(10000, 10000, 10000);
                }
            }
            previousMousePosition = {
                x: event.clientX,
                y: event.clientY
            };
        }

        function onDocumentMouseDown() {
            isDragging = true;
        }

        function onDocumentMouseUp() {
            isDragging = false;
        }

        function animate() {
            requestAnimationFrame(animate);
            render();
        }

        function render() {
            const positions = geometry.attributes.position.array;
            const initialPositions = geometry.attributes.initialPosition.array;
            const velocities = geometry.attributes.velocity.array;
            const deltaTime = 0.01;

            if (!isDragging) {
                particles.rotation.x += continuousRotationSpeedX;
                particles.rotation.y += continuousRotationSpeedY;
            }

            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                const pos = new THREE.Vector3(positions[i3], positions[i3 + 1], positions[i3 + 2]);
                const initialPos = new THREE.Vector3(initialPositions[i3], initialPositions[i3 + 1], initialPositions[i3 + 2]);
                const vel = new THREE.Vector3(velocities[i3], velocities[i3 + 1], velocities[i3 + 2]);

                const gravityForce = initialPos.clone().sub(pos).multiplyScalar(0.05);

                let rippleForce = new THREE.Vector3(0, 0, 0);
                const dist = pos.distanceTo(rippleCenter);
                if (dist < 50) {
                    const strength = 1.0 - dist / 50;
                    rippleForce = pos.clone().sub(rippleCenter).normalize().multiplyScalar(strength * rippleIntensity * 50);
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
            geometry.attributes.position.needsUpdate = true;
            geometry.attributes.velocity.needsUpdate = true;

            material.uniforms.rippleCenter.value = rippleCenter;

            camera.position.x += (mouseX / 20 - camera.position.x) * 0.05;
            camera.position.y += (-mouseY / 20 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        }

        // No need to load Three.js from CDN since it's imported
        init();
        animate();

        // Cleanup
        return () => {
            document.removeEventListener('mousemove', onDocumentMouseMove);
            document.removeEventListener('mousedown', onDocumentMouseDown);
            document.removeEventListener('mouseup', onDocumentMouseUp);
            window.removeEventListener('resize', onWindowResize);
            if (renderer && renderer.domElement && mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div className='relative flex justify-center items-center w-[100vw]'>
            <div className='z-20 earthZoom' ref={mountRef}>
            </div>
        </div>
    );
};

export default HeroRightSide;