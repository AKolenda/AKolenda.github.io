/* Hero aurora: a slow, silk-like cool-to-warm gradient drawn by one small WebGL fragment shader.
   - Renders at reduced resolution (the field is smooth, so CSS upscaling is free and invisible) at ~30 fps.
   - Pauses when the hero is off-screen (IntersectionObserver) or the tab is hidden; resumes where it left off.
   - prefers-reduced-motion: reduce draws one still frame and never loops.
   - No WebGL: the canvas stays hidden and the static CSS gradient on .aurora shows instead. */
(function () {
  var host = document.querySelector(".aurora");
  if (!host) return;
  var canvas = host.querySelector("canvas");
  if (!canvas) return;

  function start() {
    var gl;
    try {
      // failIfMajorPerformanceCaveat: no shader on software GL (no GPU); the static CSS gradient shows instead.
      gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    } catch (e) {}
    if (!gl) return;

    var VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var FRAG = [
      "precision mediump float;",
      "uniform vec2 R;uniform float T;",
      "void main(){",
      " vec2 p=(gl_FragCoord.xy-.5*R)/R.y;",
      " float t=T*.045;",
      " vec2 q=p*1.15;",
      // layered sine warps fold the plane into soft ribbons
      " for(int i=1;i<6;i++){float f=float(i);",
      "  q+=vec2(.62/f*sin(f*1.35*q.y+t*1.7+f*.8),.5/f*cos(f*1.15*q.x-t*1.3+f*1.9));}",
      " float s=.5+.5*sin(q.x*1.35+q.y*.75+t);",
      " float w=.5+.5*sin(q.y*1.9-q.x*.55-t*.8+1.3);",
      // cool white base, blue ribbons, gold only as thin warm streaks between them
      " vec3 base=vec3(.95,.97,1.),ice=vec3(.78,.9,1.),blue=vec3(.42,.66,.98),cob=vec3(.16,.44,.9);",
      " vec3 gold=vec3(1.,.84,.5),amber=vec3(.99,.73,.4);",
      " float b=smoothstep(.4,.95,s);",
      " vec3 c=mix(base,ice,smoothstep(.05,.55,s));",
      " c=mix(c,blue,b*.85);c=mix(c,cob,smoothstep(.86,1.,s)*.55);",
      " float g=smoothstep(.6,.97,w)*(1.-b*.8);",
      " c=mix(c,mix(gold,amber,w),g*.75);",
      // silk sheen: thin bright folds that drift with the ribbons
      " float sh=pow(1.-abs(sin((q.x-q.y)*2.2+t*1.4)),5.);",
      " c=mix(c,vec3(1.),sh*.45);",
      // lift toward white near the top so the header stays calm
      " float top=smoothstep(.15,.62,gl_FragCoord.y/R.y);",
      " c=mix(c,vec3(.985,.988,1.),top*.35);",
      " c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;",
      " gl_FragColor=vec4(c,1.);",
      "}"
    ].join("\n");

    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uR = gl.getUniformLocation(prog, "R"), uT = gl.getUniformLocation(prog, "T");

    var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
    var time = 18, last = 0, raf = 0, running = false, onScreen = true, lost = false;

    function size() {
      var w = host.clientWidth, h = host.clientHeight;
      var k = Math.min(0.5, 720 / Math.max(w, 1));
      var cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        gl.viewport(0, 0, cw, ch);
      }
      gl.uniform2f(uR, cw, ch);
    }
    function draw() {
      if (lost) return;
      gl.uniform1f(uT, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = now - last;
      if (dt < 32) return; // ~30 fps is plenty for a slow drift
      last = now;
      time += Math.min(dt, 100) / 1000;
      draw();
    }
    function update() {
      var go = onScreen && !document.hidden && !reduce.matches && !lost;
      if (go && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!go && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }

    size();
    draw();
    host.classList.add("is-live");

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[entries.length - 1].isIntersecting;
        update();
      }).observe(host);
    }
    document.addEventListener("visibilitychange", update);
    if (reduce.addEventListener) reduce.addEventListener("change", update);
    else if (reduce.addListener) reduce.addListener(update);

    var rt = 0;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { size(); draw(); }, 120);
    }, { passive: true });

    canvas.addEventListener("webglcontextlost", function (e) {
      e.preventDefault();
      lost = true;
      update();
      host.classList.remove("is-live");
    });

    update();
  }

  // Start after the page has loaded so the shader never competes with first paint.
  function later() {
    if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 600 });
    else setTimeout(start, 1);
  }
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later);
})();
