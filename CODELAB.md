# Codelab: Building & Validating a Deterministic QNX 8.0 Image from Windows
1. Run `python qnx_forge.py sample_qnx_driver.c` on Windows/Linux/macOS to audit `ChannelCreate` and `SCHED_FIFO` priorities and emit `qnx8_system.build`.
2. Compile on QNX SDP 8.0 with `qcc -Vgcc_ntoaarch64-le -O2 sample_qnx_driver.c -o qnx_realtime_node`.
3. Package the bootable IFS image using `mkifs qnx8_system.build qnx8_aarch64le.ifs` and boot on QEMU or Raspberry Pi 5.
