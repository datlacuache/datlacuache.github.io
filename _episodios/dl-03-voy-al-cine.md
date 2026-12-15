---
# generado: dtc web: no lo edites a mano
slug: dl-03-voy-al-cine
title: ¿Voy al cine? Una neurona decide
serie: deep-learning
number: 6
tipo: serie
formato: 'la serie principal, en orden: cada episodio construye sobre el anterior'
kicker: deep learning · 03
highlight: cine?
gancho: 'Tres preguntas, tres pesos y un número: ¿vas al cine o no?'
concepto: 'Con pesos y sesgo concretos, una neurona decide si vas al cine; cambiar un peso cambia la decisión: aprender es ajustar pesos.'
date: 2026-12-11 17:00:00 -0600
youtube_id: x286pzqAKOE
links:
  youtube: https://youtube.com/shorts/x286pzqAKOE
image: /assets/img/ep/dl-03-voy-al-cine.jpg
fuentes:
- cite: Goodfellow et al. (2016)
  ref: 'Goodfellow, I., Bengio, Y. y Courville, A. (2016). Deep Learning, cap. 6: Deep Feedforward Networks. MIT Press.'
  url: https://www.deeplearningbook.org/contents/mlp.html
anterior: historia-1943-neurona-mcculloch-pitts
siguiente: dl-04-perceptron-xor
---

Tres preguntas, tres pesos y un número: ¿vas al cine o no?

¿Es fin de semana? Pesa 0.5. ¿Llueve? Pesa −0.4: te quita ganas. ¿Buenas reseñas? Pesa 0.8. Y el sesgo, menos uno, es tu flojera de salir.

Fin de semana, sin lluvia y buenas reseñas. 0.5 por uno, cero por la lluvia, 0.8 por uno, menos uno. Total: 0.3. Si da cero o más, ¡vas!

Ahora llueve. Ese renglón resta 0.4 y el total baja a −0.1. No vas, por poquito.

Pero si las reseñas te importan tantito más, 0.9 en vez de 0.8, el total llega a cero y ya vas. Cambiar un peso cambia la decisión.

En el próximo episodio, la neurona aprende esos pesos sola. Sígueme para entender la IA, un concepto a la vez.
