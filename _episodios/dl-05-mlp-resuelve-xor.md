---
# generado: dtc web: no lo edites a mano
slug: dl-05-mlp-resuelve-xor
title: Un MLP resuelve XOR
serie: deep-learning
number: 9
tipo: serie
formato: 'la serie principal, en orden: cada episodio construye sobre el anterior'
kicker: deep learning · 05
highlight: dos
gancho: Si una recta no alcanza, usa dos.
concepto: 'Dos neuronas ocultas trazan dos rectas (OR y NAND) y la salida las combina (AND): eso es XOR.'
date: 2026-12-18 17:00:00 -0600
youtube_id: BHcqbHHWNeI
links:
  youtube: https://youtube.com/shorts/BHcqbHHWNeI
image: /assets/img/ep/dl-05-mlp-resuelve-xor.jpg
fuentes:
- cite: Goodfellow et al. (2016)
  ref: 'Goodfellow, I., Bengio, Y. y Courville, A. (2016). Deep Learning, cap. 6 (Deep Feedforward Networks), §6.1 Example: Learning XOR. MIT Press.'
  url: https://www.deeplearningbook.org/contents/mlp.html
- cite: Rumelhart et al. (1986)
  ref: Rumelhart, D. E., Hinton, G. E. y Williams, R. J. (1986). Learning representations by back-propagating errors. Nature, 323, 533–536.
  url: https://doi.org/10.1038/323533a0
anterior: historia-1958-1969-auge-y-caida-perceptron
---

Si una recta no alcanza, usa dos.

En el video del perceptrón te pregunté cuántas rectas separan XOR. Con una sola, siempre falla un punto.

Mete dos neuronas en medio. La primera, un OR: ajusta sus pesos y su recta deja fuera la esquina (0, 0). La segunda, un NAND: otros pesos, otra recta, y deja fuera la esquina (1, 1).

La neurona de salida es un AND: dice uno solo si las dos dicen uno. O sea, solo en la franja entre las dos rectas. Ahí están los dos unos: eso es XOR.

Mira lo que ve la salida: los dos unos caen en el mismo punto. Ahí, una sola recta basta.

Neuronas en capas: un perceptrón multicapa, o MLP. La capa de en medio se llama oculta. Con muchas capas ocultas, ya es deep learning. Aquí puse los pesos a mano, pero la red los puede aprender.

¿Cuántas rectas necesitas para encerrar un punto? Te leo. Sígueme para entender la IA, un concepto a la vez.
