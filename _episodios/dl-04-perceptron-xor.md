---
# generado: dtc web: no lo edites a mano
slug: dl-04-perceptron-xor
title: El perceptrón y el problema XOR
serie: deep-learning
number: 7
tipo: serie
formato: 'la serie principal, en orden: cada episodio construye sobre el anterior'
kicker: deep learning · 04
highlight: recta?
gancho: ¿Puedes separar cuatro puntos con una sola recta?
concepto: 'El perceptrón aprende sus pesos con ejemplos y separa con una sola recta: aprende AND, pero XOR no es linealmente separable.'
date: 2026-12-14 13:00:00 -0600
youtube_id: 1w3zPigu9fE
links:
  youtube: https://youtube.com/shorts/1w3zPigu9fE
image: /assets/img/ep/dl-04-perceptron-xor.jpg
fuentes:
- cite: Rosenblatt (1958)
  ref: 'Rosenblatt, F. (1958). The perceptron: a probabilistic model for information storage and organization in the brain. Psychological Review, 65(6), 386–408.'
  url: https://doi.org/10.1037/h0042519
- cite: Goodfellow et al. (2016)
  ref: 'Goodfellow, I., Bengio, Y. y Courville, A. (2016). Deep Learning, cap. 1 (Introduction, 1.2.1) y cap. 6.1 (Example: Learning XOR). MIT Press.'
  url: https://www.deeplearningbook.org/contents/mlp.html
anterior: dl-03-voy-al-cine
siguiente: historia-1958-1969-auge-y-caida-perceptron
---

¿Puedes separar cuatro puntos con una sola recta?

¿Recuerdas la neurona del cine, del video anterior? Ya tiene nombre: perceptrón. Y aprende sola. Rosenblatt la propuso en 1958. Con dos entradas, sus pesos trazan una recta: de un lado dice uno; del otro, cero.

Enséñale la compuerta AND. Una compuerta lógica: dos entradas, una salida. AND: uno solo si ambas valen uno. Si se equivoca, mueve sus pesos un poquito y la recta se corre. Época tras época, hasta cero errores. La compuerta OR: uno si al menos una vale uno. También la aprende.

Ahora la compuerta XOR: uno si las entradas son distintas. Como café o té, pero no los dos. Los unos quedan en una diagonal; los ceros, en la otra. Gírala, muévela, inténtalo: siempre falla al menos un punto. XOR no es linealmente separable. Y eso tuvo consecuencias.

En el próximo episodio de la serie, cómo sí se resuelve. ¿Cuántas rectas necesitas para separar XOR? Te leo. Sígueme para entender la IA, un concepto a la vez.
