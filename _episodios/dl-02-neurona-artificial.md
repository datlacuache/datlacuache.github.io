---
# generado: dtc web: no lo edites a mano
slug: dl-02-neurona-artificial
title: ¿Qué hace una neurona artificial?
serie: deep-learning
number: 4
tipo: serie
formato: 'la serie principal, en orden: cada episodio construye sobre el anterior'
kicker: deep learning · 02
highlight: neurona?
gancho: ¿Qué hace, exactamente, una neurona artificial?
concepto: 'Una neurona es una suma ponderada más una decisión: z = Σ wᵢxᵢ + b, y luego f(z). Lo que aprende son los pesos y el sesgo.'
date: 2026-12-07 13:00:00 -0600
youtube_id: 9pTxWgtWbTs
links:
  youtube: https://youtube.com/shorts/9pTxWgtWbTs
image: /assets/img/ep/dl-02-neurona-artificial.jpg
fuentes:
- cite: McCulloch y Pitts (1943)
  ref: McCulloch, W. S. y Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. Bulletin of Mathematical Biophysics, 5(4), 115–133.
  url: https://doi.org/10.1007/BF02478259
- cite: Goodfellow et al. (2016)
  ref: 'Goodfellow, I., Bengio, Y. y Courville, A. (2016). Deep Learning, cap. 6: Deep Feedforward Networks. MIT Press.'
  url: https://www.deeplearningbook.org/contents/mlp.html
anterior: mate-producto-punto
siguiente: historia-1943-neurona-mcculloch-pitts
---

¿Qué hace, exactamente, una neurona artificial?

La idea nace en 1943, con McCulloch y Pitts: una neurona que se activa solo si le llegan suficientes señales.

Hoy funciona así. Recibe entradas, multiplica cada una por su peso y suma todo, como el producto punto. Le agrega un sesgo, y sale un solo número: z.

Luego, una función de activación decide la salida. Por ejemplo, un escalón: si z es cero o más, sale uno; si no, cero. Y lo que la red aprende son justo los pesos y el sesgo.

En el siguiente episodio de la serie, la usamos para decidir si vas al cine. Sígueme para entender la IA, un concepto a la vez.
