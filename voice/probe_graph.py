"""probe_graph.py: list the official kokoro-v1.0.onnx graph's outputs + the nodes that could carry the predicted phoneme durations."""
import sys, onnx
m = onnx.load(sys.argv[1])
g = m.graph
print("inputs", [(i.name) for i in g.input], "outputs", [o.name for o in g.output], "nodes", len(g.node))
want = {"Round", "Clip", "Ceil", "ReduceSum", "Sigmoid", "CumSum", "Range", "Floor", "Max"}
for n in g.node:
    if n.op_type in want or "dur" in n.name.lower() or any("dur" in o.lower() for o in n.output):
        print(f"{n.op_type:10} {n.name[:70]:70} in={[i[:50] for i in n.input][:3]} out={[o[:60] for o in n.output]}")
