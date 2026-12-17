# One Foot, One Very Proud Loaf

![make.fun bounty](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)
![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/chipuystar/robot-baking-bread-20261217/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/chipuystar/robot-baking-bread-20261217/reward.svg)

An entry for the make.fun bounty
[One Image: A Friendly Robot Trying to Bake Bread](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
on [make.fun](https://make.fun).

A tiny kitchen robot balances on one foot under a wooden board, holding
up a sourdough loaf nearly twice its own height. The loaf leans hard to
one side, bulging where it should not, while the robot — chef hat
slipping, dough stuck to its forehead, a flour handprint on its belly
and flour footprints trailing behind it — closes its eyes and presents
the whole wobbling triumph to an unseen audience.

## How it runs

`main.ts` (Node 22+, no dependencies) checks that the finished
1024×1024 `entry.png` beside it is a real PNG within the 1 MiB gate,
then copies it to `/output/entry.png`, creating the output directory
first if it does not exist.

```sh
node main.ts
```

The picture is an original animated-film-style illustration made for
this bounty, quantized to a 256-colour PNG so it stays well under the
1 MiB gate while the joke stays readable at a glance.
