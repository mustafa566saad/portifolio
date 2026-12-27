// Draw only on resize and pointer movement. The CSS sky remains if WebGL is unavailable.
export function createSky(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false })
  if (!gl) return { draw: (_x?: number, _y?: number) => {}, destroy: () => {} }
  const program = gl.createProgram()!
  const shader = (type: number, source: string) => {
    const stage = gl.createShader(type)!
    gl.shaderSource(stage, source)
    gl.compileShader(stage)
    gl.attachShader(program, stage)
    gl.deleteShader(stage)
  }

  shader(gl.VERTEX_SHADER, `
    attribute vec2 a;
    void main() { gl_Position = vec4(a, 0., 1.); }
  `)
  shader(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform vec2 size;
    uniform vec2 pointer;
    uniform float day;

    float hash(vec2 p) {
      vec3 p3 = fract(p.xyx * .1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    float stars(vec2 pos, float scale) {
      vec2 cells = pos / scale;
      vec2 id = floor(cells);
      float k = hash(id);
      vec2 center = .1 + .8 * vec2(hash(id + 9.), hash(id - 8.));
      vec2 d = (fract(cells) - center) * scale;
      float r = length(d);
      float star = 1. - smoothstep(.12, 1.45, r);
      if (k > .968) {
        vec2 ray = abs(d);
        star += exp(-.23*r - 2.2*min(ray.x,ray.y));
      }
      return star * k;
    }
    void main(){
      vec2 pixel = gl_FragCoord.xy;
      vec2 uv = pixel / size;
      vec2 offset = pointer - .5;
      float star = .74 * stars(pixel + offset*16.,84.) + .36*stars(pixel + offset*7.,41.);
      float glow = max(0.,1.-length((uv-pointer)*vec2(1.2,1.)));
      float grain = hash(pixel);
      vec3 tint = mix(vec3(.52,.24,1.),vec3(1.,.46,.71),day);
      float shine = star * (1. - day*.75) + grain*.065;
      vec3 color = mix(tint, vec3(1.), min(1.,shine*2.));
      float alpha = shine + .2*glow*glow;
      gl_FragColor = vec4(color*alpha,alpha);
    }
  `)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return { draw: (_x?: number, _y?: number) => {}, destroy: () => {} }
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW)
  const vertex = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(vertex)
  gl.vertexAttribPointer(vertex, 2, gl.FLOAT, false, 0, 0)
  const size = gl.getUniformLocation(program, 'size')
  const pointer = gl.getUniformLocation(program, 'pointer')
  const day = gl.getUniformLocation(program, 'day')
  let frame = 0
  const draw = (x = .5, y = .5) => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      gl.uniform2f(pointer, x, 1 - y)
      gl.uniform1f(day, document.documentElement.dataset.theme === 'day' ? 1 : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    })
  }
  const observer = new ResizeObserver(() => {
    const scale = Math.min(1.35, devicePixelRatio, 2160 / canvas.clientWidth)
    canvas.width = canvas.clientWidth * scale
    canvas.height = canvas.clientHeight * scale
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(size, canvas.width, canvas.height)
    draw()
  })
  observer.observe(canvas)
  function destroy() {
    observer.disconnect()
    cancelAnimationFrame(frame)
    gl!.deleteBuffer(buffer)
    gl!.deleteProgram(program)
  }
  return { draw, destroy }
}
