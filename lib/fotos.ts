import facturas from "@/public/fotos/facturas.jpg";
import mostrador from "@/public/fotos/mostrador.jpg";
import panes from "@/public/fotos/panes.jpg";
import salados from "@/public/fotos/salados.jpg";
import tortas from "@/public/fotos/tortas.jpg";

// Fotos de Unsplash, de muestra: reemplazar por las del negocio y actualizar los créditos.

export const FOTO_PORTADA = {
  src: mostrador,
  alt: "Mostrador de una panadería con facturas en bandejas y estantes con panes",
};

export const FOTOS_CATEGORIA = {
  Panes: { src: panes, alt: "Dos panes redondos de corteza crocante enfriándose sobre una rejilla" },
  Facturas: { src: facturas, alt: "Medialunas doradas sobre papel, vistas desde arriba" },
  Tortas: { src: tortas, alt: "Tarta con enrejado de masa sobre una mesa de madera" },
  Salados: { src: salados, alt: "Fuente llena de bollitos de queso dorados" },
};

export const CREDITOS = [
  { autor: "Elisha Terada", url: "https://unsplash.com/photos/a-bakery-filled-with-lots-of-baked-goods-IYjXGUpJH74" },
  { autor: "Stephanie Klepacki", url: "https://unsplash.com/photos/two-loaves-of-crusty-artisan-bread-on-a-cooling-rack-p9h7jrVuJDY" },
  { autor: "Conor Brown", url: "https://unsplash.com/photos/a-bunch-of-croissants-that-are-on-a-table-sqkXyyj4WdE" },
  { autor: "Priscilla Du Preez", url: "https://unsplash.com/photos/brown-pie-on-brown-wooden-table-HG1pJiQHXzs" },
  { autor: "Rodrigo Rodrigues", url: "https://unsplash.com/photos/a-bowl-of-golden-brown-cheese-bread-on-a-dark-surface-pjjGmMtHjWc" },
];
