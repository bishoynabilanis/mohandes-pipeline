# Mohandes video pipeline (Remotion + three.js)
Free tools only. script.json drives scenes. Render 3D: npx remotion render src/b3d.jsx B3 out.mp4 --concurrency=2 --gl=angle (about 1 fps on 2 vCPU; render in --frames chunks and ffmpeg concat).
Pins: remotion 4.0.250, three 0.160.0, @react-three/fiber 8.15.19.
