import{j as e}from"./vendor-react-BiHfrq0e.js";import{S as c,M as n,a as l,c as a,C as r,e as d,d as h,L as o}from"./index-z-HsUCDi.js";import{P as m}from"./PageHero-Cev8t73B.js";import{p,M as u,s as x,E as g}from"./vendor-ui-CphmYzgj.js";const b=`pip install ${d}

# The MCP server: JSON-RPC 2.0, one message per line, on standard input and output
python -c "import qector_mega as qm; qm.run_mcp_server()"`,v=`{
  "mcpServers": {
    "qector-mega": {
      "command": "python",
      "args": ["-c", "import qector_mega as qm; qm.run_mcp_server()"]
    }
  }
}`,j=`import json
import subprocess
import sys

server = subprocess.Popen(
    [sys.executable, "-c", "import qector_mega; qector_mega.run_mcp_server()"],
    stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)

def call(request_id, method, params):
    # One JSON-RPC 2.0 message per line; wait for each answer before the next.
    server.stdin.write(json.dumps(
        {"jsonrpc": "2.0", "id": request_id, "method": method, "params": params}) + "
")
    server.stdin.flush()
    return json.loads(server.stdout.readline())

hello = call(1, "initialize", {"protocolVersion": "2024-11-05", "capabilities": {},
                               "clientInfo": {"name": "example", "version": "1"}})
print("server:", hello["result"]["serverInfo"])

tools = call(2, "tools/list", {})["result"]["tools"]
print("tools:", len(tools))

answer = call(3, "tools/call", {"name": "recommend_decoder", "arguments": {
    "code_family": "surface", "distance": 7, "priority": "accuracy"}})
print("recommend_decoder:", json.loads(answer["result"]["content"][0]["text"])["decoder_type"])

decode = call(4, "tools/call", {"name": "decode_syndrome", "arguments": {
    "check_to_qubits": [[0, 1], [1, 2], [2, 3], [3, 4]], "n_qubits": 5,
    "syndrome": [0, 1, 1, 0], "decoder_type": "unionfind"}})
print("decode_syndrome:", decode["error"]["message"] if "error" in decode else "ok")
server.terminate()`,f=`server: {'name': 'qector_mega', 'version': '5.0.0'}
tools: 13
recommend_decoder: sparseblossom
decode_syndrome: backend unavailable: license: capability 'servers' is not included in the community licence`,y=`import qector_mega as qm

# Linux wheels, with the 'servers' capability. Binds to loopback.
handle = qm.start_grpc_server("127.0.0.1", 50051)
# ... serve Decode, BatchDecode, StreamDecode and Health ...
handle.stop()

# Or block the current thread:
# qm.run_grpc_server("127.0.0.1", 50051)`,_=[["decode_syndrome, batch_decode","Decode with a named family: unionfind, fastunionfind, blossom, sparseblossom, bposd, bplsd, relaybp, beliefmatching, cascade, lookuptable, streaming or auto.","servers"],["decode_hyperedge","Decode a code in which a qubit sits in more than two checks.","servers"],["decode_syndrome_blossom, batch_decode_blossom, decode_syndrome_cascade","Shortcuts for one fixed family.","servers"],["benchmark_decoder, run_ler_benchmark","Throughput of one family on your checks; a logical-error-rate run across distances.","servers"],["recommend_decoder","Suggest a family for a code and a priority.","none"],["get_decoder_info, get_backend_health, get_server_env, clear_decoder_cache","Version and families, the probe report, the effective environment, cache control.","none"]],w=["Both servers are for local, controlled use. They have no authentication, no TLS and no rate limiting of their own.","The gRPC server refuses a non-loopback address unless QECTOR_GRPC_INSECURE_BIND=1 is set. Do not set it on a machine reachable from an untrusted network.","Requests are validated (syndrome lengths, decoder names, sizes) and answered with an error object, never a crash.","Send one MCP request, read its response, then send the next: a full queue answers “Server is busy”."];function k(){return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:`MCP and gRPC servers · QECTOR Mega v${n}`,description:"The MCP server with 13 tools and the gRPC service built into QECTOR Mega v5.0.0: how to start them, which tools answer without a licence, and what to know before exposing one."}),e.jsx(m,{narrow:!0,eyebrow:"MCP and gRPC servers",title:"Two servers inside the package, for local use.",lead:e.jsxs(e.Fragment,{children:["QECTOR Mega v",n," includes a Model Context Protocol server with 13 tools in every wheel, and a gRPC decode service in the Linux wheels. Without a licence the servers start and answer the information tools; decoding through them needs the ",e.jsx("code",{className:"font-mono text-cyan-200",children:"servers"})," capability."]}),actions:e.jsxs(e.Fragment,{children:[e.jsxs("a",{href:"#mcp-start",className:"btn-cyan text-sm",children:["Start the MCP server",e.jsx(p,{size:15,"aria-hidden":"true"})]}),e.jsxs("a",{href:l.licensingMailto,className:"btn-outline text-sm",children:[e.jsx(u,{size:15,"aria-hidden":"true"}),"Ask for the servers capability"]})]}),facts:[{label:"MCP",value:"13 tools, standard input and output"},{label:"gRPC",value:"Decode, BatchDecode, StreamDecode, Health"},{label:"Decoding needs",value:"The servers capability"},{label:"Security",value:"No authentication or TLS of their own"}]}),e.jsx("section",{id:"mcp-start",className:"section-feature section-padding scroll-mt-24","aria-labelledby":"mcp-start-h",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsx(a,{id:"mcp-start-h",index:"01",eyebrow:"MCP server",heading:"Start it with one line of Python.",description:"There is no separate program to install. An MCP client starts the Python process and talks to it over standard input and output."}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",children:[e.jsx(r,{code:b,language:"bash",filename:"start_mcp.sh"}),e.jsx(r,{code:v,language:"json",filename:"mcp_client_config.json"})]})]})}),e.jsx("section",{className:"section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70","aria-labelledby":"mcp-tools",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsx(a,{id:"mcp-tools",index:"02",eyebrow:"Tools",heading:"Thirteen tools, five of them without a licence.",description:"The information tools always answer. The decode and benchmark tools are refused with a typed error until a token grants the servers capability."}),e.jsx("div",{className:"data-table data-table--stack data-table--wide",tabIndex:0,role:"region","aria-label":"MCP tools",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Tool"}),e.jsx("th",{scope:"col",children:"Purpose"}),e.jsx("th",{scope:"col",children:"Capability"})]})}),e.jsx("tbody",{children:_.map(([s,i,t])=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:e.jsx("code",{children:s})}),e.jsx("td",{"data-label":"Purpose",children:i}),e.jsx("td",{"data-label":"Capability",children:e.jsx("span",{className:t==="none"?"badge-v5":"badge-legacy",children:t==="none"?"No key":t})})]},s))})]})})]})}),e.jsx("section",{className:"section-feature section-padding","aria-labelledby":"mcp-client",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsx(a,{id:"mcp-client",index:"03",eyebrow:"Try it",heading:"A complete client in 30 lines.",description:"It starts the server, lists the tools, asks for a recommendation and attempts a decode. The output below is what it printed with no licence key."}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",children:[e.jsx(r,{code:j,language:"python",filename:"mcp_client.py"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx(r,{code:f,language:"text",filename:"output"}),e.jsxs("div",{className:"note",children:[e.jsx(x,{size:18,"aria-hidden":"true"}),e.jsxs("p",{children:[e.jsx("strong",{children:"The last line is the licence gate at work."})," The decode tool is refused, with the name of the missing capability, instead of returning a result. The server does not exit when its input closes: terminate the process from the client."]})]})]})]})]})}),e.jsx("section",{className:"section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70","aria-labelledby":"mcp-grpc",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsx(a,{id:"mcp-grpc",index:"04",eyebrow:"gRPC server",heading:"A decode service for other languages.",description:"The Linux wheels serve the QectorDecoder service: Decode, BatchDecode, StreamDecode and Health. Health answers without a licence; the three decode calls need the servers capability."}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",children:[e.jsx(r,{code:y,language:"python",filename:"start_grpc.py"}),e.jsxs("div",{className:"limits",children:[e.jsx("h3",{children:"The security boundary of both servers"}),e.jsx("ul",{children:w.map(s=>e.jsx("li",{children:s},s))})]})]}),e.jsxs("div",{className:"mt-6 flex flex-wrap gap-3",children:[e.jsxs("a",{href:h[2].url,target:"_blank",rel:"noopener noreferrer",className:"btn-outline text-sm",children:["Server chapter of the manual",e.jsx(g,{size:14,"aria-hidden":"true"})]}),e.jsx(o,{to:"/security",className:"btn-outline text-sm",children:"Security and provenance"})]})]})}),e.jsx("section",{className:"section-padding py-14",children:e.jsx("div",{className:"max-w-6xl mx-auto",children:e.jsxs("div",{className:"limits",children:[e.jsxs("h3",{children:["Looking for the older tools? ",e.jsx("span",{className:"badge-legacy ml-2",children:"Legacy v3"})]}),e.jsx("ul",{children:e.jsxs("li",{children:["The ",e.jsx(o,{to:"/claude-plugin",className:"link-accent",children:"Claude plugin"})," and the"," ",e.jsx(o,{to:"/workbench",className:"link-accent",children:"Workbench"})," desktop application have their own MCP servers. Both run on the archived ",e.jsx("code",{children:"qector-decoder-v3"})," package, not on QECTOR Mega."]})})]})})})]})}export{k as default};
