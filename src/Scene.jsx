
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene({ reducedMotion = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x9b8290, 0.0017);

    // CAMERA
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 1800);
    camera.position.set(0, 12, 82);
    camera.lookAt(0, 8, 0);

    // ZOOM SETTINGS
    const minZoom = 45;
    const maxZoom = 130;
    let targetZoom = 82;

    // SMOOTH MOUSE-WHEEL ZOOM
    const handleZoom = (event) => {
      event.preventDefault();

      targetZoom += event.deltaY * 0.06;

      targetZoom = THREE.MathUtils.clamp(
        targetZoom,
        minZoom,
        maxZoom
      );
    };

    host.addEventListener("wheel", handleZoom, {
      passive: false
    });

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    host.appendChild(renderer.domElement);

    // SKY
    const skyGeo = new THREE.SphereGeometry(700, 32, 20);

    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        top: { value: new THREE.Color("#27364c") },
        middle: { value: new THREE.Color("#d58b85") },
        bottom: { value: new THREE.Color("#f6c69a") }
      },
      vertexShader: `
        varying vec3 vWorld;

        void main() {
          vec4 p = modelMatrix * vec4(position, 1.0);
          vWorld = p.xyz;
          gl_Position = projectionMatrix * viewMatrix * p;
        }
      `,
      fragmentShader: `
        uniform vec3 top;
        uniform vec3 middle;
        uniform vec3 bottom;
        varying vec3 vWorld;

        void main() {
          float h = normalize(vWorld).y;

          vec3 c = mix(
            bottom,
            middle,
            smoothstep(-0.35, 0.22, h)
          );

          c = mix(
            c,
            top,
            smoothstep(0.18, 0.72, h)
          );

          gl_FragColor = vec4(c, 1.0);
        }
      `
    });

    scene.add(new THREE.Mesh(skyGeo, skyMat));

    // LIGHTING
    const ambient = new THREE.HemisphereLight(
      0xffd9c0,
      0x25354a,
      1.7
    );

    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(
      0xffc39b,
      2.4
    );

    sunLight.position.set(-35, 42, 25);
    scene.add(sunLight);

    // SUN
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(7.5, 40, 40),
      new THREE.MeshBasicMaterial({
        color: 0xffd2a6
      })
    );

    sun.position.set(-28, 24, -115);
    scene.add(sun);

    // DISTANT HEADLANDS
    function ridge(points, color, z, opacity = 1) {
      const shape = new THREE.Shape();

      shape.moveTo(points[0][0], points[0][1]);

      points.slice(1).forEach((p) => {
        shape.lineTo(p[0], p[1]);
      });

      shape.lineTo(100, -35);
      shape.lineTo(-100, -35);
      shape.closePath();

      const geo = new THREE.ShapeGeometry(shape);

      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 1,
        transparent: opacity < 1,
        opacity
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.z = z;

      scene.add(mesh);

      return mesh;
    }

    ridge(
      [
        [-100, 3],
        [-78, 9],
        [-61, 7],
        [-45, 18],
        [-27, 12],
        [-8, 20],
        [12, 13],
        [30, 19],
        [49, 8],
        [70, 13],
        [100, 4]
      ],
      "#596477",
      -82
    );

    ridge(
      [
        [-100, -1],
        [-80, 5],
        [-62, 1],
        [-40, 9],
        [-18, 3],
        [0, 10],
        [22, 4],
        [43, 11],
        [63, 2],
        [82, 7],
        [100, 1]
      ],
      "#344b5d",
      -48
    );

    ridge(
      [
        [-100, -9],
        [-80, -3],
        [-58, -7],
        [-35, 0],
        [-10, -6],
        [15, 0],
        [39, -5],
        [65, 1],
        [85, -6],
        [100, -2]
      ],
      "#263f50",
      -25
    );

    // OCEAN
    const waterGeo = new THREE.PlaneGeometry(
      500,
      260,
      120,
      70
    );

    waterGeo.rotateX(-Math.PI / 2);

    const waterMat = new THREE.MeshStandardMaterial({
      color: "#496477",
      roughness: 0.38,
      metalness: 0.18,
      transparent: true,
      opacity: 0.92
    });

    const water = new THREE.Mesh(waterGeo, waterMat);

    water.position.set(0, -8, -12);
    scene.add(water);

    const basePositions =
      waterGeo.attributes.position.array.slice();

    // LIGHTHOUSE
    const lighthouse = new THREE.Group();

    const towerMat = new THREE.MeshStandardMaterial({
      color: "#e7d8c5",
      roughness: 0.8
    });

    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.8, 15, 12),
      towerMat
    );

    tower.position.y = 6;
    lighthouse.add(tower);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(2, 2.5, 12),
      new THREE.MeshStandardMaterial({
        color: "#a85e55"
      })
    );

    roof.position.y = 14.7;
    lighthouse.add(roof);

    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.2, 2.1),
      new THREE.MeshBasicMaterial({
        color: "#ffe4ad"
      })
    );

    lamp.position.y = 13.4;
    lighthouse.add(lamp);

    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(15, 15, 5),
      new THREE.MeshStandardMaterial({
        color: "#304c4c",
        roughness: 1
      })
    );

    hill.position.set(0, -3, 0);
    hill.rotation.y = 0.4;

    lighthouse.add(hill);

    lighthouse.position.set(39, -1, -48);
    scene.add(lighthouse);

    // FLOATING PARTICLES
    const count = 420;

    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] =
        (Math.random() - 0.5) * 170;

      positions[i * 3 + 1] =
        Math.random() * 55 - 8;

      positions[i * 3 + 2] =
        Math.random() * -100;
    }

    particles.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMat = new THREE.PointsMaterial({
      color: "#ffe1c2",
      size: 0.22,
      transparent: true,
      opacity: 0.55
    });

    const dust = new THREE.Points(
      particles,
      particleMat
    );

    scene.add(dust);

    // BUTTERFLY
    const butterfly = new THREE.Group();

    const wingShape = new THREE.Shape();

    wingShape.moveTo(0, 0);
    wingShape.bezierCurveTo(-5, 7, -10, 7, -8, 1);
    wingShape.bezierCurveTo(-6, -2, -2, -2, 0, 0);

    const wingGeo = new THREE.ShapeGeometry(wingShape);

    const wingMat = new THREE.MeshBasicMaterial({
      color: "#9bc9df",
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9
    });

    const leftWing = new THREE.Mesh(wingGeo, wingMat);
    const rightWing = new THREE.Mesh(wingGeo, wingMat);

    rightWing.scale.x = -1;

    leftWing.position.x = -0.2;
    rightWing.position.x = 0.2;

    butterfly.add(leftWing, rightWing);

    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.18, 2, 3, 6),
      new THREE.MeshBasicMaterial({
        color: "#263b52"
      })
    );

    body.rotation.z = Math.PI / 2;
    butterfly.add(body);

    butterfly.position.set(18, 13, -10);
    butterfly.scale.setScalar(0.48);

    scene.add(butterfly);

    // MOUSE MOVEMENT
    let frame = 0;
    let raf = 0;

    const pointer = {
      x: 0,
      y: 0
    };

    const onPointer = (e) => {
      const r = host.getBoundingClientRect();

      pointer.x =
        ((e.clientX - r.left) / r.width - 0.5) * 2;

      pointer.y =
        ((e.clientY - r.top) / r.height - 0.5) * 2;
    };

    host.addEventListener("pointermove", onPointer);

    // RESPONSIVE RESIZE
    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    // ANIMATION
    const animate = () => {
      raf = requestAnimationFrame(animate);

      const t = frame++ * 0.008;

      // SMOOTH ZOOM ANIMATION
      camera.position.z +=
        (targetZoom - camera.position.z) * 0.08;

      if (!reducedMotion) {
        const p = waterGeo.attributes.position;

        for (let i = 0; i < p.count; i++) {
          const x = basePositions[i * 3];
          const z = basePositions[i * 3 + 2];

          p.array[i * 3 + 1] =
            basePositions[i * 3 + 1] +
            Math.sin(x * 0.035 + t) * 0.28 +
            Math.cos(z * 0.05 + t * 0.8) * 0.18;
        }

        p.needsUpdate = true;
        waterGeo.computeVertexNormals();

        butterfly.position.y =
          13 + Math.sin(t * 1.7) * 1.8;

        butterfly.position.x =
          18 + Math.sin(t * 0.55) * 3;

        leftWing.rotation.y =
          Math.sin(t * 8) * 0.75;

        rightWing.rotation.y =
          -Math.sin(t * 8) * 0.75;

        dust.rotation.y = t * 0.012;

        camera.position.x +=
          (pointer.x * 2.8 - camera.position.x * 0.015) * 0.018;

        camera.position.y +=
          ((12 - pointer.y * 1.3) - camera.position.y) * 0.012;

        camera.lookAt(
          pointer.x * 1.5,
          7 + pointer.y,
          -8
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(raf);

      observer.disconnect();

      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("wheel", handleZoom);

      scene.traverse((o) => {
        if (o.geometry) {
          o.geometry.dispose();
        }

        if (o.material) {
          if (Array.isArray(o.material)) {
            o.material.forEach((m) => m.dispose());
          } else {
            o.material.dispose();
          }
        }
      });

      renderer.dispose();

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      className="three-scene"
      ref={mountRef}
      aria-hidden="true"
    />
  );
}
