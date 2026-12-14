const APIS = ["ChannelCreate","MsgSend","MsgReceive","MsgReply","InterruptAttach","pthread_setschedparam","mmap_device_io"];
function runForge() {
  const arch = document.getElementById("arch").value;
  const app = document.getElementById("appName").value.trim() || "qnx_realtime_node";
  const src = document.getElementById("cCode").value;
  const found = APIS.filter(a => new RegExp("\\b" + a + "\\b").test(src));
  const prios = [...src.matchAll(/sched_priority\s*=\s*(\d+)/g)].map(m => Number(m[1]));
  const warns = [];
  if (prios.some(p => p > 63)) warns.push("Priority > 63 needs PROCMGR_AID_PRIORITY on QNX 8.0.");
  if (found.includes("ChannelCreate") && !found.includes("MsgReceive")) warns.push("ChannelCreate without MsgReceive.");
  document.getElementById("auditOut").innerHTML =
    `<strong>Detected QNX 8.0 APIs:</strong> ${found.join(", ") || "None"}<br>` +
    `<strong>SCHED_FIFO Priorities:</strong> ${prios.join(", ") || "Default (10)"}<br>` +
    `<strong>Diagnostics:</strong> ${warns.length ? warns.join(" | ") : "PASS — Deterministic microkernel IPC & priority check clean."}`;
  const boot = arch === "aarch64le" ? "startup-bcm2711" : "startup-x86-generic";
  document.getElementById("ifsOut").textContent =
    `# QNX 8.0 mkifs Buildfile (${arch})\n[virtual=${arch},bios +compress]\n.bootstrap = {\n    ${boot}\n    PATH=/proc/boot procnto-smp-instr\n}\n[+script] .script = {\n    procmgr_symlink ../../proc/boot/libc.so.6 /usr/lib/ldqnx-64.so.2\n    /proc/boot/${app} &\n}\nlibc.so\n/proc/boot/${app}=./${app}`;
  const gccTarget = arch === "aarch64le" ? "ntoaarch64-le" : "ntox86_64";
  document.getElementById("mkOut").textContent =
    `# QNX SDP 8.0 Cross-Compile Makefile\nCC = qcc -Vgcc_${gccTarget}\nCFLAGS = -O2 -Wall -D_QNX_SOURCE\n${app}: sample_qnx_driver.c\n\t$(CC) $(CFLAGS) -o $@ $^\n\tmkifs qnx8_system.build qnx8_${arch}.ifs`;
}
document.getElementById("runBtn").onclick = runForge;
document.getElementById("dlBtn").onclick = () => {
  const b = new Blob([document.getElementById("ifsOut").textContent], { type: "text/plain" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "qnx8_system.build"; a.click();
};
runForge();
