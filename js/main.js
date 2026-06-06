/**
 * Tecnova - Script Principal (Interacciones Mejoradas)
 * Maneja la inserción de componentes, animaciones de scroll y comportamiento dinámico.
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // 1. INYECTAR LA BARRA DE NAVEGACIÓN GLOBAL
  const globalNav = document.getElementById('global-nav');
  if (globalNav) {
    globalNav.innerHTML = `
      <div class="nav-container">
        <a href="index.html#inicio" class="logo">
          <span class="logo-icon" aria-hidden="true">⚡</span>
          <span class="logo-text">Tecnova</span>
        </a>

        <ul class="nav-menu">
          <li><a href="index.html#inicio">Inicio</a></li>
          <li><a href="index.html#productos">Productos</a></li>
          <li><a href="index.html#testimonios">Testimonios</a></li>
          <li><a href="index.html#faq">FAQ</a></li>
          <li><a href="contacto.html">Contacto</a></li>
        </ul>

        <a href="index.html#productos" class="cta-button">Ver catálogo</a>
      </div>
    `;
  }

  // 2. INYECTAR EL PIE DE PÁGINA GLOBAL
  const globalFooter = document.getElementById('global-footer');
  if (globalFooter) {
    globalFooter.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html#inicio" class="footer-logo">
              <span class="logo-icon" aria-hidden="true">⚡</span>
              <span class="logo-text">Tecnova</span>
            </a>
            <p>Tecnología empresarial confiable para impulsar tu trabajo.</p>
          </div>
          <div class="footer-links">
            <h3>Enlaces rápidos</h3>
            <ul>
              <li><a href="index.html#inicio">Inicio</a></li>
              <li><a href="index.html#productos">Productos</a></li>
              <li><a href="index.html#testimonios">Testimonios</a></li>
              <li><a href="index.html#faq">FAQ</a></li>
              <li><a href="contacto.html">Contacto</a></li>
            </ul>
          </div>
          <div class="footer-contact">
            <h3>Contacto</h3>
            <p>¿Necesitas ayuda?</p>
            <a href="mailto:info@tecnova.com">info@tecnova.com</a>
            <p>+593 98 677 323 37</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Tecnova. Todos los derechos reservados.</p>
        </div>
      </div>
    `;
  }

  // 3. OPTIMIZACIÓN Y ANIMACIÓN DEL ACORDEÓN DE FAQS
  const faqButtons = document.querySelectorAll('.faq-button');
  
  faqButtons.forEach(button => {
    button.addEventListener('click', function() {
      const faqItem = this.parentElement;
      const faqContent = faqItem.querySelector('.faq-content');
      const isActive = faqItem.classList.contains('active');

      // Cerrar todos los demás elementos con animación fluida
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          const content = item.querySelector('.faq-content');
          if (content) content.style.maxHeight = null;
        }
      });

      // Alternar el estado del elemento clickeado
      if (!isActive) {
        faqItem.classList.add('active');
        // Calcula dinámicamente la altura exacta del texto interior
        faqContent.style.maxHeight = faqContent.scrollHeight + "px";
      } else {
        faqItem.classList.remove('active');
        faqContent.style.maxHeight = null;
      }
    });
  });

  // 4. INTERACCIÓN DE REVELADO AUTOMÁTICO AL HACER SCROLL (Scroll Reveal)
  const elementosReveal = document.querySelectorAll('.producto-card, .testimonio, .section-title');
  
  const registrarReveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Si el elemento entra en la pantalla, se le añade la clase activa
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
      }
    });
  }, {
    threshold: 0.1 // Se activa cuando el 10% del elemento es visible
  });

  elementosReveal.forEach(elemento => {
    // Añadimos la clase base de preparación de animación
    elemento.classList.add('reveal-hidden');
    registrarReveal.observe(elemento);
  });

});