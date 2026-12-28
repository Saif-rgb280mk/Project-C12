"""Shared stage for the night series: camera and light helpers, posing, rooms, monsters, and the still/edit render loop.
An episode file calls start(...), defines SHOTS = {number: function(u, t)}, and ends with go(SHOTS).  Shot k lives at source time 10*k."""
import sys, os, time, json, math
from lib import *; import lib, street
from street import wave, person
MD, OUT, MODE = sys.argv[1:4]; FPS = 24; W_, H_ = map(int, os.environ.get('SIZE', '576x1024').split('x')); PI = math.pi
E = lambda a, b, t: (lambda x: x*x*(3-2*x))(min(1, max(0, (t-a)/(b-a)))); mix = lambda a, b, k: tuple(x+(y-x)*k for x, y in zip(a, b))
S = {'people': [], 'lights': [], 'hide': [], 'groups': []}; FAR = (0, -500, 0)
def start(fog=None, exposure=1.0):
    if fog: lib.FOG.update(fog)
    S['s'] = reset(W_, H_, int(os.environ.get('SPP', 8))); S['ex'] = exposure; return S['s']
def camera(): S['cam'] = cam((0, -5, 1), (0, 10, 2), 32); return S['cam']
def shot(p0, p1, q0, q1, k, lens, t, shake=.012, f=None, foc=None):
    C = S['cam']; c = C.data; n = lambda s: math.sin(t*1.7+s)*.6+math.sin(t*3.1+s*2.3)*.4; C.location = mix(p0, p1, k); C.location += V((n(1)*shake, 0, n(4)*shake)); aim(C, mix(q0, q1, k)); c.lens = lens; c.dof.use_dof = f is not None
    if f: c.dof.aperture_fstop = f; c.dof.focus_distance = (V(foc)-C.location).length
def lamp(col=(.55, .72, 1), size=.3, blend=.9, ang=55): l = spot((0, 0, 0), (0, 1, 0), 0, col, ang, blend, size); S['lights'].append(l); return l
def light(l, p, q, e, col=None, ang=None):
    l.location = p; aim(l, q); l.data.energy = e
    if col: l.data.color = col
    if ang: l.data.spot_size = math.radians(ang)
def cast(p): S['people'].append(p); p['home'] = tuple(p['root'].location); p['m0'] = (tuple(p['mouth'].scale), tuple(p['mouth'].location)); return p
def put(p, x, y, face=0, z=0): p['root'].location = (x, y, z); p['root'].rotation_euler = (0, 0, face)      # face 0 looks along -Y, pi along +Y
_G = {}
def gape(p, k=1, w=1):      # a real open mouth: a dark hole in the face, with the drawn line put away
    n = p['root'].name
    if n not in _G: _G[n] = ball(.066, FAR, mat('gape', (.012, .004, .006), .9), p['head'], (1, .16, 1), 24, 16)
    k = max(0, k); p['mouth'].scale = (.001,)*3 if k > .08 else (.6, 1, -1); p['mouth'].location = (0, -.05, .1) if k > .08 else (0, 0, .27); o = _G[n]; o.location = (0, -.212, .118-.012*k) if k > .08 else FAR; o.scale = (.80*w, .16, .25+1.0*k)
_T = {}
def grin(p, k=1):      # far too wide, and full of teeth
    n = p['root'].name
    if n not in _T:
        g = empty((0, 0, 0), p['head']); X = np.linspace(-1, 1, 25); y = lambda x: -.213+.010*x*x; up = lambda x: .088+.075*x*x; lo = lambda x: up(x)-.080*(1-x*x)**.6
        raw('grin', [(x*.165, y(x), up(x)) for x in X]+[(x*.165, y(x), lo(x)) for x in X], [(i, i+25, i+26, i+1) for i in range(24)], mat('grinbk', (.010, .002, .004), .8), g, False); tm = mat('grintooth', (.62, .58, .44), .4)
        for x in np.linspace(-.86, .86, 12): h = (up(x)-lo(x)); box((.0215, .012, h*.50), (x*.165, y(x)-.004, up(x)-h*.24), tm, g, .004); box((.0200, .012, h*.36), (x*.165+.004, y(x)-.003, lo(x)+h*.17), tm, g, .004)
        _T[n] = g
    p['mouth'].scale = (.001,)*3; p['mouth'].location = (0, -.05, .1); _T[n].location = (0, 0, 0); _T[n].scale = (k, 1, k)
_FK = [1]
def fogk(k):      # thinner haze for the very wide shots
    if _FK[0] != k:
        _FK[0] = k
        for m in D.materials:
            n = m.node_tree and m.node_tree.nodes.get('fogm')
            if n: n.inputs[1].default_value = -lib.FOG['dens']*k
def nogape():
    for o in _T.values(): o.location = FAR
    _nog()
def _nog(): [setattr(o, 'location', FAR) for o in _G.values()]
_F = {}
def _face(p, kind):
    n = (p['root'].name, kind)
    if n not in _F:
        g = empty((0, 0, 0), p['head']); bk = mat('hollow', (.010, .003, .006), .9); rg = mat('ring', (.16, .06, .07), .8); wh = mat('eyewhite', (.86, .84, .80), .25); gw = mat('pin', (1, .96, .88), emit=7, fog=False)
        for s in (-1, 1):
            if kind == 'terror': ball(.064, (.098*s, -.200, .280), rg, g, (1, .22, 1.25)); ball(.053, (.098*s, -.207, .288), wh, g, (1, .25, 1.22)); ball(.013, (.098*s, -.2215, .288), bk, g, (1, .4, 1))
            else: ball(.072, (.100*s, -.200, .285), bk, g, (1, .25, 1.35)); ball(.011, (.100*s, -.222, .285), gw, g, (1, .5, 1)); [tube([(.100*s+d, -.212, .24), (.100*s+d*1.2, -.216, .14), (.100*s+d*1.1, -.216, .05-.03*abs(d)*30)], .0075, bk, g) for d in (-.030, .004, .034)]
        _F[n] = g
    _F[n].location = (0, 0, 0); eyes(p, .001, .001)
def terror(p, k=1): _face(p, 'terror'); gape(p, k, .80)      # white eyes, pinprick pupils, dark rings, and a scream
def wrong(p, k=1): _face(p, 'wrong'); grin(p, k)      # hollow eyes that run, and far too many teeth
def noface():
    for (n, k), g in _F.items(): g.location = FAR
    for p in S['people']: eyes(p, 1, 1)
_LR = {}
def leer(p, k=1, kind='terror'):      # a grin that does not reach the eyes: pinprick pupils ('terror') or running black holes ('wrong'); kind None keeps his own eyes
    _LR[p['root'].name] = p
    if kind: _face(p, kind)
    if k > .02: grin(p, k)
def faces0():      # everybody who leered gets the ordinary face back; call it before each frame
    nogape(); [setattr(g, 'location', FAR) for g in _F.values()]
    for p in _LR.values():
        eyes(p, 1, 1)
        if 'm0' in p: p['mouth'].scale, p['mouth'].location = p['m0']
        else: smile(p, 1)
def smile(p, s): p['mouth'].scale = (1, 1, s); p['mouth'].location = (0, 0, .135*(1-s))                     # negative turns the smile upside down
def run(p, t, ph=0): a = math.sin(t*13+ph); p['R'].rotation_euler = (1.1*a, -.1, 0); p['L'].rotation_euler = (-1.1*a, .1, 0); p['eR'].rotation_euler = p['eL'].rotation_euler = (-.9, 0, 0); p['root'].location.z = .10*abs(a); p['root'].rotation_euler.x = -.14
def walk(p, t, ph=0): a = math.sin(t*7+ph); p['R'].rotation_euler = (.5*a, -.08, 0); p['L'].rotation_euler = (-.5*a, .08, 0); p['root'].location.z = .035*abs(a); p['root'].rotation_euler.y = .03*a
def hold(p, side='R', up=1.35, out=.1, bend=-.35): s = -1 if side == 'R' else 1; p[side].rotation_euler = (-up, s*-out, 0); p['e'+side].rotation_euler = (bend, 0, 0)
def look(p, x=0, y=0, z=0): p['head'].rotation_euler = (x, y, z)
def eyes(p, sx=1, sz=1):
    for e in p['eyes']: e.scale = (sx, .35, 1.55*sz)
def moon_mat(name='moonm', e=1.5, col=(1, .93, .74)):      # glowing, with grey seas and craters
    m = D.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); em = N.new('ShaderNodeEmission'); em.inputs[1].default_value = e; tc = N.new('ShaderNodeTexCoord'); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.7; n.inputs['Detail'].default_value = 7; v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 5; L.new(tc.outputs['Normal'], n.inputs['Vector']); L.new(tc.outputs['Normal'], v.inputs['Vector'])
    r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .40; r.color_ramp.elements[1].position = .60; r.color_ramp.elements[0].color = (*[c*.36 for c in col], 1); r.color_ramp.elements[1].color = (*col, 1); L.new(n.outputs[0], r.inputs[0]); q = N.new('ShaderNodeValToRGB'); q.color_ramp.elements[0].position = .10; q.color_ramp.elements[1].position = .22; q.color_ramp.elements[0].color = (.5, .5, .5, 1); L.new(v.outputs[0], q.inputs[0]); x = N.new('ShaderNodeMixRGB'); x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = .8; L.new(r.outputs[0], x.inputs[1]); L.new(q.outputs[0], x.inputs[2]); L.new(x.outputs[0], em.inputs[0]); L.new(em.outputs[0], o.inputs[0]); return m
def disc_eyes(p, m, r=.062): p['moon'] = [ball(r, (.105*s, -.200, .29), m, p['head'], (1, .30, 1)) for s in (-1, 1)]; return p
def moon_on(p, k=1):
    for e in p.get('moon', []): e.scale = (max(.001, min(1, k*1.0 if k else 0)), .30, max(.001, k)); e.hide_render = k <= 0
    for e in p['eyes']: e.hide_render = k > 0
def load(name, m, parent=None): z = np.load(f'{MD}/{name}.npz'); return raw(name, z['v'], z['f'][:, ::-1], m, parent)
def group(x=0, y=0): g = empty((x, y, 0)); S['groups'].append(g); return g
def reset_pose():
    nogape()
    for l in S['lights']: l.data.energy = 0
    S['s'].view_settings.exposure = S['ex']
    for p in S['people']:
        p['root'].location = FAR; p['root'].rotation_euler = (0, 0, 0); p['root'].scale = p.setdefault('sc', tuple(p['root'].scale)); look(p); smile(p, 1); eyes(p); moon_on(p, 0)
        for q in 'RL': p[q].rotation_euler = (0, .10 if q == 'L' else -.10, 0); p['e'+q].rotation_euler = (0, 0, 0)
    for o in S['hide']: o.location = FAR
def prune():      # leave out of the render whatever is nowhere near this shot: far fewer things to load
    c = S['cam'].location
    for g in S['groups']: 
        far = abs(g.location.x-c.x) > 45
        if g.get('off') != far:
            g['off'] = far
            for o in g.children_recursive: o.hide_render = far
def bake(dynamic=(), drop=()):
    """Merge everything that never moves on its own into a few objects: far less to load per frame.  dynamic: objects moved, hidden or recoloured by the shots; drop: roots to delete."""
    dead = [c for r in drop for c in r.children_recursive]; keep = {o.name for o in dynamic}; [keep.add(p['root'].name) for p in S['people']]; [keep.add(o.name) for o in S['hide']]
    [D.objects.remove(o) for o in dead]; bpy.context.view_layer.update(); bins = {}
    for o in bpy.context.scene.objects:
        if o.type not in ('MESH', 'CURVE') or o.hide_render: continue
        q = o; ok = True; top = None
        while q: ok = ok and q.name not in keep; top = q if q in S['groups'] else top; q = q.parent
        if ok: bins.setdefault((top, o.type), []).append(o)
    dg = bpy.context.evaluated_depsgraph_get(); n = 0
    for (top, _), L_ in bins.items():
        vs, fs, mi, sm, mats, off = [], [], [], [], [], 0; inv = top.matrix_world.inverted() if top else None
        for o in L_:
            e = o.evaluated_get(dg); m = e.to_mesh(); k = len(m.vertices)
            if not k: continue
            co = np.empty(k*3, 'f4'); m.vertices.foreach_get('co', co); M = np.array((inv @ o.matrix_world) if top else o.matrix_world); vs.append(co.reshape(-1, 3) @ M[:3, :3].T+M[:3, 3]); fl = np.linalg.det(M[:3, :3]) < 0; sl = [mats.index(x) if x in mats else (mats.append(x) or len(mats)-1) for x in (o.data.materials or [None])]
            for f in m.polygons: v = [i+off for i in f.vertices]; fs.append(v[::-1] if fl else v); mi.append(sl[min(f.material_index, len(sl)-1)]); sm.append(f.use_smooth)
            off += k; e.to_mesh_clear(); n += 1
        me = D.meshes.new('baked'); me.from_pydata(np.concatenate(vs).tolist(), [], fs); [me.materials.append(x) for x in mats]; me.polygons.foreach_set('material_index', mi); me.polygons.foreach_set('use_smooth', sm); me.update(); b = D.objects.new('baked', me); bpy.context.scene.collection.objects.link(b); b.parent = top; [D.objects.remove(o) for o in L_]
    print('baked', n, 'objects into', len(bins), flush=True)
def room(x, W, L, H, wall, floor, win=None, bars=True):
    """A room at (x, 0): the camera side is -Y, windows (cx, cz, w, h) in the +Y wall."""
    g = group(x); y1 = L/2; box((W, L, .1), (0, 0, -.05), floor, g); g['ceil'] = 0; c = box((W, L, .1), (0, 0, H+.05), wall, g); box((.1, L, H), (-W/2, 0, H/2), wall, g); box((.1, L, H), (W/2, 0, H/2), wall, g); box((W, .1, H), (0, -y1, H/2), wall, g); fr = mat('rframe', (.40, .38, .34), .7, fog=False); xs = -W/2
    for cx, cz, w, h in sorted(win or []):
        if cx-w/2 > xs: box((cx-w/2-xs, .15, H), ((xs+cx-w/2)/2, y1, H/2), wall, g)
        box((w, .15, cz-h/2), (cx, y1, (cz-h/2)/2), wall, g); box((w, .15, H-cz-h/2), (cx, y1, (H+cz+h/2)/2), wall, g); xs = cx+w/2
        for a in (-1, 1): box((.08, .24, h+.16), (cx+a*w/2, y1-.04, cz), fr, g); box((w+.2, .28, .08), (cx, y1-.04, cz+a*h/2), fr, g)
        if not bars: continue
        box((.045, .08, h), (cx, y1, cz), fr, g); box((w, .096, .049), (cx, y1, cz+.08), fr, g)
    if xs < W/2: box((W/2-xs, .15, H), ((xs+W/2)/2, y1, H/2), wall, g)
    return g, c
def go(SHOTS):
    s = S['s']; FR = {}
    def frame(t, path): k = int(t//10+1e-6); reset_pose(); SHOTS[k](t-10*k, t); prune(); bpy.context.view_layer.update(); s.render.filepath = path; t0 = time.time(); bpy.ops.render.render(write_still=True); return time.time()-t0
    if MODE == 'edit':      # edit EPISODE[,EPISODE] [dry | part/of]
        need = []
        for ep in sys.argv[4].split(','):
            e = json.load(open(ep+'/edit.json')); card = e['card'] if 'card' in json.load(open(ep+'/script.json')) else e['end']      # no end card: the last shot runs to the end
            for k, (o, src) in enumerate(e['shots']): need += range(round(src*FPS), round(src*FPS)+round((e['shots']+[[card, 0]])[k+1][0]*FPS)-round(o*FPS))
        need = [f for f in sorted(set(need)) if not os.path.exists(f'{OUT}/{f:05d}.jpg')]; print('to render', len(need), flush=True)
        if sys.argv[5:] != ['dry']:
            if len(sys.argv) > 5: a, b = map(int, sys.argv[5].split('/')); need = need[len(need)*a//b:len(need)*(a+1)//b]
            for f in need: s.cycles.seed = f; print(f, round(frame(f/FPS, f'{OUT}/{f:05d}.jpg'), 1), flush=True)
    else:
        for x in sys.argv[4].split(','): print('S', x, round(frame(float(x), f'{OUT}/s_{x}.jpg'), 1), flush=True)
