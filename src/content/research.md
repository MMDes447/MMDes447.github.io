### How can a learned controller respect comfort limits?

I work on safety filters, which check each action before it happens and change it if a limit would be crossed. In simulation, we tested one for [lighting and blinds](/about/#pcbf-lighting-blinds) and one for [heating and cooling](/about/#energies-safe-rl). The second kept to the comfort limits more often than the same controller without it in every season but winter. It gives no guarantee, and a rule-based controller still did better in summer.

### What can a policy learn from historical data?

Many buildings already record what happens in them. Learning from that record avoids experimenting on people, but it says little about situations that never occurred. I have no published result on this yet.

### How can control strategies transfer between buildings?

A controller tuned for one office can fail in the next. In our [review of 22 surveys](/about/#survey-synthesis), generalization or transfer was the challenge emphasized most often. I want to know what carries over and what has to be learned again.
