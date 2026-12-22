"""Renders the hero laptop + phone (4K, transparent) with Blender's Python module.
   pip install bpy ; python3 tools/render_devices.py <laptop.png> <phone.png|-> <#neon> <out.png> [scale%] [samples]"""
import bpy, bmesh, sys, math
from mathutils import Vector
scr, ph, neon, out = sys.argv[1:5]; pct = int(sys.argv[5]) if len(sys.argv) > 5 else 100; spp = int(sys.argv[6]) if len(sys.argv) > 6 else 96
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; C = S.collection
lin = lambda h: tuple((lambda c: c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2], 16)/255) for i in (1, 3, 5)) + (1,)

def mat(name, col, metal=0, rough=.4, coat=0, bump=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(col); b.inputs["Metallic"].default_value = metal; b.inputs["Roughness"].default_value = rough; b.inputs["Coat Weight"].default_value = coat
    if bump:
        n = m.node_tree.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 90; k = m.node_tree.nodes.new("ShaderNodeBump"); k.inputs["Strength"].default_value = bump
        m.node_tree.links.new(n.outputs[0], k.inputs["Height"]); m.node_tree.links.new(k.outputs[0], b.inputs["Normal"])
    return m
def screen_mat(path):
    m = bpy.data.materials.new("screen"); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]
    i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(path); i.interpolation = "Cubic"
    b.inputs["Base Color"].default_value = (0, 0, 0, 1); b.inputs["Roughness"].default_value = .06; b.inputs["Specular IOR Level"].default_value = .25
    t.links.new(i.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = .97; return m
def outline(w, h, r, n=14):
    pts = []
    for cx, cy, a in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
        pts += [(cx+r*math.cos(math.radians(a+90*i/n)), cy+r*math.sin(math.radians(a+90*i/n))) for i in range(n+1)]
    return pts
def plate(name, w, h, r, d, m, loc=(0, 0, 0), bev=0, parent=None, seg=4):
    """rounded slab in local XY, thickness d along +Z, with UVs over its rectangle"""
    bm = bmesh.new(); vs = [bm.verts.new((x, y, 0)) for x, y in outline(w, h, r)]; f = bm.faces.new(vs)
    if d:
        e = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, d), verts=[v for v in e["geom"] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uv = bm.loops.layers.uv.new()
    for fc in bm.faces:
        for l in fc.loops: l[uv].uv = (l.vert.co.x/w+.5, l.vert.co.y/h+.5)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    o = bpy.data.objects.new(name, me); C.objects.link(o); o.location = loc; o.parent = parent
    if bev:
        b = o.modifiers.new("b", "BEVEL"); b.width = bev; b.segments = seg; b.limit_method = "ANGLE"; b.angle_limit = math.radians(50); b.harden_normals = True
    for p in me.polygons: p.use_smooth = len(p.vertices) == 4
    return o
def empty(loc, rot, parent=None):
    o = bpy.data.objects.new("e", None); C.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.parent = parent; return o

alu = mat("alu", "#b9bdc4", 1, .34, bump=.015); alu_d = mat("alu_dark", "#5b6068", 1, .4); black = mat("black", "#050608", 0, .12); key = mat("key", "#0d0e11", 0, .5); well = mat("well", "#090a0c", 0, .6)
glass = mat("glass", "#020203", 0, .05); titan = mat("titan", "#8f959e", 1, .26); lens = mat("lens", "#0a1422", 0, .05, 1)

# ---- laptop (cm) ----
W, D, H = 35.6, 24.6, 23.0
base = plate("base", W, D, 1.5, 1.0, alu, (0, -D/2, .15), .22)
plate("well", 28.6, 11.4, .5, .03, well, (0, -7.6, 1.135))
def k(x, y, w, h): plate("key", w, h, .2, .11, key, (x, y, 1.15), .04, seg=2)
rows = [14, 14, 14, 13, 12]; y = -3.05
for i in range(14): k(-14 + 2*i + 1, -2.35, 1.72, .72)
for r, n in enumerate(rows):
    total = 28; unit = 1.72; extra = total - n*2; y = -4.15 - r*1.9
    for i in range(n):
        ew = extra/2 if i in (0, n-1) else 0; x0 = -14 + i*2 + (extra/2 if i > 0 else 0); k(x0 + (2+ew)/2, y, unit+ew, 1.62)
xs = [(-14, 2), (-12, 2), (-10, 2), (-8, 2.5), (-5.5, 11), (5.5, 2.5), (8, 2), (10, 2), (12, 2)]
for x, w in xs: k(x + w/2, -4.15 - 5*1.9 + .0, w - .28, 1.62) if False else None
for sx in (-1, 1):   # speaker grilles
    for i in range(3):
        for j in range(34): plate("sp", .12, .12, .055, .01, black, (sx*(15.3 + i*.45), -2.4 - j*.32, 1.147))
plate("pad", 15.4, 8.4, .7, .012, mat("pad", "#aeb2ba", 1, .28), (0, -19.0, 1.146), .005)
plate("padgap", 15.52, 8.52, .75, .004, black, (0, -19.0, 1.147))
plate("lip", 5.2, .3, .14, .19, alu_d, (0, -D + .1, .98))
hinge = empty((0, -.25, 1.2), (90 - 17, 0, 0))     # local XY = the lid's plane, local +Z faces the camera
plate("lid", W, H, 1.35, .5, alu, (0, H/2, -.5), .18, hinge)
plate("bezel", W - .3, H - .3, 1.25, .03, glass, (0, H/2, .0), .01, hinge)
plate("screen", 34.5, 21.56, .55, 0, screen_mat(scr), (0, H/2 + .28, .034), 0, hinge)
plate("cam", .3, .3, .148, 0, lens, (0, H - .42, .036), 0, hinge)
bpy.ops.mesh.primitive_cylinder_add(radius=.42, depth=27, location=(0, -.05, 1.0), rotation=(0, math.pi/2, 0)); bpy.context.object.data.materials.append(alu_d)

# ---- phone ----
if ph != "-":
    PW, PH, PD = 7.35, 15.75, .84
    P = empty((22.4, -21.5, .02), (90 - 7, 0, -13))
    plate("pbody", PW, PH, 1.28, PD, titan, (0, PH/2, -PD), .16, P, 6)
    plate("pglass", PW - .16, PH - .16, 1.2, .04, glass, (0, PH/2, 0), .035, P)
    plate("pscreen", PW - .46, PH - .46, 1.06, 0, screen_mat(ph), (0, PH/2, .043), 0, P)
    plate("island", 1.95, .56, .279, 0, black, (0, PH - .72, .046), 0, P); plate("pcam", .26, .26, .129, 0, lens, (.66, PH - .72, .049), 0, P)
    for sx, yy, hh in ((1, 10.6, 1.7), (-1, 12.6, .55), (-1, 11.2, 1.0), (-1, 9.9, 1.0)):
        plate("btn", .1, hh, .05, .3, titan, (sx*(PW/2 + .015), yy, -PD/2 - .15), .03, P)

# ---- light, floor, camera ----
def area(loc, target, size, power, col, sy=None):
    l = bpy.data.lights.new("a", "AREA"); l.energy = power; l.color = col[:3]; l.size = size
    if sy: l.shape = "RECTANGLE"; l.size_y = sy
    o = bpy.data.objects.new("a", l); C.objects.link(o); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
n = lin(neon)
area((-10, -30, 62), (0, -8, 0), 46, 26000, (1, .98, .95), 30)
area((-62, -18, 20), (0, -8, 8), 14, 24000, n, 46)
area((64, -6, 24), (4, -8, 8), 14, 20000, lin("#4a7dff"), 46)
area((0, 45, 40), (0, 0, 12), 60, 16000, n, 12)
area((8, -100, 14), (6, 0, 8), 50, 9000, (1, 1, 1), 8)
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.05, .08, .13, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .8
bpy.ops.mesh.primitive_plane_add(size=400); bpy.context.object.is_shadow_catcher = True
cd = bpy.data.cameras.new("c"); cam = bpy.data.objects.new("c", cd); C.objects.link(cam); S.camera = cam
cam.location = (-7, -108, 27); tgt = Vector((3.5 if ph != "-" else 0, -10, 9.9)); cam.rotation_euler = (tgt - cam.location).to_track_quat("-Z", "Y").to_euler(); cd.lens = 64 if ph != "-" else 74; cd.clip_end = 1000
r = S.render; r.engine = "CYCLES"; S.cycles.samples = spp; S.cycles.use_denoising = True; S.cycles.denoiser = "OPENIMAGEDENOISE"; S.cycles.adaptive_threshold = .02
r.film_transparent = True; r.resolution_x, r.resolution_y, r.resolution_percentage = 3840, 2360, pct; S.view_settings.view_transform = "Standard"
r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"; r.filepath = out; bpy.ops.render.render(write_still=True)
