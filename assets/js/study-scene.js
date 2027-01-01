// Netzwerk A1 vocabulary study cards, rendered as a small accessible enhancement.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js';

const canvas = document.getElementById('study-scene');
const stage = canvas?.closest('.study-stage');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const coarsePointer = window.matchMedia('(pointer: coarse)');

if (canvas && stage && 'IntersectionObserver' in window && !reducedMotion.matches) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    renderer = null;
  }

  if (renderer) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0, 0.15, 9);
    const cards = new THREE.Group();
    scene.add(cards);

    const ambient = new THREE.HemisphereLight(0xfffdf4, 0x69735f, 2.2);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(-2, 4, 6);
    scene.add(key);

    const makeCardTexture = (word, translation, detail, color) => {
      const face = document.createElement('canvas');
      face.width = 512;
      face.height = 320;
      const context = face.getContext('2d');
      context.fillStyle = '#fffefa';
      context.fillRect(0, 0, 512, 320);
      context.fillStyle = color;
      context.fillRect(0, 0, 10, 320);
      context.fillStyle = '#837e70';
      context.font = '500 19px ui-monospace, monospace';
      context.fillText('NETZWERK A1   /   DEUTSCH', 36, 44);
      context.fillStyle = '#221f19';
      context.font = '500 65px Georgia, serif';
      context.fillText(word, 36, 144);
      context.fillStyle = '#4f4c43';
      context.font = '400 30px Arial, sans-serif';
      context.fillText(translation, 38, 194);
      context.fillStyle = '#837e70';
      context.font = '400 18px Arial, sans-serif';
      context.fillText(detail, 38, 267);
      context.fillStyle = '#175e3c';
      context.beginPath();
      context.arc(464, 42, 9, 0, Math.PI * 2);
      context.fill();
      const texture = new THREE.CanvasTexture(face);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      return texture;
    };

    const createStudyCard = (word, translation, detail, color, position, rotation, scale, reverseWord, reverseDetail) => {
      const group = new THREE.Group();
      const width = 3.75;
      const height = width * 320 / 512;
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.045, height + 0.045, 0.09),
        new THREE.MeshStandardMaterial({ color: 0xe9e5da, roughness: 0.79 })
      );
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({ map: makeCardTexture(word, translation, detail, color) })
      );
      face.position.z = 0.051;
      const reverse = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({ map: makeCardTexture(reverseWord, reverseDetail, 'FLIP TO PRACTISE · NETZWERK A1', color) })
      );
      reverse.position.z = -0.051;
      reverse.rotation.y = Math.PI;
      group.add(frame, face, reverse);
      group.position.set(...position);
      group.rotation.z = rotation;
      group.scale.setScalar(scale);
      cards.add(group);
      return group;
    };

    const back = createStudyCard('das Buch', 'the book · neuter', 'Ein Buch liegt auf dem Tisch.', '#63764c', [1.58, -0.63, -0.8], -0.135, 0.69, 'the book', 'German · das Buch · neuter');
    const front = createStudyCard('der Hund', 'the dog · masculine', 'Der Hund läuft im Garten.', '#175e3c', [-0.18, -0.08, 0.4], 0.038, 0.94, 'the dog', 'German · der Hund · masculine');

    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.3, -1.15, -1.45),
      new THREE.Vector3(-1.6, 0.9, -1.8),
      new THREE.Vector3(0.25, -0.95, -2),
      new THREE.Vector3(2.4, 0.63, -2.1),
      new THREE.Vector3(3.5, -0.4, -1.7)
    ]);
    const route = new THREE.Mesh(
      new THREE.TubeGeometry(path, 64, 0.012, 5, false),
      new THREE.MeshBasicMaterial({ color: 0x587656, transparent: true, opacity: 0.4 })
    );
    route.position.z = -0.4;
    cards.add(route);

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0x175e3c, roughness: 0.46 })
    );
    dot.position.set(1.67, 1.05, 0.08);
    cards.add(dot);

    let width = 0;
    let height = 0;
    let frameId = 0;
    let active = false;
    let targetX = 0;
    let targetY = 0;
    let targetFlip = 0;
    let lastFrame = 0;

    const fit = () => {
      const bounds = stage.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(bounds.width));
      const nextHeight = Math.max(1, Math.round(bounds.height));
      const dpr = Math.min(window.devicePixelRatio || 1, coarsePointer.matches ? 1 : 1.5);
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width / height < 2.1 ? 10.2 : 9;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const draw = (time) => {
      frameId = 0;
      if (!active || document.hidden) return;
      if (time - lastFrame < 31) {
        frameId = window.requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      const seconds = time * 0.001;
      cards.position.y = Math.sin(seconds * 0.57) * 0.045;
      cards.rotation.y += (targetX - cards.rotation.y) * 0.028;
      cards.rotation.x += (targetY - cards.rotation.x) * 0.028;
      front.rotation.y += (targetFlip - front.rotation.y) * 0.14;
      front.rotation.z = 0.038 + Math.sin(seconds * 0.4) * 0.009;
      back.rotation.z = -0.135 + Math.sin(seconds * 0.35 + 0.8) * 0.012;
      dot.scale.setScalar(1 + Math.sin(seconds * 1.4) * 0.1);
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (active) return;
      active = true;
      fit();
      frameId = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      active = false;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    }, { threshold: 0.08 });
    observer.observe(stage);

    document.addEventListener('studycard:flip', (event) => {
      targetFlip = event.detail.showEnglish ? Math.PI : 0;
      if (active && !frameId) frameId = window.requestAnimationFrame(draw);
    });

    const resize = new ResizeObserver(fit);
    resize.observe(stage);

    stage.addEventListener('pointermove', (event) => {
      if (!event.isPrimary || coarsePointer.matches) return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetX = x * 0.16;
      targetY = -y * 0.1;
    }, { passive: true });

    stage.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (stage.getBoundingClientRect().bottom > 0 && stage.getBoundingClientRect().top < window.innerHeight) start();
    });
  }
}
