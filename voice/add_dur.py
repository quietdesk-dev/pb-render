"""add_dur.py: copy of the official kokoro-v1.0.onnx with ONE extra graph output, "duration" = the model's own predicted frames per
token (/encoder/Clip_output_0 = clamp(round(sum(sigmoid(duration_proj)) / speed), 1)). No node or weight changes, so the audio is the
same computation; kv3cloud.py keeps kokoro-onnx on its no-timings path (has_timings False) so the take is made exactly like kv3's.
  python add_dur.py <official.onnx> <out.onnx>"""
import sys, onnx
from onnx import helper, TensorProto
SRC = "/encoder/Clip_output_0"
m = onnx.load(sys.argv[1]); g = m.graph
assert [o.name for o in g.output] == ["audio"], [o.name for o in g.output]
assert any(SRC in n.output for n in g.node), f"{SRC} not in the graph"
g.node.append(helper.make_node("Identity", [SRC], ["duration"], name="a3_duration_out"))
g.output.append(helper.make_tensor_value_info("duration", TensorProto.FLOAT, None))
onnx.save(m, sys.argv[2])
print("added output duration <-", SRC)
