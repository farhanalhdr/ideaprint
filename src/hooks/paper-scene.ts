import type { Messages } from "@/messages/en";

type NoteName = keyof Messages["hero"]["notes"];
type PaperColor = "white" | "cream" | "sky" | "sky-pale";

type PaperNote = {
  text?: NoteName;
  color: PaperColor;
  position: [x: number, y: number, z: number];
  size: [width: number, height: number];
  tilt: [x: number, y: number, z: number];
  curl: number;
  blur: number;
};

type Layout = {
  width: number;
  noteScale: number;
  mouth: [x: number, y: number];
  notes: PaperNote[];
};

type Frame = {
  milliseconds: number;
  swallowed: number;
  pointer: [x: number, y: number];
};

const wideLayout: Layout = {
  width: 1440,
  noteScale: 1,
  mouth: [720, 380],
  notes: [
    { color: "sky-pale", position: [-10, 96, -260], size: [190, 96], tilt: [0.5, -0.5, 0.35], curl: 0.7, blur: 2 },
    { text: "waiting", color: "cream", position: [158, 240, 40], size: [306, 84], tilt: [0.18, 0.34, -0.16], curl: 0.55, blur: 0 },
    { text: "urgent", color: "white", position: [346, 284, -60], size: [236, 78], tilt: [-0.35, 0.3, 0.2], curl: 0.5, blur: 0 },
    { color: "sky", position: [196, 410, -190], size: [170, 84], tilt: [0.5, 0.5, -0.4], curl: 0.8, blur: 1.2 },
    { text: "place", color: "sky", position: [520, 244, -90], size: [206, 76], tilt: [0.5, -0.35, -0.12], curl: 0.7, blur: 0 },
    { text: "doctors", color: "cream", position: [676, 296, -40], size: [200, 74], tilt: [-0.62, 0.25, 0.1], curl: 0.7, blur: 0 },
    { color: "white", position: [806, 226, -150], size: [176, 80], tilt: [0.7, 0.4, 0.3], curl: 0.9, blur: 0.8 },
    { text: "queue", color: "sky-pale", position: [936, 292, -60], size: [300, 78], tilt: [-0.5, -0.32, -0.12], curl: 0.6, blur: 0 },
    { text: "install", color: "white", position: [1096, 276, -40], size: [226, 78], tilt: [0.4, 0.4, 0.17], curl: 0.6, blur: 0 },
    { text: "channel", color: "cream", position: [1276, 232, 40], size: [262, 84], tilt: [0.15, -0.36, 0.14], curl: 0.55, blur: 0 },
    { color: "sky", position: [1258, 372, -160], size: [176, 86], tilt: [-0.5, -0.5, 0.42], curl: 0.8, blur: 1 },
    { color: "white", position: [1450, 70, -280], size: [190, 92], tilt: [0.4, 0.6, -0.3], curl: 0.7, blur: 2.4 },
    { color: "cream", position: [60, 520, -240], size: [180, 88], tilt: [0.5, 0.6, 0.5], curl: 0.8, blur: 2 },
    { color: "sky-pale", position: [1384, 560, -220], size: [190, 92], tilt: [-0.4, -0.6, -0.45], curl: 0.8, blur: 2 },
  ],
};

const narrowLayout: Layout = {
  width: 390,
  noteScale: 0.62,
  mouth: [195, 240],
  notes: [
    { color: "sky-pale", position: [20, 112, -160], size: [190, 96], tilt: [0.5, -0.5, 0.35], curl: 0.7, blur: 2 },
    { text: "waiting", color: "cream", position: [96, 150, 10], size: [306, 84], tilt: [0.18, 0.3, -0.12], curl: 0.5, blur: 0 },
    { text: "channel", color: "cream", position: [300, 128, -60], size: [262, 84], tilt: [0.15, -0.36, 0.14], curl: 0.55, blur: 0 },
    { text: "urgentShort", color: "sky", position: [214, 196, -20], size: [186, 78], tilt: [-0.35, 0.3, 0.12], curl: 0.5, blur: 0 },
    { color: "white", position: [352, 200, -120], size: [176, 80], tilt: [0.6, 0.4, -0.3], curl: 0.9, blur: 1 },
    { color: "sky", position: [40, 214, -140], size: [170, 84], tilt: [0.5, 0.5, -0.3], curl: 0.8, blur: 1 },
  ],
};

const vertexShader = `
attribute vec2 corner;
uniform vec2 size, viewport;
uniform vec3 position, tilt;
uniform float curl, isShadow;
varying vec2 uv;
varying vec3 normal;

mat3 turnX(float a) { float c = cos(a), s = sin(a); return mat3(1, 0, 0, 0, c, s, 0, -s, c); }
mat3 turnY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0, -s, 0, 1, 0, s, 0, c); }
mat3 turnZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0, -s, c, 0, 0, 0, 1); }

vec3 bend(vec2 at) {
  vec3 point = vec3((at - 0.5) * size, 0.0);
  float side = (at.x - 0.5) * 2.0;
  point.z += curl * side * side * size.x * 0.22 + curl * 0.12 * size.x * sin(at.y * 3.0 + side * 2.0);
  return turnZ(tilt.z) * turnY(tilt.y) * turnX(tilt.x) * point + position;
}

void main() {
  uv = corner;
  vec3 point = bend(corner);
  normal = cross(bend(corner + vec2(0.01, 0.0)) - point, bend(corner + vec2(0.0, 0.01)) - point);
  point.xy += isShadow * vec2(14.0, 26.0);
  float depth = 1400.0 / (1400.0 - point.z);
  vec2 screen = (point.xy - viewport * 0.5) * depth + viewport * 0.5;
  gl_Position = vec4(screen.x / viewport.x * 2.0 - 1.0, 1.0 - screen.y / viewport.y * 2.0, 0.0, 1.0);
}`;

const fragmentShader = `
precision highp float;
uniform sampler2D paper;
uniform vec3 fogColor;
uniform float isShadow, fog, visibility;
varying vec2 uv;
varying vec3 normal;

void main() {
  vec4 color = texture2D(paper, uv);
  if (isShadow > 0.5) {
    float strength = color.a * 0.34 * visibility;
    gl_FragColor = vec4(vec3(0.02, 0.1, 0.14) * strength, strength);
    return;
  }
  vec3 facing = normalize(normal);
  if (facing.z < 0.0) facing = -facing;
  float light = clamp(dot(facing, normalize(vec3(-0.45, -0.62, 0.8))), 0.0, 1.0);
  vec3 lit = color.rgb * mix(vec3(0.7, 0.8, 0.84), vec3(1.0), smoothstep(0.15, 0.95, light));
  gl_FragColor = vec4(mix(lit, fogColor * color.a, fog), color.a) * visibility;
}`;

const uniformNames = [
  "size",
  "viewport",
  "position",
  "tilt",
  "curl",
  "isShadow",
  "fogColor",
  "fog",
  "visibility",
] as const;

const columns = 28;
const rows = 10;
const vertexCount = columns * rows * 6;
const texturePadding = 24;
const textureScale = 2;
const fallDuration = 600;

function buildSheet() {
  const corners: number[] = [];
  for (let column = 0; column < columns; column++) {
    for (let row = 0; row < rows; row++) {
      const left = column / columns;
      const right = (column + 1) / columns;
      const top = row / rows;
      const bottom = (row + 1) / rows;
      corners.push(left, top, right, top, left, bottom, left, bottom, right, top, right, bottom);
    }
  }
  return new Float32Array(corners);
}

function drawPaper([width, height]: [number, number], fill: string, ink: string, font: string, blur: number, text?: string) {
  const picture = document.createElement("canvas");
  picture.width = (width + texturePadding * 2) * textureScale;
  picture.height = (height + texturePadding * 2) * textureScale;
  const pen = picture.getContext("2d");
  if (!pen) return picture;

  pen.scale(textureScale, textureScale);
  pen.filter = blur ? `blur(${blur * textureScale}px)` : "none";
  pen.fillStyle = fill;
  pen.beginPath();
  pen.roundRect(texturePadding, texturePadding, width, height, 14);
  pen.fill();
  pen.fillStyle = ink;
  if (text) {
    pen.font = font;
    pen.textBaseline = "middle";
    pen.fillText(text, texturePadding + 22, texturePadding + height / 2 + 1);
    return picture;
  }
  pen.globalAlpha = 0.32;
  [0.62, 0.8, 0.45].forEach((length, line) => {
    pen.beginPath();
    pen.roundRect(texturePadding + 20, texturePadding + height / 2 - 22 + line * 18, (width - 40) * length, 7, 4);
    pen.fill();
  });
  return picture;
}

function easeOut(progress: number) {
  return 1 - (1 - progress) ** 3;
}

function clamp(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

function readColor(styles: CSSStyleDeclaration, name: string) {
  return styles.getPropertyValue(`--color-${name}`).trim();
}

function toChannels(hex: string) {
  const digits = hex.length === 4 ? [...hex.slice(1)].map((digit) => digit + digit).join("") : hex.slice(1);
  return [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16) / 255);
}

export async function createPaperScene(canvas: HTMLCanvasElement, texts: Messages["hero"]["notes"], isWide: boolean) {
  const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  const shaders = [
    { type: gl.VERTEX_SHADER, source: vertexShader },
    { type: gl.FRAGMENT_SHADER, source: fragmentShader },
  ].map(({ type, source }) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return shader;
  });
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const uniforms = Object.fromEntries(
    uniformNames.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<(typeof uniformNames)[number], WebGLUniformLocation | null>;

  const styles = getComputedStyle(document.documentElement);
  const font = `600 23px ${styles.getPropertyValue("--font-bricolage")}`;
  await document.fonts.load(font);

  const sheet = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, sheet);
  gl.bufferData(gl.ARRAY_BUFFER, buildSheet(), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  function upload(picture: HTMLCanvasElement) {
    const texture = gl!.createTexture();
    gl!.bindTexture(gl!.TEXTURE_2D, texture);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, picture);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    return texture;
  }

  const layout = isWide ? wideLayout : narrowLayout;
  const ink = readColor(styles, "ink");
  const notes = layout.notes
    .map((note, order) => ({
      ...note,
      order,
      paper: upload(drawPaper(note.size, readColor(styles, note.color), ink, font, note.blur, note.text && texts[note.text])),
      shadow: upload(drawPaper(note.size, ink, ink, font, 9)),
    }))
    .sort((back, front) => back.position[2] - front.position[2]);
  gl.uniform3fv(uniforms.fogColor, toChannels(readColor(styles, "teal")));

  function draw({ milliseconds, swallowed, pointer }: Frame) {
    const { clientWidth: width, clientHeight: height } = canvas;
    const density = Math.min(window.devicePixelRatio, 2);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    gl!.viewport(0, 0, pixelWidth, pixelHeight);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform2f(uniforms.viewport, width, height);

    const spread = width / layout.width;
    const noteScale = layout.noteScale * Math.min(Math.max(spread, 0.75), 1.25);

    for (const { order, position, size, tilt, curl, paper, shadow } of notes) {
      const delay = (order / notes.length) * fallDuration * 0.5;
      const fallen = easeOut(clamp((milliseconds - delay) / (fallDuration * 0.5)));
      const wave = Math.sin(milliseconds / 1400 + order * 1.7);
      const startOfPull = (order % 5) * 0.08;
      const pull = clamp((swallowed - startOfPull) / (1 - startOfPull)) ** 2;
      const x = position[0] + (layout.mouth[0] - position[0]) * pull;
      const y = position[1] + (layout.mouth[1] - position[1]) * pull + wave * 8 * (1 - pull) - (1 - fallen) * 260;
      const shrink = noteScale * (1 - pull * 0.65);

      gl!.uniform2f(
        uniforms.size,
        (size[0] + texturePadding * 2) * shrink,
        (size[1] + texturePadding * 2) * shrink,
      );
      gl!.uniform3f(uniforms.position, x * spread, y, position[2] * (1 - pull));
      gl!.uniform3f(
        uniforms.tilt,
        tilt[0] + wave * 0.06 - pointer[1] * 0.12,
        tilt[1] + pointer[0] * 0.12,
        tilt[2] + (1 - fallen) * 0.4,
      );
      gl!.uniform1f(uniforms.curl, curl);
      gl!.uniform1f(uniforms.fog, position[2] < -150 ? 0.22 : 0);
      gl!.uniform1f(uniforms.visibility, fallen * (1 - clamp((pull - 0.85) / 0.15)));

      gl!.uniform1f(uniforms.isShadow, 1);
      gl!.bindTexture(gl!.TEXTURE_2D, shadow);
      gl!.drawArrays(gl!.TRIANGLES, 0, vertexCount);
      gl!.uniform1f(uniforms.isShadow, 0);
      gl!.bindTexture(gl!.TEXTURE_2D, paper);
      gl!.drawArrays(gl!.TRIANGLES, 0, vertexCount);
    }
  }

  function destroy() {
    notes.forEach(({ paper, shadow }) => {
      gl!.deleteTexture(paper);
      gl!.deleteTexture(shadow);
    });
    shaders.forEach((shader) => gl!.deleteShader(shader));
    gl!.deleteBuffer(sheet);
    gl!.deleteProgram(program);
  }

  return { draw, destroy };
}
