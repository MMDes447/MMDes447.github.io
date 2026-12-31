### How can a learned controller respect comfort limits?

A learning controller finds good actions by trying them, so it may also let a room get too cold. I work on safety filters, which check each action first and change it if a limit would be crossed. In simulation, we tested one for [lighting and blinds](/#pcbf-lighting-blinds) and one for [heating and cooling](/#energies-safe-rl). In spring, summer, and autumn, the second kept to the comfort limits more often than the same controller without it. It gives no guarantee, and a rule-based controller still did better in summer. How well such filters work in an occupied building is an open question.

### What can a policy learn from historical data without experimenting on occupants?

Many buildings already record temperatures, light levels, and weather, so a controller could learn from that record instead of from trial and error. But if the heating never let an office fall below 20 °C, the data can't say what would happen at 18 °C. Our [review of 22 surveys](/#survey-synthesis) found that offline or model-based learning gets attention as a future direction in only six of them. I have no published result on this question yet.

### How can control strategies transfer between buildings?

A controller tuned for one office can fail in the next, because the windows face another way or the walls hold heat for longer. In our [review of surveys](/#survey-synthesis), generalization or transfer was the challenge emphasized most often. We also built [an experimental platform](/#experimental-platform) for setting up and repeating building control experiments. I have not shown a controller that transfers between buildings yet.
