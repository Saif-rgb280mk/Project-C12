"""Blender helpers for the night-horror look: fogged materials, toy-block people, the monster, houses, lights."""
import bpy, math, random, numpy as np
from mathutils import Vector as V, Euler
D = bpy.data
FOG = dict(col=(.020, .045, .085), dens=.020)
def reset(w=720, h=1280, spp=16):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.preferences.addon_enable(module='cycles'); s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.samples = spp; c.use_adaptive_sampling = True; c.use_light_tree = False; c.adaptive_threshold = .03; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_prefilter = 'FAST'; c.max_bounces = 3; c.diffuse_bounces = 1; c.glossy_bounces = 2; c.transmission_bounces = 1; c.sample_clamp_indirect = 4; c.sample_clamp_direct = 12; c.caustics_reflective = c.caustics_refractive = False
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100; s.render.fps = 24; s.render.use_persistent_data = True; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.render.image_settings.file_format = 'JPEG'; s.render.image_settings.quality = 95
    return s
_m = {}
def mat(name, col, rough=.75, bump=0, bscale=30, emit=0, var=.0, vscale=4, spec=.4, fog=True, col2=None, sss=0, coord='Object', stretch=(1, 1, 1), metal=0):
    if name in _m and name in D.materials: return D.materials[name]
    m = D.materials.new(name); _m[name] = m; m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; N.clear(); out = N.new('ShaderNodeOutputMaterial'); b = N.new('ShaderNodeBsdfPrincipled')
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = spec; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.4, .12, .08); b.inputs['Subsurface Scale'].default_value = .02
    tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; L.new(tc.outputs[coord], mp.inputs[0])
    if var:
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = vscale; n.inputs['Detail'].default_value = 8; n.inputs['Roughness'].default_value = .65; L.new(mp.outputs[0], n.inputs['Vector']); r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .36; r.color_ramp.elements[1].position = .64
        r.color_ramp.elements[0].color = (*(col2 or [c*(1-var) for c in col]), 1); r.color_ramp.elements[1].color = (*col, 1); L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Base Color'])
    if bump:
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bscale; n.inputs['Detail'].default_value = 6; L.new(mp.outputs[0], n.inputs['Vector']); u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = min(1, bump); u.inputs['Distance'].default_value = .02*max(1, bump); L.new(n.outputs[0], u.inputs['Height']); L.new(u.outputs[0], b.inputs['Normal'])
    end = b
    if fog and FOG['dens'] > 0:   # cheap fog: fade to a blue haze with distance from the camera (camera rays only)
        cd = N.new('ShaderNodeCameraData'); e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (*FOG['col'], 1); ma = N.new('ShaderNodeMath'); ma.name = 'fogm'; ma.operation = 'MULTIPLY'; ma.inputs[1].default_value = -FOG['dens']; ex = N.new('ShaderNodeMath'); ex.operation = 'EXPONENT'; sb = N.new('ShaderNodeMath'); sb.operation = 'SUBTRACT'; sb.inputs[0].default_value = 1
        lp = N.new('ShaderNodeLightPath'); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mx = N.new('ShaderNodeMixShader'); L.new(cd.outputs['View Distance'], ma.inputs[0]); L.new(ma.outputs[0], ex.inputs[0]); L.new(ex.outputs[0], sb.inputs[1]); L.new(sb.outputs[0], mu.inputs[0]); L.new(lp.outputs['Is Camera Ray'], mu.inputs[1]); L.new(mu.outputs[0], mx.inputs[0]); L.new(b.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); end = mx
    L.new(end.outputs[0], out.inputs[0]); return m
def link(o, parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent = parent
    return o
def empty(loc=(0, 0, 0), parent=None): o = D.objects.new('e', None); o.location = loc; return link(o, parent)
def raw(name, v, f, m, parent=None, smooth=True, loc=(0, 0, 0)):
    me = D.meshes.new(name); me.from_pydata([tuple(map(float, p)) for p in v], [], [tuple(map(int, p)) for p in f]) if len(v) < 5000 else fast(me, v, f)
    if smooth: me.shade_smooth()
    if m: me.materials.append(m)
    o = D.objects.new(name, me); o.location = loc; return link(o, parent)
def fast(me, v, f):
    me.vertices.add(len(v)); me.vertices.foreach_set('co', np.asarray(v, 'f4').ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', np.asarray(f, 'i4').ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 3)); me.update(calc_edges=True); me.validate()
def box(size, loc, m, parent=None, bev=.0, seg=3, rot=None, taper=1):
    x, y, z = [s/2 for s in size]; t = taper; v = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x*t, -y*t, z), (x*t, -y*t, z), (x*t, y*t, z), (-x*t, y*t, z)]
    o = raw('box', v, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, parent, smooth=bev > 0, loc=loc)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = seg; b.limit_method = 'NONE'; b.harden_normals = False
    if rot: o.rotation_euler = rot
    return o
def tube(pts, r, m, parent=None, r2=None, n=10):
    c = D.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = max(1, n//4); s = c.splines.new('POLY'); s.points.add(len(pts)-1); c.use_fill_caps = True
    for i, p in enumerate(pts): s.points[i].co = (*p, 1); s.points[i].radius = 1 if r2 is None else 1+(r2/r-1)*i/(len(pts)-1)
    c.materials.append(m); return link(D.objects.new('t', c), parent)
def ball(r, loc, m, parent=None, sc=(1, 1, 1), n=20, k=12):
    v = [(r*math.sin(math.pi*j/k)*math.cos(2*math.pi*i/n), r*math.sin(math.pi*j/k)*math.sin(2*math.pi*i/n), r*math.cos(math.pi*j/k)) for j in range(k+1) for i in range(n)]
    o = raw('ball', v, [(j*n+i, (j+1)*n+i, (j+1)*n+(i+1) % n, j*n+(i+1) % n) for j in range(k) for i in range(n)], m, parent, loc=loc); o.scale = sc; return o
def spot(loc, target, power, col, angle=40, blend=.6, size=.2):
    l = D.lights.new('s', 'SPOT'); l.energy = power; l.color = col; l.spot_size = math.radians(angle); l.spot_blend = blend; l.shadow_soft_size = size; o = link(D.objects.new('s', l)); o.location = loc; aim(o, target); return o
def point(loc, power, col, size=.1, parent=None): l = D.lights.new('p', 'POINT'); l.energy = power; l.color = col; l.shadow_soft_size = size; o = link(D.objects.new('p', l), parent); o.location = loc; return o
def aim(o, target): o.rotation_euler = (V(target)-V(o.location)).to_track_quat('-Z', 'Y').to_euler()
def sun(target_dir, power, col, angle=2): l = D.lights.new('u', 'SUN'); l.energy = power; l.color = col; l.angle = math.radians(angle); o = link(D.objects.new('u', l)); o.rotation_euler = V(target_dir).to_track_quat('-Z', 'Y').to_euler(); return o
def sky(top, low, power=1, clouds=.6, stars=True):
    w = D.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = N['Background']; bg.inputs[1].default_value = power; tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0]); r = N.new('ShaderNodeValToRGB'); L.new(sp.outputs[2], r.inputs[0]); r.color_ramp.elements[0].color = (*low, 1); r.color_ramp.elements[1].color = (*top, 1); r.color_ramp.elements[1].position = .5
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.2; n.inputs['Detail'].default_value = 8; n.inputs['Roughness'].default_value = .6; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, 2.6); L.new(tc.outputs['Generated'], mp.inputs[0]); L.new(mp.outputs[0], n.inputs['Vector']); cr = N.new('ShaderNodeValToRGB'); L.new(n.outputs[0], cr.inputs[0]); cr.color_ramp.elements[0].position = .46; cr.color_ramp.elements[1].position = .68
    mx = N.new('ShaderNodeMixRGB'); mm = N.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = clouds; L.new(cr.outputs[0], mm.inputs[0]); L.new(mm.outputs[0], mx.inputs[0]); L.new(r.outputs[0], mx.inputs[1]); mx.inputs[2].default_value = (*[c*2.6+.01 for c in low], 1); L.new(mx.outputs[0], bg.inputs[0])
def cam(loc, target, lens=35, fstop=None, focus=None):
    c = D.cameras.new('c'); c.lens = lens; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; o = link(D.objects.new('c', c)); o.location = loc; aim(o, target); bpy.context.scene.camera = o
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = focus or (V(target)-V(loc)).length
    return o
# ---- the monster
def monster(meshdir, m, parts=('body', 'arm', 'leg')):
    r = {}
    for p in parts: z = np.load(f'{meshdir}/{p}.npz'); r[p] = lambda parent=None, z=z, p=p: raw(p, z['v'], z['f'][:, ::-1], m, parent)
    return r
def skin(): return mat('skin', (.42, .42, .35), rough=.38, bump=.8, bscale=60, var=.8, vscale=9, col2=(.085, .105, .09), spec=.6)
