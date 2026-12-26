// The forked tree is a story landmark. Tapered limbs, fluted bark and
// embedded roots share a single draw call, separate from measured terrain.
globalThis.buildSnag = function buildSnag(T, { uniforms, lamp }, floorAt, { x: CX, z: CZ }) {
  const model = new T.Group();
  model.name = 'Sunken tree';
  const base = floorAt(CX, CZ);
  model.position.set(CX, base, CZ);
  const pos = [], tint = [], indices = [];
  const tau = Math.PI * 2;
  let seed = 4217;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const v = (...a) => new T.Vector3(...a);
  function limb(points, radius, twig = .035, color = 0xc68b57) {
    const path = new T.CatmullRomCurve3(points.map((p) => v(...p)));
    const first = pos.length / 3;
    const sides = radius > .3 ? 18 : 9;
    const steps = 4 * (points.length - 1);
    const frame = path.computeFrenetFrames(steps, false);
    const grain = Array.from({ length: sides }, () => random());
    const wood = new T.Color(color);
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const p = path.getPointAt(t);
      const size = twig + (radius - twig) * (1 - t) ** 1.17;
      for (let k = 0; k < sides; k++) {
        const angle = (k / sides + .041 * Math.sin(4 * t + .7)) * tau;
        const r = size * (1.05 - .23 * grain[k] + .045 * Math.sin(k + 7 * t));
        const u = p.clone()
          .addScaledVector(frame.normals[j], r * Math.cos(angle))
          .addScaledVector(frame.binormals[j], r * Math.sin(angle));
        if (j === steps) u.addScaledVector(frame.tangents[j], random() * twig);
        pos.push(...u.toArray());
        const c = wood.clone().multiplyScalar(.68 + .36 * t + .27 * grain[k]);
        tint.push(c.r, c.g, c.b);
        if (j < steps) {
          const a = first + j * sides + k, b = first + j * sides + (k + 1) % sides;
          indices.push(a, b, a + sides, b, b + sides, a + sides);
        }
      }
    }
    const end = first + steps * sides;
    for (let k = 1; k < sides - 1; k++) indices.push(end, end + k, end + k + 1);
  }
  // The low fork frames the reveal. Smaller broken branches give the fish room to pass.
  limb([[0,-1.4,0], [.12,1.6,.2], [-.3,4.1,.14], [.4,5.5,0], [.08,8,-.36],
    [1.1,10,-.68], [1.32,12.7,-1.3], [.94,14.6,-1.05]], 1.56, .25, 0xb07b50);
  limb([[-.24,3.36,.11], [-1.17,5.68,.45], [-3.36,7.03,1.33], [-4.6,9.7,1.21],
    [-6.7,11.35,2.6]], .72, .18);
  limb([[-3.28,7.05,1.32], [-4.56,7.47,2.17], [-6.46,7.39,3.13], [-7.9,8.7,3.6]], .35, .08);
  limb([[-4.51,9.54,1.24], [-4.3,11.7,.8], [-4.83,13.1,.54]], .24, .04);
  limb([[-4.38,11.55,.84], [-3.65,12.6,1.1]], .13);
  limb([[.2,5,0], [2.8,6.12,-.28], [4.5,8.4,.12], [4.76,10.4,.47],
    [6.6,12.67,.77], [6.74,14.14,.98]], .62, .115, 0xd9a069);
  limb([[4.55,8.5,.1], [6.22,8.78,-.86], [8.7,10,-.78]], .28, .06);
  limb([[6.3,8.74,-.91], [7.19,9.93,-1.38]], .19);
  limb([[.18,7.54,-.28], [-1.06,8.21,-2.41], [-1.76,10.2,-3.57], [-1.7,12.8,-3.44]], .38, .09);
  limb([[-1.5,9.4,-3.12], [-3.35,10.35,-4.22], [-4.16,10.33,-5.58]], .19);
  limb([[1.1,10.7,-.91], [2.18,11.73,-1.98], [2.73,13.84,-2.75]], .24);
  limb([[.07,2.42,.12], [.42,3.72,2.3], [1.84,4.86,3.77], [2.36,6.38,4]], .42, .16);
  limb([[.42,3.72,2.3], [-.59,4.05,3.44], [-.96,4.61,4.24]], .18);
  for (let k = 0; k < 11; k++) {
    const a = k * 2.4, length = 3.5 + 4.5 * random();
    const x = length * Math.cos(a), z = length * Math.sin(a);
    const root = (t, rise) => [x * t, floorAt(CX + x * t, CZ + z * t) - base + rise, z * t];
    limb([root(.07, 1 + random()), root(.32, .4), root(.62, random() * .33), root(1, -.38)],
      .51 + .27 * random(), .098, 0x986c44);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('tint', new T.Float32BufferAttribute(tint, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    vertexShader: `
 attribute vec3 tint; varying vec3 P,N,C;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;C=tint;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
    fragmentShader: `
 varying vec3 P,N,C; uniform float water,natural,cutaway; ${lamp}
 void main(){
 vec3 n=normalize(N);
 float a=texture2D(grain,P.xz*.043+P.y*.034).r;
 float b=texture2D(grain,P.xz*.013-P.y*.014).r;
 float s=clamp(.36+.66*max(0.,dot(n,normalize(vec3(.25,1.,.45))))+.14*n.y,.25,1.1);
 // Vertical weathering catches the torch. Silt gathers on upward faces.
 float streak=texture2D(grain,P.xz*.091+vec2(.0025,.001)*P.y).r;
 vec3 col=mix(C*.62,C*1.18,.37*a+.63*streak);
 float algae=smoothstep(.36,.77,b*.6+.4*a);
 col=mix(col,vec3(.39,.44,.22),algae*.39);
 float silt=smoothstep(.17,.92,n.y)*smoothstep(.28,.83,.46*a+.54*b);
 col=mix(col,vec3(.79,.72,.56),silt*.72);
 col=col*s+vec3(.036,.043,.051);
 col+=vec3(.32,.35,.22)*caustic(P,water-P.y)*(1.-cutaway)*s;
 float submerged=step(P.y,water)*natural;
 col=mix(col,vec3(.096,.35,.286),submerged*smoothstep(3.,17.,length(cameraPosition-P)));
 vec3 lit=illuminate(col,P);
 if(swimHaze>0.){
   float d=swimHaze*length(cameraPosition-P);
   lit=mix(waterTint,lit,exp(-d*d));
 }
 gl_FragColor=vec4(lit,1.);}`,
  });
  model.add(new T.Mesh(geo, mat));
  return model;
};
