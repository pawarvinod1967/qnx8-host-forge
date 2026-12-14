#include <stdio.h>
#include <pthread.h>
#include <sched.h>
#include <sys/neutrino.h>
int main(void) {
    int chid = ChannelCreate(0);
    struct sched_param sp = { .sched_priority = 42 };
    pthread_setschedparam(pthread_self(), SCHED_FIFO, &sp);
    printf("QNX 8.0 channel=%d prio=%d\n", chid, sp.sched_priority);
    return 0;
}
