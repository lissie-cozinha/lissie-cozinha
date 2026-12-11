      var grid = document.getElementById('grid');
      function render(filter){
        grid.innerHTML = '';
        PRODUCTS.forEach(function(p){
          if(filter !== 'todos' && p.cat !== filter) return;
          var b = document.createElement('button');
          b.className = 'card'; b.setAttribute('data-open', p.id);
          b.setAttribute('aria-label', 'Ver detalhes de ' + p.name);
          var first = p.sizes[0];
          var priceTxt = p.cardPrice ? p.cardPrice
            : (p.sizes.length > 1
              ? first[0].split(' —')[0] + ' ' + first[1] + ' <span>· ' + p.sizes[1][0].split(' —')[0] + ' ' + p.sizes[1][1] + '</span>'
              : first[1]);
          b.innerHTML = '<img src="' + p.img + '" alt="' + p.alt + '" loading="lazy" />' +
            '<div class="card-body"><span class="cat">' + p.catLabel + '</span>' +
            '<h3>' + p.name + '</h3><p>' + p.desc + '</p>' +
            '<div class="p-price">' + priceTxt + '</div></div>';
          grid.appendChild(b);
        });
      }
      render('todos');

      document.querySelectorAll('.chip').forEach(function(chip){
        chip.addEventListener('click', function(){
          document.querySelectorAll('.chip').forEach(function(c){ c.setAttribute('aria-pressed','false'); });
          chip.setAttribute('aria-pressed','true');
          render(chip.getAttribute('data-filter'));
        });
      });

      /* Modal */
      var modal = document.getElementById('modal');
      function openModal(id){
        var p = null;
        PRODUCTS.forEach(function(x){ if(x.id === id) p = x; });
        if(!p) return;
        document.getElementById('m-img').src = p.img;
        document.getElementById('m-img').alt = p.alt;
        document.getElementById('m-cat').textContent = p.catLabel;
        document.getElementById('m-title').textContent = p.name;
        document.getElementById('m-desc').innerHTML = p.desc;
        var note = document.getElementById('m-note');
        if(p.cat === 'travessas'){
          note.hidden = false;
          note.innerHTML = '<strong>Tamanho P x M:</strong> P tem 1.000 ml (1 litro) e M tem 2.000 ml (2 litros) — a M é o dobro da P, ideal pra ceia com a família toda.';
        } else {
          note.hidden = true; note.innerHTML = '';
        }
        var sz = document.getElementById('m-sizes'); sz.innerHTML = '';
        p.sizes.forEach(function(s){
          var d = document.createElement('div'); d.className = 'size';
          d.innerHTML = '<span>' + s[0] + '</span><span>' + s[1] + '</span>';
          sz.appendChild(d);
        });
        /* WhatsApp do produto: mensagem já pronta com o nome do doce */
        var waBtn = document.getElementById('m-wa');
        if(waBtn){
          waBtn.href = 'https://wa.me/5564992025064?text=' + encodeURIComponent('Olá! Vim pelo site da Lissiê e quero encomendar: ' + p.name + '.');
        }
        modal.hidden = false; modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
      function closeModal(){
        modal.classList.remove('open'); modal.hidden = true;
        document.body.style.overflow = '';
      }
      document.addEventListener('click', function(e){
        var t = e.target.closest('[data-open]');
        if(t){ openModal(t.getAttribute('data-open')); return; }
        if(e.target.closest('[data-close]')) closeModal();
      });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeModal(); });

      /* Tabs */
      var tabV = document.getElementById('tab-vitrine');
      var tabH = document.getElementById('tab-historia');
      var viewV = document.getElementById('view-vitrine');
      var viewH = document.getElementById('view-historia');
      function showTab(historia){
        tabV.setAttribute('aria-selected', historia ? 'false' : 'true');
        tabH.setAttribute('aria-selected', historia ? 'true' : 'false');
        viewV.hidden = historia; viewH.hidden = !historia;
        window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      }
      tabV.addEventListener('click', function(){ showTab(false); });
      tabH.addEventListener('click', function(){ showTab(true); });
