// Razor-sharp WebGL GLSL Sculpted Liquid-Chrome Silk Shader + Precision 3D Spatial & RSI Overlay
// Zero hazy color glow — pure architectural monochrome liquid-silk physics + crisp 3D vector geometry:
// 1. Controllable Video Generation — crisp GLSL domain-warped liquid-silk optical flow field
// 2. Spatial Intelligence — precision 3D point-cloud constellation, perspective grid & wireframe camera frustums
// 3. GUI Agent RSI — crisp closed 3D trajectory spline, precision agent reticle & target lock-on brackets

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_dark;
uniform vec3 u_pulse; // xy = normalized uv, z = age (0..1, <0 inactive)

float silkField(vec2 p, float t, vec2 m) {
  // Subtle magnetic cursor flow steering
  vec2 dm = p - m;
  float md2 = dot(dm, dm);
  float steer = exp(-md2 * 4.2);
  vec2 q = p + vec2(-dm.y, dm.x) * steer * 0.22 - dm * steer * 0.12;

  // Crisp multi-scale domain-warped liquid silk heightfield
  vec2 w = q * 1.95;
  float h = 0.0;
  float amp = 0.55;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float s1 = sin(w.y * 1.85 + t * (0.30 + fi * 0.06) + fi * 1.5);
    float c1 = cos(w.x * 1.75 - t * (0.26 + fi * 0.05) + fi * 1.1);
    w += vec2(s1, c1) * (0.44 - fi * 0.05);
    float wave = sin(w.x * 1.55 + w.y * 1.25 - t * 0.22);
    h += wave * amp;
    w = mat2(0.80, -0.60, 0.60, 0.80) * w * 1.24;
    amp *= 0.52;
  }

  // Click-triggered sharp liquid shockwave
  if (u_pulse.z >= 0.0 && u_pulse.z < 1.0) {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 dp = (v_uv - u_pulse.xy) * vec2(aspect, 1.0);
    float dist = length(dp);
    float waveR = u_pulse.z * 0.96;
    float ring = exp(-pow((dist - waveR) * 19.0, 2.0)) * (1.0 - u_pulse.z);
    h += sin((dist - waveR) * 48.0) * ring * 0.30;
  }
  return h;
}

void main() {
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

  // Tight finite-difference surface normal for razor-crisp liquid-chrome folds
  float eps = 0.008;
  float h0 = silkField(p, u_time, m);
  float hx = silkField(p + vec2(eps, 0.0), u_time, m);
  float hy = silkField(p + vec2(0.0, eps), u_time, m);

  vec3 N = normalize(vec3((h0 - hx) * 34.0, (h0 - hy) * 34.0, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);

  vec3 L1 = normalize(vec3(0.42 * cos(u_time * 0.16) - 0.38, 0.62, 0.72));
  vec3 L2 = normalize(vec3(-0.46 * sin(u_time * 0.13) + 0.42, -0.52, 0.68));

  float diff1 = max(dot(N, L1), 0.0);
  float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 42.0);
  float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 28.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  // Sharp sculptural shadow creases & crisp silk ridge lines (no blurry wash)
  float fold = smoothstep(-0.75, 0.85, h0);
  float ridgeLine = pow(clamp(1.0 - abs(h0) * 2.4, 0.0, 1.0), 4.0);
  float crease = pow(clamp(1.0 - diff1, 0.0, 1.0), 1.65) * (1.0 - N.z * 0.65);

  // Clean serene center area framing the portrait, name & credential cards
  float centerDist = length(p * vec2(0.86, 1.14));
  float centerMask = smoothstep(0.16, 0.66, centerDist);

  // Light Mode: pure alabaster-white & crisp graphite-platinum liquid silk (no colored haze)
  vec3 lightPaper = vec3(0.985, 0.987, 0.992);
  vec3 lightSilver = vec3(0.895, 0.903, 0.922);
  vec3 lightGraphite = vec3(0.725, 0.742, 0.778);
  vec3 colLight = mix(lightPaper, lightSilver, fold * (0.28 + 0.72 * centerMask));
  colLight = mix(colLight, lightGraphite, (crease * 0.56 + ridgeLine * 0.28 + fresnel * 0.22) * (0.25 + 0.75 * centerMask));
  colLight += vec3(1.0) * (spec1 * 0.48 + spec2 * 0.22) * (0.3 + 0.7 * centerMask);
  colLight = mix(colLight, lightPaper, (1.0 - centerMask) * 0.62);

  // Dark Mode: pure obsidian-black & crisp brushed-titanium silver liquid silk (no neon fog)
  vec3 darkBase = vec3(0.042, 0.047, 0.062);
  vec3 darkSlate = vec3(0.095, 0.106, 0.138);
  vec3 darkChrome = vec3(0.365, 0.395, 0.468);
  vec3 colDark = mix(darkBase, darkSlate, fold * (0.32 + 0.68 * centerMask));
  colDark = mix(colDark, darkChrome, (fresnel * 0.42 + ridgeLine * 0.26) * (0.3 + 0.7 * centerMask));
  colDark += vec3(0.78, 0.82, 0.90) * (spec1 * 0.44 + spec2 * 0.22) * (0.35 + 0.65 * centerMask);
  colDark = mix(colDark, darkBase, (1.0 - centerMask) * 0.54);

  vec3 color = mix(colLight, colDark, u_dark);

  // Subtle architectural edge falloff
  float vig = smoothstep(1.48, 0.32, length(p));
  color *= mix(0.95, 1.0, vig);

  gl_FragColor = vec4(color, 1.0);
}
`;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function initWebGL(canvas) {
  if (!canvas) return null;
  let gl = null;
  try {
    gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" })
      || canvas.getContext("experimental-webgl", { alpha: false, antialias: false, depth: false });
  } catch {
    return null;
  }
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, "a_pos");
  gl.useProgram(program);
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    res: gl.getUniformLocation(program, "u_res"),
    time: gl.getUniformLocation(program, "u_time"),
    mouse: gl.getUniformLocation(program, "u_mouse"),
    dark: gl.getUniformLocation(program, "u_dark"),
    pulse: gl.getUniformLocation(program, "u_pulse"),
  };

  return {
    gl,
    render(w, h, time, mx, my, darkBlend, pulse) {
      if (gl.isContextLost()) return;
      gl.viewport(0, 0, w, h);
      gl.useProgram(program);
      gl.uniform2f(uniforms.res, w, h);
      gl.uniform1f(uniforms.time, time);
      gl.uniform2f(uniforms.mouse, mx, 1.0 - my);
      gl.uniform1f(uniforms.dark, darkBlend);
      gl.uniform3f(uniforms.pulse, pulse.x, 1.0 - pulse.y, pulse.age);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    destroy() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

function createSpatialScene() {
  const rand = mulberry32(202612);

  // 1. Crisp 3D spatial point-cloud vertices orbiting outside the central hero frame
  const points = [];
  const count = 135;
  for (let i = 0; i < count; i += 1) {
    const u = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.22;
    const v = rand() * Math.PI * 2;
    const majorR = 2.55 + (rand() - 0.5) * 0.9;
    const minorR = 0.48 + rand() * 0.42;
    points.push({
      x: (majorR + minorR * Math.cos(v)) * Math.cos(u),
      y: minorR * Math.sin(v) * 0.82 - 0.06,
      z: (majorR + minorR * Math.cos(v)) * Math.sin(u) * 0.76,
      radius: 1.05 + rand() * 1.1,
      phase: rand() * Math.PI * 2,
      landmark: i % 9 === 0,
    });
  }

  // 2. Architectural 3D perspective floor grid
  const cols = 15;
  const rows = 8;
  const grid = [];
  for (let gx = 0; gx < cols; gx += 1) {
    const nx = (gx - (cols - 1) / 2) * 0.62;
    for (let gz = 0; gz < rows; gz += 1) {
      const nz = (gz - (rows - 1) / 2) * 0.62;
      grid.push({ x: nx, z: nz });
    }
  }

  return { points, grid, cols, rows };
}

function project3D(x, y, z, yaw, pitch, cx, cy, fov) {
  const cyaw = Math.cos(yaw);
  const syaw = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  const x1 = x * cyaw - z * syaw;
  const z1 = x * syaw + z * cyaw;
  const y2 = y * cp - z1 * sp;
  const z2 = y * sp + z1 * cp + 5.25;
  if (z2 < 0.6) return null;
  const scale = fov / z2;
  return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2, scale };
}

function orbitPoint(angle) {
  return {
    x: Math.cos(angle) * 2.95,
    y: -0.18 + Math.sin(angle * 2.0) * 0.36,
    z: Math.sin(angle) * 2.08,
  };
}

function drawCameraFrustum(ctx, pos, yaw, pitch, cx, cy, fov, strokeColor, fillColor) {
  const origin = project3D(pos.x, pos.y, pos.z, yaw, pitch, cx, cy, fov);
  if (!origin) return;

  const dx = -pos.x;
  const dy = 0.14 - pos.y;
  const dz = -pos.z;
  const len = Math.hypot(dx, dy, dz) || 1;
  const fx = dx / len;
  const fy = dy / len;
  const fz = dz / len;

  let rx = -fz;
  let rz = fx;
  const rlen = Math.hypot(rx, rz) || 1;
  rx /= rlen;
  rz /= rlen;

  const ux = -rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy;

  const d = 0.4;
  const hw = 0.19;
  const hh = 0.115;
  const corners = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh],
    [-hw, hh],
  ].map(([sx, sy]) => project3D(
    pos.x + fx * d + rx * sx + ux * sy,
    pos.y + fy * d + uy * sy,
    pos.z + fz * d + rz * sx + uz * sy,
    yaw,
    pitch,
    cx,
    cy,
    fov,
  ));
  if (corners.some((c) => !c)) return;

  ctx.fillStyle = fillColor;
  ctx.beginPath();
  ctx.moveTo(corners[0].x, corners[0].y);
  for (let i = 1; i < 4; i += 1) ctx.lineTo(corners[i].x, corners[i].y);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const c = corners[i];
    const next = corners[(i + 1) % 4];
    ctx.moveTo(origin.x, origin.y);
    ctx.lineTo(c.x, c.y);
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(next.x, next.y);
  }
  ctx.stroke();

  ctx.fillStyle = strokeColor;
  ctx.beginPath();
  ctx.arc(origin.x, origin.y, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawReticle(ctx, x, y, size, color) {
  const b = size * 0.4;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(x - size, y - size + b); ctx.lineTo(x - size, y - size); ctx.lineTo(x - size + b, y - size);
  ctx.moveTo(x + size - b, y - size); ctx.lineTo(x + size, y - size); ctx.lineTo(x + size, y - size + b);
  ctx.moveTo(x - size, y + size - b); ctx.lineTo(x - size, y + size); ctx.lineTo(x - size + b, y + size);
  ctx.moveTo(x + size - b, y + size); ctx.lineTo(x + size, y + size); ctx.lineTo(x + size, y + size - b);
  ctx.stroke();
}

export function createIntroRenderer(glCanvas, overlayCanvas, getState) {
  const glEngine = initWebGL(glCanvas);
  const ctx = overlayCanvas?.getContext("2d");
  if (!ctx) {
    return {
      isWebGL: Boolean(glEngine),
      pulse() {},
      destroy() { glEngine?.destroy(); },
    };
  }

  const scene = createSpatialScene();
  const ripples = [];
  const trail = [];
  const glPulse = { x: 0.5, y: 0.5, age: -1 };

  let width = 0;
  let height = 0;
  let glW = 0;
  let glH = 0;
  let raf = 0;
  let simTime = 0;
  let lastTs = 0;
  let smoothX = 0.5;
  let smoothY = 0.5;
  let darkBlend = getState().isDark ? 1 : 0;
  let lastCycle = 0;

  function resize() {
    const rect = overlayCanvas.getBoundingClientRect();
    const dpr2d = Math.min(window.devicePixelRatio || 1, 2);
    const dprGl = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));

    overlayCanvas.width = Math.round(width * dpr2d);
    overlayCanvas.height = Math.round(height * dpr2d);
    ctx.setTransform(dpr2d, 0, 0, dpr2d, 0, 0);

    if (glCanvas && glEngine) {
      glW = Math.max(1, Math.round(width * dprGl));
      glH = Math.max(1, Math.round(height * dprGl));
      glCanvas.width = glW;
      glCanvas.height = glH;
    }
  }

  function drawOverlay(t, isDark, paused, mx, my) {
    if (glEngine) {
      ctx.clearRect(0, 0, width, height);
    } else {
      ctx.fillStyle = isDark ? "#0b0d12" : "#fafbfc";
      ctx.fillRect(0, 0, width, height);
    }

    // Crisp architectural monochrome palette with one restrained slate-indigo accent
    const pal = isDark
      ? { primary: "212, 220, 238", muted: "148, 158, 182", accent: "165, 178, 224", grid: "160, 170, 195" }
      : { primary: "42, 48, 66", muted: "102, 110, 134", accent: "76, 86, 138", grid: "112, 120, 144" };

    const cx = width * 0.5;
    const cy = height * 0.52;
    const fov = Math.min(width, height) * 0.98;
    const yaw = t * 0.13 + (smoothX - 0.5) * 0.44;
    const pitch = 0.28 + (smoothY - 0.5) * 0.2;

    // 1. Crisp hairline 3D perspective floor grid
    const projGrid = new Array(scene.grid.length);
    for (let i = 0; i < scene.grid.length; i += 1) {
      const g = scene.grid[i];
      const rad = Math.hypot(g.x, g.z);
      const y = 1.24 + Math.sin(rad * 1.45 - t * 1.05) * Math.exp(-rad * 0.22) * 0.16;
      projGrid[i] = project3D(g.x, y, g.z, yaw, pitch, cx, cy, fov);
    }
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = `rgba(${pal.grid}, ${isDark ? 0.15 : 0.16})`;
    for (let gx = 0; gx < scene.cols; gx += 1) {
      ctx.beginPath();
      let moved = false;
      for (let gz = 0; gz < scene.rows; gz += 1) {
        const p = projGrid[gx * scene.rows + gz];
        if (!p) { moved = false; continue; }
        if (!moved) { ctx.moveTo(p.x, p.y); moved = true; }
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    for (let gz = 0; gz < scene.rows; gz += 1) {
      ctx.beginPath();
      let moved = false;
      for (let gx = 0; gx < scene.cols; gx += 1) {
        const p = projGrid[gx * scene.rows + gz];
        if (!p) { moved = false; continue; }
        if (!moved) { ctx.moveTo(p.x, p.y); moved = true; }
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // 2. Crisp dashed 3D Camera & RSI trajectory spline
    const loopSteps = 96;
    ctx.beginPath();
    for (let k = 0; k <= loopSteps; k += 1) {
      const pt = orbitPoint((k / loopSteps) * Math.PI * 2);
      const p = project3D(pt.x, pt.y, pt.z, yaw, pitch, cx, cy, fov);
      if (p) {
        if (k === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
    }
    ctx.strokeStyle = `rgba(${pal.muted}, ${isDark ? 0.34 : 0.26})`;
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1.05;
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. Three orbiting razor-sharp 3D wireframe camera frustums
    for (let c = 0; c < 3; c += 1) {
      const pos = orbitPoint(t * 0.21 + (c * Math.PI * 2) / 3);
      drawCameraFrustum(
        ctx,
        pos,
        yaw,
        pitch,
        cx,
        cy,
        fov,
        `rgba(${pal.primary}, ${isDark ? 0.56 : 0.42})`,
        `rgba(${pal.accent}, ${isDark ? 0.08 : 0.05})`,
      );
    }

    // 4. Precision 3D point cloud & sparse spatial constellation edges (NO blurry halos)
    const seedAngle = t * 0.6;
    const seed3D = orbitPoint(seedAngle);
    const seedP = project3D(seed3D.x, seed3D.y, seed3D.z, yaw, pitch, cx, cy, fov);

    const projectedPts = [];
    for (let i = 0; i < scene.points.length; i += 1) {
      const pt = scene.points[i];
      const breathe = Math.sin(t * 0.8 + pt.phase) * 0.06;
      const p = project3D(pt.x, pt.y + breathe, pt.z, yaw, pitch, cx, cy, fov);
      if (!p) continue;
      projectedPts.push({ ...p, meta: pt });
    }
    projectedPts.sort((a, b) => b.z - a.z);

    // Sparse spatial triangulation lines among landmark keypoints
    const landmarks = projectedPts.filter((s) => s.meta.landmark);
    ctx.lineWidth = 0.7;
    for (let i = 0; i < landmarks.length; i += 1) {
      const a = landmarks[i];
      for (let j = i + 1; j < landmarks.length; j += 1) {
        const b = landmarks[j];
        const d2d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d2d < 210) {
          const edgeAlpha = (1 - d2d / 210) * (isDark ? 0.24 : 0.16);
          ctx.strokeStyle = `rgba(${pal.muted}, ${edgeAlpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    let lockedTarget = null;
    let bestLockDist = 180;

    for (let i = 0; i < projectedPts.length; i += 1) {
      const sp = projectedPts[i];
      const distCenter = Math.hypot((sp.x - cx) / (width * 0.34), (sp.y - cy) / (height * 0.36));
      const centerFade = Math.min(1, Math.max(0.14, (distCenter - 0.34) * 1.45));

      const distSeed = seedP ? Math.hypot(sp.x - seedP.x, sp.y - seedP.y) : 999;
      const distMouse = Math.hypot(sp.x - mx, sp.y - my);
      const active = Math.max(Math.exp(-distSeed / 150), Math.exp(-distMouse / 170) * 0.8);

      if (sp.meta.landmark && distSeed < bestLockDist) {
        bestLockDist = distSeed;
        lockedTarget = sp;
      }

      // Precision epipolar rays connecting active RSI agent to nearby landmarks
      if (seedP && sp.meta.landmark && distSeed < 200) {
        ctx.strokeStyle = `rgba(${pal.accent}, ${(1 - distSeed / 200) * (isDark ? 0.55 : 0.4) * centerFade})`;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(seedP.x, seedP.y);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();
      }

      const depthAlpha = Math.max(0.18, Math.min(0.85, 1.32 - sp.z * 0.14)) * centerFade;
      const r = sp.meta.radius * (0.85 + active * 0.55);

      ctx.fillStyle = `rgba(${active > 0.35 ? pal.primary : pal.muted}, ${depthAlpha * (0.52 + active * 0.48)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
      ctx.fill();

      // Subtle crisp outer ring on spatial landmarks
      if (sp.meta.landmark) {
        ctx.strokeStyle = `rgba(${pal.accent}, ${depthAlpha * 0.45})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r + 3.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 5. Crisp GUI Agent RSI target-lock brackets on nearest landmark
    if (lockedTarget) {
      const lockStrength = 1 - bestLockDist / 180;
      drawReticle(
        ctx,
        lockedTarget.x,
        lockedTarget.y,
        9 + (1 - lockStrength) * 4,
        `rgba(${pal.primary}, ${lockStrength * (isDark ? 0.88 : 0.72)})`,
      );
    }

    // 6. Sharp RSI agent trajectory trail & precision node (NO fuzzy radial glow blob)
    const currentCycle = Math.floor(seedAngle / (Math.PI * 2));
    if (!paused && seedP && currentCycle > lastCycle) {
      lastCycle = currentCycle;
      ripples.push({ x: seedP.x, y: seedP.y, age: 0, auto: true });
      if (ripples.length > 6) ripples.shift();
    }
    if (seedP && !paused) {
      trail.push({ x: seedP.x, y: seedP.y });
      if (trail.length > 30) trail.shift();
    }

    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i += 1) {
        const frac = i / trail.length;
        ctx.strokeStyle = `rgba(${pal.primary}, ${frac * (isDark ? 0.7 : 0.52)})`;
        ctx.lineWidth = frac * 2.1;
        ctx.beginPath();
        ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
        ctx.lineTo(trail[i].x, trail[i].y);
        ctx.stroke();
      }
    }

    if (seedP) {
      ctx.strokeStyle = `rgba(${pal.primary}, ${isDark ? 0.65 : 0.45})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(seedP.x, seedP.y, 7.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = `rgb(${pal.primary})`;
      ctx.beginPath();
      ctx.arc(seedP.x, seedP.y, 3.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Crisp concentric hairline ripples on click / cycle completion
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const rp = ripples[i];
      rp.age += rp.auto ? 0.014 : 0.018;
      if (rp.age >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const rad = 14 + rp.age * (rp.auto ? 125 : 240);
      const alpha = (1 - rp.age) * (rp.auto ? (isDark ? 0.36 : 0.24) : (isDark ? 0.52 : 0.36));
      ctx.strokeStyle = `rgba(${pal.primary}, ${alpha})`;
      ctx.lineWidth = 1.25 * (1 - rp.age) + 0.4;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${pal.muted}, ${alpha * 0.55})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rad * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function frame(ts) {
    raf = window.requestAnimationFrame(frame);
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;

    const { isDark, paused, pointer, visible } = getState();
    if (!visible) return;

    smoothX += (pointer.x - smoothX) * 0.055;
    smoothY += (pointer.y - smoothY) * 0.055;
    darkBlend += ((isDark ? 1 : 0) - darkBlend) * 0.14;
    if (!paused) simTime += dt;

    if (glPulse.age >= 0) {
      glPulse.age += dt * 0.9;
      if (glPulse.age >= 1) glPulse.age = -1;
    }

    if (glEngine) {
      glEngine.render(glW, glH, simTime, smoothX, smoothY, darkBlend, glPulse);
    }
    drawOverlay(simTime, isDark, paused, smoothX * width, smoothY * height);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(overlayCanvas);
  raf = window.requestAnimationFrame(frame);

  return {
    isWebGL: Boolean(glEngine),
    pulse(x, y) {
      ripples.push({ x, y, age: 0, auto: false });
      if (ripples.length > 6) ripples.shift();
      if (width > 0 && height > 0) {
        glPulse.x = x / width;
        glPulse.y = y / height;
        glPulse.age = 0;
      }
    },
    destroy() {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      glEngine?.destroy();
    },
  };
}
