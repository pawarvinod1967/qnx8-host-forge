import re, sys, json
from pathlib import Path

QNX_APIS = ("ChannelCreate", "MsgSend", "MsgReceive", "MsgReply", "InterruptAttach", "pthread_setschedparam", "mmap_device_io")

def analyze_c(src: str):
    hits = [api for api in QNX_APIS if re.search(rf"\b{api}\b", src)]
    prios = [int(m) for m in re.findall(r"sched_priority\s*=\s*(\d+)", src)]
    warnings = []
    if any(p > 63 for p in prios):
        warnings.append("Priority > 63 requires PROCMGR_AID_PRIORITY privilege on QNX 8.0.")
    if "ChannelCreate" in hits and "MsgReceive" not in hits:
        warnings.append("ChannelCreate detected without MsgReceive loop.")
    return {"qnx_apis": hits, "priorities": prios, "warnings": warnings}

def build_ifs(arch="aarch64le", app="qnx_realtime_node"):
    boot = "startup-bcm2711" if arch == "aarch64le" else "startup-x86-generic"
    return f"[virtual={arch},bios +compress]\n.bootstrap = {{\n    {boot}\n    PATH=/proc/boot procnto-smp-instr\n}}\n[+script] .script = {{\n    procmgr_symlink ../../proc/boot/libc.so.6 /usr/lib/ldqnx-64.so.2\n    /proc/boot/{app} &\n}}\nlibc.so\n/proc/boot/{app}=./{app}\n"

if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("sample_qnx_driver.c")
    rep = analyze_c(target.read_text(encoding="utf-8"))
    out_build = target.parent / "qnx8_system.build"
    out_build.write_text(build_ifs(), encoding="utf-8")
    print(json.dumps(rep, indent=2))
