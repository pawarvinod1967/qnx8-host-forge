# QNX8 Host Forge — Windows/Web Buildfile Generator & Real-Time C Analyzer
Host-based developer tool targeting **QNX SDP 8.0** (`aarch64le` & `x86_64`).
- **CLI Analyzer (`qnx_forge.py`):** Audits C code for QNX Neutrino microkernel APIs (`ChannelCreate`, `MsgSend`, `MsgReceive`, `pthread_setschedparam`) and generates `mkifs` `.build` files.
- **Interactive Host Studio (`index.html`):** Live browser buildfile generator, `qcc` Makefile emitter, and priority diagnostic checker.
- **Codelab (`CODELAB.md`):** Step-by-step guide from host analysis to `mkifs` target boot.
