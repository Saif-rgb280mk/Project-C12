"""Props shared by the later series: a see-through glow with soft edges, hands with real fingers, eyelids, one-line house parts."""
from stage import *
def ghost(name, col, e, lo, pw):
    m = D.materials.new(name); m.use_nodes = True; T = m.node_tree; N, L = T.nodes, T.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); mx = N.new('ShaderNodeMixShader'); tr = N.new('ShaderNodeBsdfTransparent'); em = N.new('ShaderNodeEmission'); em.inputs[0].default_value = (*col, 1); em.inputs[1].default_value = e; lw = N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; i = N.new('ShaderNodeMath'); i.operation = 'SUBTRACT'; i.inputs[0].default_value = 1; L.new(lw.outputs['Facing'], i.inputs[1]); p = N.new('ShaderNodeMath'); p.operation = 'POWER'; L.new(i.outputs[0], p.inputs[0]); p.inputs[1].default_value = pw; a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; L.new(p.outputs[0], a.inputs[0]); a.inputs[1].default_value = lo; L.new(a.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(em.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0]); return m
def hand(curl=.25, spread=.10, par=None, side=1, k=1, m=None, nail=None):      # wrist at 0, fingers down -Z, palm to -Y, curling towards -Y
    m = m or mat('pale', (.56, .53, .50), .55, sss=.05); nail = nail or m; h = empty((0, 0, 0), par); h.scale = (k,)*3; box((.105, .046, .125), (0, 0, -.060), m, h, .020, taper=1)
    for i in range(4):
        x = (-.041+.027*i); a = 0; p = V((x, 0, -.115)); P = [tuple(p)]; L = (.075, .062, .050) if i in (1, 2) else (.066, .054, .044)
        for l in L: a += curl*(1.0+.2*i); p = p+V((spread*(i-1.5)*l, -math.sin(a)*l, -math.cos(a)*l)); P.append(tuple(p))
        tube(P, .0135, m, h, .0095, 8); [ball(.0155, q, m, h, n=10, k=8) for q in P[:3]]; ball(.011, P[-1], nail, h, (1, 1, 1.2), 8, 6)
    a = curl; tube([(side*.045, 0, -.030), (side*.090, -.02, -.075), (side*.098, -.02-.05*min(1, a), -.130)], .0155, m, h, .0110, 8); return h
def lids_(C):
    bm = mat('blackm', (0, 0, 0), 1, spec=0, fog=False); L = [box((.8, .30, .002), (0, 0, 0), bm, C) for _ in range(2)]
    return lambda k: [setattr(o, 'location', (0, q*(.150+.095*(1-k)), -.105) if k > .001 else (0, 0, 50)) for q, o in zip((-1, 1), L)]
def limp(p, t, sp=1): a = math.sin(t*6*sp); p['R'].rotation_euler = (.40*a, -.08, 0); p['L'].rotation_euler = (-.30*a, .08, 0); p['root'].location.z += .045*max(0, a)-.02; p['root'].rotation_euler.y = .075*max(0, a)-.02
