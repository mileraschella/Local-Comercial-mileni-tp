// JavaScript puro para la página de Promociones
// Calcula automáticamente descuentos y ahorros

document.addEventListener('DOMContentLoaded', function() {
  
  const botonesCalcular = document.querySelectorAll('.btn-calcular');
  const resultadosContent = document.getElementById('resultados-content');
  
  // Función para formatear números como moneda
  function formatearMoneda(numero) {
    return '$' + numero.toLocaleString('es-AR');
  }
  
  // Función para mostrar resultados
  function mostrarResultados(totalSinDescuento, descuento, totalFinal, ahorro) {
    resultadosContent.innerHTML = 
      '<div class="resultado-item">' +
      '<span class="resultado-label">Total sin descuento:</span>' +
      '<span class="resultado-valor">' + formatearMoneda(totalSinDescuento) + '</span>' +
      '</div>' +
      '<div class="resultado-item descuento">' +
      '<span class="resultado-label">Descuento aplicado:</span>' +
      '<span class="resultado-valor">' + formatearMoneda(descuento) + '</span>' +
      '</div>' +
      '<div class="resultado-item total">' +
      '<span class="resultado-label">Total final:</span>' +
      '<span class="resultado-valor">' + formatearMoneda(totalFinal) + '</span>' +
      '</div>' +
      '<div class="resultado-item ahorro">' +
      '<span class="resultado-label">💰 Ahorrás:</span>' +
      '<span class="resultado-valor">' + formatearMoneda(ahorro) + '</span>' +
      '</div>';
  }
  
  // Función para calcular Promoción 1: 2 productos, 50% OFF en el segundo
  function calcularPromocion1() {
    const producto1 = document.getElementById('producto1-1');
    const producto2 = document.getElementById('producto1-2');
    
    const precio1 = parseFloat(producto1.value) || 0;
    const precio2 = parseFloat(producto2.value) || 0;
    
    if (precio1 === 0 || precio2 === 0) {
      alert('Por favor, seleccioná ambos productos para calcular la promoción.');
      return;
    }
    
    const totalSinDescuento = precio1 + precio2;
    const descuento = precio2 * 0.5; // 50% de descuento en el segundo
    const totalFinal = precio1 + (precio2 * 0.5);
    const ahorro = descuento;
    
    mostrarResultados(totalSinDescuento, descuento, totalFinal, ahorro);
  }
  
  // Función para calcular Promoción 2: 3x2
  function calcularPromocion2() {
    const producto = document.getElementById('producto2');
    const cantidad = parseInt(document.getElementById('cantidad2').value) || 0;
    
    const precio = parseFloat(producto.value) || 0;
    
    if (precio === 0) {
      alert('Por favor, seleccioná un producto.');
      return;
    }
    
    if (cantidad < 3) {
      alert('Esta promoción aplica para 3 o más productos. Por favor, ingresá una cantidad mayor o igual a 3.');
      return;
    }
    
    const totalSinDescuento = precio * cantidad;
    const productosPagos = Math.floor(cantidad / 3) * 2 + (cantidad % 3);
    const totalFinal = precio * productosPagos;
    const descuento = totalSinDescuento - totalFinal;
    const ahorro = descuento;
    
    mostrarResultados(totalSinDescuento, descuento, totalFinal, ahorro);
  }
  
  // Función para calcular Promoción 3: 10% OFF por compras superiores a $30.000
  function calcularPromocion3() {
    const producto1 = document.getElementById('producto3-1');
    const producto2 = document.getElementById('producto3-2');
    const producto3 = document.getElementById('producto3-3');
    
    const precio1 = parseFloat(producto1.value) || 0;
    const precio2 = parseFloat(producto2.value) || 0;
    const precio3 = parseFloat(producto3.value) || 0;
    
    if (precio1 === 0 || precio2 === 0) {
      alert('Por favor, seleccioná al menos 2 productos para calcular la promoción.');
      return;
    }
    
    const totalSinDescuento = precio1 + precio2 + precio3;
    
    if (totalSinDescuento < 30000) {
      alert('Esta promoción aplica para compras superiores a $30.000. Tu total actual es ' + formatearMoneda(totalSinDescuento) + '. Agregá más productos para acceder al descuento.');
      return;
    }
    
    const descuento = totalSinDescuento * 0.1; // 10% de descuento
    const totalFinal = totalSinDescuento - descuento;
    const ahorro = descuento;
    
    mostrarResultados(totalSinDescuento, descuento, totalFinal, ahorro);
  }
  
  // Agregar event listeners a los botones
  botonesCalcular.forEach(function(boton) {
    boton.addEventListener('click', function() {
      const promocion = this.getAttribute('data-promo');
      
      switch(promocion) {
        case '1':
          calcularPromocion1();
          break;
        case '2':
          calcularPromocion2();
          break;
        case '3':
          calcularPromocion3();
          break;
      }
    });
  });
  
  console.log('✅ JavaScript de Promociones cargado correctamente');
});

