document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sectionId = btn.getAttribute('data-section');
      document.querySelectorAll('.section').forEach(sec => {
        sec.style.display = (sec.id === sectionId) ? 'block' : 'none';
      });
    });
  });
  
  document.querySelectorAll('.info-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.pelicula');
      const detailDiv = parent.querySelector('.detalle-info');

      if (detailDiv.style.display === 'none' || detailDiv.style.display === '') {
        detailDiv.style.display = 'block';
      } else {
        detailDiv.style.display = 'none';
      }
    });
  });
  