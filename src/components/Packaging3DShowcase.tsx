"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { RotateCw, Layers, ShieldCheck, ArrowRight } from "lucide-react";

const SHOWCASE_ITEMS = [
  {
    id: "functional-pouch",
    label: "Millet Health Mix",
    title: "Functional Nutrition Stand-Up Pouch",
    category: "Health & Functional Foods",
    imageUrl: "/images/products/health and functional foods/millet health mixes.jpeg",
    spec: "3-Layer Moisture & Oxygen Barrier • FSSAI Nutrition Panel • 9–12 Months Stability",
  },
  {
    id: "snack-pouch",
    label: "Chips & Wafers",
    title: "Nitrogen-Flushed Crunch Snack Pack",
    category: "Snacks & Savouries",
    imageUrl: "/images/products/snacks and savouries/chips and wafers.jpeg",
    spec: "Metallized BOPP + Nitrogen Flushing • Crispness Retention • Allergen Panel",
  },
  {
    id: "beverage-rtd",
    label: "RTD Beverage",
    title: "Pasteurized Ready-to-Drink Bottle",
    category: "Beverages & RTD Drinks",
    imageUrl: "/images/products/beverages/ready to drink beverages.jpeg",
    spec: "Food-Grade PET / Glass • Induction Tamper Seal • Brix & Acidity Balanced",
  },
  {
    id: "condiment-jar",
    label: "Tomato Ketchup",
    title: "Artisanal Ketchup & Sauce Pack",
    category: "Pickles, Sauces & Condiments",
    imageUrl: "/images/products/pickles-sauces/tomoto ketchup.jpeg",
    spec: "High-Barrier Induction Seal • pH & Water Activity Verified • Clean Label",
  },
];

export function Packaging3DShowcase() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const isDraggingRef = useRef(false);
  const prevXRef = useRef(0);
  const prevYRef = useRef(0);
  const rotYRef = useRef(0.35);
  const rotXRef = useRef(0.08);

  const active = SHOWCASE_ITEMS[selectedIdx];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x10b981, 1.2);
    rimLight.position.set(-4, -2, -4);
    scene.add(rimLight);

    const loader = new THREE.TextureLoader();
    const texture = loader.load(active.imageUrl);
    texture.colorSpace = THREE.SRGBColorSpace;

    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.75,
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.25,
      metalness: 0.08,
    });

    // Real 3D Product Slab with real product photography mapped onto front & back
    const geometry = new THREE.BoxGeometry(2.75, 2.05, 0.26);
    const materials = [
      edgeMat, // right
      edgeMat, // left
      edgeMat, // top
      edgeMat, // bottom
      frontMat, // front (real photo)
      frontMat, // back (real photo)
    ];

    const mesh = new THREE.Mesh(geometry, materials);
    scene.add(mesh);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDraggingRef.current) {
        rotYRef.current += 0.0065;
      }
      mesh.rotation.y = rotYRef.current;
      mesh.rotation.x = rotXRef.current;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [active.imageUrl]);

  return (
    <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-[#111418] via-[#0B0D10] to-[#090B0D] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-5 space-y-5">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          <span>Real-Image 3D Packaging Studio</span>
        </span>

        <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
          {active.title}
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{active.spec}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          {SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setSelectedIdx(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedIdx === idx
                  ? "bg-emerald-500 text-zinc-950"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Drag the 3D product in WebGL to rotate 360°</span>
          </div>
          <Link
            href="/contact?service=food-packaging-design"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
          >
            <span>Design Yours</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="lg:col-span-7 relative">
        <div
          ref={mountRef}
          onPointerDown={(e) => {
            isDraggingRef.current = true;
            prevXRef.current = e.clientX;
            prevYRef.current = e.clientY;
          }}
          onPointerMove={(e) => {
            if (!isDraggingRef.current) return;
            const dx = e.clientX - prevXRef.current;
            const dy = e.clientY - prevYRef.current;
            prevXRef.current = e.clientX;
            prevYRef.current = e.clientY;
            rotYRef.current += dx * 0.012;
            rotXRef.current = Math.max(-0.5, Math.min(0.5, rotXRef.current + dy * 0.008));
          }}
          onPointerUp={() => {
            isDraggingRef.current = false;
          }}
          onPointerLeave={() => {
            isDraggingRef.current = false;
          }}
          className="w-full h-[320px] sm:h-[380px] cursor-grab active:cursor-grabbing rounded-2xl bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.14)_0%,transparent_70%)]"
        />
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900/85 border border-zinc-800 text-[11px] text-zinc-300 pointer-events-none">
          <RotateCw className="w-3 h-3 text-emerald-400" />
          <span>Real-Texture 3D</span>
        </div>
      </div>
    </div>
  );
}
