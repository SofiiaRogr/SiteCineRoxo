// script.js

document.addEventListener('DOMContentLoaded', () => {
  const movies = [
    {
      id: 'slide-1',
      title: 'Psicose, 1960',
      desc: 'Uma fugitiva se hospeda no motel do reservado Norman Bates, descobrindo os segredos mortais de sua mãe e do lugar.',
      image: 'imgs/Psicose 1960 - Poster.jpg',
      showtimes: ['Hoje, 14:10 (2D)', 'Hoje, 17:00 (2D)', 'Hoje, 19:30 (XD)', 'Hoje, 22:00 (2D)']
    },
    {
      id: 'slide-2',
      title: 'O Mágico de Oz, 1939',
      desc: 'A jovem Dorothy é levada por um ciclone para uma terra mágica onde busca um mago para ajudá-la a voltar para casa.',
      image: 'Imgs/O Mágico de Oz 1939 - Poster.jpg',
      showtimes: ['Hoje, 15:00 (2D)', 'Hoje, 18:00 (2D)']
    },
    {
      id: 'slide-3',
      title: 'Frankenstein, 1931',
      desc: 'Um cientista cria vida a partir de partes de corpos, mas o monstro resultante é rejeitado e aterroriza a população.',
      image: 'imgs/Frankenstein 1931 - Poster.jpg',
      showtimes: ['Hoje, 21:00 (XD)']
    },
    {
      id: 'slide-4',
      title: 'O Bebê de Rosemary, 1968',
      desc: 'Uma mulher grávida em um novo apartamento suspeita que seus vizinhos, e o marido, têm planos satânicos para seu bebê.',
      image: 'imgs/O Bebê de Rosemary 1968 - Poster.jpg',
      showtimes: ['Hoje, 20:00 (2D)', 'Amanhã, 22:30 (2D)']
    },
    {
      id: 'slide-5',
      title: 'O Exorcista, 1973',
      desc: 'Dois padres enfrentam uma possessão demoníaca violenta para salvar uma menina de 12 anos em Georgetown.',
      image: 'imgs/O Exorcista 1973 - Poster.jpg',
      showtimes: ['Hoje, 16:00 (2D)', 'Hoje, 19:00 (2D)']
    }
  ];

  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const prevBtn = document.querySelector('.carousel-control.prev');
  const nextBtn = document.querySelector('.carousel-control.next');
  const programmingGrid = document.getElementById('programming-grid');

  /* --------- CARROSSEL --------- */
  let currentIndex = slides.findIndex(s => s.classList.contains('active'));
  if (currentIndex === -1) currentIndex = 0;

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    currentIndex = index;
  }

  window.mudarSlide = function(delta) {
    goToSlide(currentIndex + delta);
  };

  prevBtn && prevBtn.addEventListener('click', () => mudarSlide(-1));
  nextBtn && nextBtn.addEventListener('click', () => mudarSlide(1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mudarSlide(-1);
    if (e.key === 'ArrowRight') mudarSlide(1);
  });

  let autoPlayInterval = 6000;
  let autoPlayTimer = null;

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => mudarSlide(1), autoPlayInterval);
  }
  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  const carouselEl = document.querySelector('.hero-carousel');
  if (carouselEl) {
    carouselEl.addEventListener('mouseenter', stopAutoPlay);
    carouselEl.addEventListener('mouseleave', startAutoPlay);
  }

  startAutoPlay();

  function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.movieId = movie.id;

    const img = document.createElement('img');
    img.src = movie.image;
    img.alt = movie.title;

    const content = document.createElement('div');
    content.className = 'movie-card-content';

    const title = document.createElement('h3');
    title.textContent = movie.title;

    const desc = document.createElement('p');
    desc.textContent = movie.desc;

    content.appendChild(title);
    content.appendChild(desc);
    card.appendChild(img);
    card.appendChild(content);

    card.addEventListener('click', () => onMovieClick(movie));

    return card;
  }

  function populateProgrammingGrid() {
    if (!programmingGrid) return;
    programmingGrid.innerHTML = '';
    movies.forEach((m) => {
      const card = createMovieCard(m);
      programmingGrid.appendChild(card);
    });
  }

  populateProgrammingGrid();

  function onMovieClick(movie) {
    const indexOfSlide = slides.findIndex(s => s.id === movie.id);
    if (indexOfSlide !== -1) {
      goToSlide(indexOfSlide);
      document.getElementById('carousel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      showSimpleModal(movie);
    }
  }

  /* --------- MINI-MODAL --------- */
  function showSimpleModal(movie) {
    const existing = document.getElementById('movie-modal-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'movie-modal-overlay';
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.background = 'rgba(0,0,0,0.6)';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = '9999';

    const box = document.createElement('div');
    box.style.width = '90%';
    box.style.maxWidth = '520px';
    box.style.background = '#111';
    box.style.border = '1px solid rgba(255,255,255,0.05)';
    box.style.borderRadius = '8px';
    box.style.padding = '18px';
    box.style.color = '#f0f0f0';
    box.style.boxShadow = '0 8px 30px rgba(0,0,0,0.7)';

    const h = document.createElement('h3');
    h.textContent = movie.title;
    h.style.marginBottom = '8px';
    h.style.color = '#a050f5';

    const p = document.createElement('p');
    p.textContent = movie.desc;
    p.style.marginBottom = '12px';
    p.style.color = '#cfcfcf';

    const timesList = document.createElement('div');
    timesList.style.display = 'flex';
    timesList.style.flexDirection = 'column';
    timesList.style.gap = '8px';

    if (movie.showtimes && movie.showtimes.length) {
      movie.showtimes.forEach(t => {
        const a = document.createElement('a');
        a.href = 'javascript:void(0)';
        a.textContent = t;
        a.style.padding = '10px';
        a.style.borderRadius = '6px';
        a.style.background = '#a050f5';
        a.style.color = '#fff';
        a.style.textDecoration = 'none';
        a.style.fontWeight = '700';

        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          alert(`Você escolheu: ${movie.title} — ${t}`);
        });

        timesList.appendChild(a);
      });
    } else {
      const none = document.createElement('p');
      none.textContent = 'Sem horários disponíveis.';
      none.style.color = '#999';
      timesList.appendChild(none);
    }

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Fechar';
    closeBtn.style.marginTop = '14px';
    closeBtn.style.padding = '8px 12px';
    closeBtn.style.border = 'none';
    closeBtn.style.borderRadius = '6px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.addEventListener('click', () => overlay.remove());

    box.appendChild(h);
    box.appendChild(p);
    box.appendChild(timesList);
    box.appendChild(closeBtn);
    overlay.appendChild(box);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);
  }
});

/* CHATBOT */
const chatWindow = document.getElementById('chat-window');
const chatMessages = document.getElementById('chat-messages');
const chatOptionsContainer = document.getElementById('chat-options-container');

const conversationFlow = [
    {
        id: 1,
        question: "Quais os filmes disponíveis hoje?",
        answer: `<strong>Filmes em Cartaz:</strong><br><br>
                 Psicose, 1960<br>
                 O Mágico de Oz, 1939<br>
                 Frankenstein, 1931<br>
                 O Bebê de Rosemary, 1968<br>
                 O Exorcista, 1973<br><br>
                 <em>O cinema abre as 14hs e fecha as 23:30</em>`
    },
    {
        id: 2,
        question: "Como eu compro acompanhamentos para comer durante o filme?",
        answer: "A compra de alimentos e bebidas são feitas no local."
    },
    {
        id: 3,
        question: "Eu posso comprar os assentos pelo site?",
        answer: "A compra dos ingressos é feita no local."
    }
];

function toggleChat() {
    const isHidden = chatWindow.classList.contains('hidden');
    
    if (isHidden) {
        chatWindow.classList.remove('hidden');
  
        if (chatMessages.innerHTML.trim() === "") {
            startConversation();
        }
    } else {
        chatWindow.classList.add('hidden');
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'bot' ? 'bot-message' : 'user-message');
    messageDiv.innerHTML = text;
    
    chatMessages.appendChild(messageDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function startConversation() {
    addMessage("Como posso te ajudar hoje?", 'bot');
    showOptions();
}

function showOptions() {
    chatOptionsContainer.innerHTML = '';

    conversationFlow.forEach(item => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = item.question;
        
        btn.onclick = () => handleUserChoice(item);
        
        chatOptionsContainer.appendChild(btn);
    });
}

function handleUserChoice(item) {

    chatOptionsContainer.innerHTML = '';

    addMessage(item.question, 'user');

    setTimeout(() => {
        addMessage(item.answer, 'bot');

        setTimeout(() => {
            createResetButton();
        }, 1000);
        
    }, 600);
}

function createResetButton() {
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    btn.style.marginTop = "10px";
    btn.innerText = "Fazer outra pergunta";
    btn.onclick = () => {
        chatOptionsContainer.innerHTML = '';
        addMessage("Posso ajudar em algo mais?", 'bot');
        showOptions();
    };
    chatOptionsContainer.appendChild(btn);
}