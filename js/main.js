;(function () {
	'use strict'

	// ===== ДАННЫЕ МЕРОПРИЯТИЙ (СКСОС) =====
	const streamsData = [
		{
			id: 1,
			title: 'Семинар: Селекция озимой пшеницы',
			streamer: 'Гукалов В.В.',
			viewers: 45,
			genre: 'Селекция',
			avatar: 'Г',
			img: 'https://picsum.photos/seed/wheat1/400/225',
			videoId: 'dQw4w9WgXcQ',
		},
		{
			id: 2,
			title: 'Презентация новых сортов ячменя',
			streamer: 'Фоменко Н.П.',
			viewers: 32,
			genre: 'Семеноводство',
			avatar: 'Ф',
			img: 'https://picsum.photos/seed/barley/400/225',
			videoId: 'kz23xxukY5s',
		},
		{
			id: 3,
			title: 'Методы обработки почвы в условиях Кубани',
			streamer: 'Баршадская С.И.',
			viewers: 28,
			genre: 'Земледелие',
			avatar: 'Б',
			img: 'https://picsum.photos/seed/soil/400/225',
			videoId: 'J---aiyznGQ',
		},
		{
			id: 4,
			title: 'Агротехнологии для повышения урожайности',
			streamer: 'Полухина П.К.',
			viewers: 37,
			genre: 'Агротехника',
			avatar: 'П',
			img: 'https://picsum.photos/seed/harvest/400/225',
			videoId: 'z9Uz9icMw6o',
		},
		{
			id: 5,
			title: 'Защита растений от болезней',
			streamer: 'Евус В.А.',
			viewers: 19,
			genre: 'Защита растений',
			avatar: 'Е',
			img: 'https://picsum.photos/seed/plant/400/225',
			videoId: '5qap5aO4i9A',
		},
		{
			id: 6,
			title: 'Круглый стол: Развитие селекции на Кубани',
			streamer: 'Гукалов В.В.',
			viewers: 56,
			genre: 'Селекция',
			avatar: 'Г',
			img: 'https://picsum.photos/seed/roundtable/400/225',
			videoId: 'mK5VHj3rJwU',
		},
		{
			id: 7,
			title: 'Опыты по озимой тритикале',
			streamer: 'Фоменко Н.П.',
			viewers: 14,
			genre: 'Семеноводство',
			avatar: 'Ф',
			img: 'https://picsum.photos/seed/triticale/400/225',
			videoId: 'lJIrF4YjHfQ',
		},
		{
			id: 8,
			title: 'Современные методы диагностики почв',
			streamer: 'Баршадская С.И.',
			viewers: 22,
			genre: 'Земледелие',
			avatar: 'Б',
			img: 'https://picsum.photos/seed/soil2/400/225',
			videoId: 'q6GX3GZ2W0k',
		},
	]

	// ===== ДАННЫЕ ДЛЯ 3D ГАЛЕРЕИ =====
	const galleryImages = [
		{
			src: 'https://picsum.photos/seed/field1/300/200',
			label: 'Опытное поле',
		},
		{
			src: 'https://picsum.photos/seed/field2/300/200',
			label: 'Лаборатория',
		},
		{ src: 'https://picsum.photos/seed/field3/300/200', label: 'Урожай' },
		{
			src: 'https://picsum.photos/seed/field4/300/200',
			label: 'Селекция',
		},
		{
			src: 'https://picsum.photos/seed/field5/300/200',
			label: 'Почвенные пробы',
		},
		{
			src: 'https://picsum.photos/seed/field6/300/200',
			label: 'Теплицы',
		},
	]

	// ===== LOCALSTORAGE =====
	let favorites = JSON.parse(localStorage.getItem('livecast_favorites') || '[]')
	let subscriptions = JSON.parse(localStorage.getItem('livecast_subs') || '[]')
	let history = JSON.parse(localStorage.getItem('livecast_history') || '[]')
	let username = localStorage.getItem('livecast_username') || 'Гость'

	// ===== DOM =====
	const grid = document.getElementById('streamsGrid')
	const favGrid = document.getElementById('favoritesGrid')
	const historyGrid = document.getElementById('historyGrid')
	const search = document.getElementById('searchInput')
	const modal = document.getElementById('playerModal')
	const closeModal = document.getElementById('closeModal')
	const iframe = document.getElementById('playerIframe')
	const modalTitle = document.getElementById('modalTitle')
	const chatMessages = document.getElementById('chatMessages')
	const chatInput = document.getElementById('chatInput')
	const chatSendBtn = document.getElementById('chatSendBtn')
	const donateBtn = document.getElementById('donateBtn')
	const toastContainer = document.getElementById('toastContainer')
	const themeToggle = document.getElementById('themeToggle')
	const burgerBtn = document.getElementById('burgerBtn')
	const mobileNav = document.getElementById('mobileNav')
	const subBtn = document.getElementById('subBtn')
	const sName = document.getElementById('sName')
	const sAvatar = document.getElementById('sAvatar')
	const sMeta = document.getElementById('sMeta')
	const liveCount = document.getElementById('liveCount')

	let currentStream = null

	// ===== ОТРИСОВКА СТРИМОВ =====
	function renderStreams(filter = '') {
		const filtered = streamsData.filter(
			s =>
				s.title.toLowerCase().includes(filter.toLowerCase()) ||
				s.streamer.toLowerCase().includes(filter.toLowerCase()),
		)
		if (filtered.length === 0) {
			grid.innerHTML =
				'<div style="text-align:center;padding:40px;color:var(--text-secondary);">Мероприятий не найдено</div>'
			return
		}
		grid.innerHTML = filtered
			.map(
				s => `
                    <div class="stream-card" data-id="${s.id}">
                        <div class="preview">
                            <img src="${s.img}" alt="${s.title}" loading="lazy">
                            <span class="live-badge">ЭФИР</span>
                            <span class="viewers"><i class="fas fa-user"></i> ${s.viewers}</span>
                        </div>
                        <div class="info">
                            <div class="avatar">${s.avatar}</div>
                            <div class="meta">
                                <h4>${s.title}</h4>
                                <span>${s.streamer} • ${s.genre}</span>
                            </div>
                        </div>
                    </div>
                `,
			)
			.join('')
		liveCount.textContent = `${filtered.length} в эфире`
		document.querySelectorAll('.stream-card').forEach(card => {
			card.addEventListener('click', function () {
				const id = parseInt(this.dataset.id)
				const stream = streamsData.find(s => s.id === id)
				if (stream) openPlayer(stream)
			})
		})
	}
	renderStreams()

	search.addEventListener('input', function () {
		renderStreams(this.value)
	})

	// ===== ИЗБРАННОЕ =====
	function renderFavorites() {
		const favs = streamsData.filter(s => favorites.includes(s.id))
		if (favs.length === 0) {
			favGrid.innerHTML =
				'<div style="text-align:center;padding:40px;color:var(--text-secondary);">Нет избранных мероприятий</div>'
			return
		}
		favGrid.innerHTML = favs
			.map(
				s => `
                    <div class="stream-card" data-id="${s.id}">
                        <div class="preview"><img src="${s.img}" alt="${s.title}" loading="lazy"><span class="live-badge">ЭФИР</span><span class="viewers"><i class="fas fa-user"></i> ${s.viewers}</span></div>
                        <div class="info"><div class="avatar">${s.avatar}</div><div class="meta"><h4>${s.title}</h4><span>${s.streamer}</span></div></div>
                    </div>
                `,
			)
			.join('')
		favGrid.querySelectorAll('.stream-card').forEach(card => {
			card.addEventListener('click', function () {
				const id = parseInt(this.dataset.id)
				const stream = streamsData.find(s => s.id === id)
				if (stream) openPlayer(stream)
			})
		})
	}
	renderFavorites()

	// ===== ИСТОРИЯ =====
	function renderHistory() {
		const hist = streamsData.filter(s => history.includes(s.id))
		if (hist.length === 0) {
			historyGrid.innerHTML =
				'<div style="text-align:center;padding:40px;color:var(--text-secondary);">Нет просмотренных мероприятий</div>'
			return
		}
		historyGrid.innerHTML = hist
			.map(
				s => `
                    <div class="stream-card" data-id="${s.id}">
                        <div class="preview"><img src="${s.img}" alt="${s.title}" loading="lazy"><span class="live-badge">ЭФИР</span><span class="viewers"><i class="fas fa-user"></i> ${s.viewers}</span></div>
                        <div class="info"><div class="avatar">${s.avatar}</div><div class="meta"><h4>${s.title}</h4><span>${s.streamer}</span></div></div>
                    </div>
                `,
			)
			.join('')
		historyGrid.querySelectorAll('.stream-card').forEach(card => {
			card.addEventListener('click', function () {
				const id = parseInt(this.dataset.id)
				const stream = streamsData.find(s => s.id === id)
				if (stream) openPlayer(stream)
			})
		})
	}
	renderHistory()

	// ===== 3D ГАЛЕРЕЯ =====
	function initCarousel(
		containerId,
		prevBtnId,
		nextBtnId,
		images = galleryImages,
	) {
		const container = document.getElementById(containerId)
		if (!container) return
		const total = images.length
		const angleStep = 360 / total
		let currentAngle = 0

		container.innerHTML = images
			.map(
				(img, i) => `
                    <div class="carousel-item" style="transform: rotateY(${i * angleStep}deg) translateZ(220px);">
                        <img src="${img.src}" alt="${img.label}" loading="lazy">
                        <span>${img.label}</span>
                    </div>
                `,
			)
			.join('')

		function rotate(angle) {
			container.style.transform = `rotateY(${angle}deg)`
		}

		document.getElementById(prevBtnId).addEventListener('click', function () {
			currentAngle -= angleStep
			rotate(currentAngle)
		})
		document.getElementById(nextBtnId).addEventListener('click', function () {
			currentAngle += angleStep
			rotate(currentAngle)
		})
		// начальный поворот
		rotate(0)
	}

	// Инициализация двух галерей (на главной и на отдельной вкладке)
	initCarousel('carousel3d', 'prevGal', 'nextGal')
	initCarousel('carousel3d_dup', 'prevGalDup', 'nextGalDup')

	// ===== ПЛЕЕР =====
	function openPlayer(stream) {
		currentStream = stream
		modalTitle.textContent = stream.title
		iframe.src = `https://www.youtube.com/embed/${stream.videoId}?autoplay=1`
		sName.textContent = stream.streamer
		sAvatar.textContent = stream.avatar
		const subs = subscriptions.filter(id => id === stream.id).length
		sMeta.textContent = `Подписчиков: ${subs} • Поддержек: ${Math.floor(Math.random() * 20)}`
		if (subscriptions.includes(stream.id)) {
			subBtn.textContent = 'Отписаться'
			subBtn.classList.add('subscribed')
		} else {
			subBtn.textContent = 'Подписаться'
			subBtn.classList.remove('subscribed')
		}
		if (!history.includes(stream.id)) {
			history.push(stream.id)
			if (history.length > 5) history.shift()
			localStorage.setItem('livecast_history', JSON.stringify(history))
			renderHistory()
		}
		modal.classList.add('active')
		document.body.style.overflow = 'hidden'
		chatMessages.innerHTML = `<div class="chat-message"><span class="user">Bot:</span> Добро пожаловать на мероприятие "${stream.title}"!</div>`
	}

	function closePlayer() {
		modal.classList.remove('active')
		iframe.src = ''
		document.body.style.overflow = ''
		currentStream = null
	}
	closeModal.addEventListener('click', closePlayer)
	modal.addEventListener('click', function (e) {
		if (e.target === this) closePlayer()
	})

	// ===== ПОДПИСКА =====
	subBtn.addEventListener('click', function () {
		if (!currentStream) return
		const id = currentStream.id
		const idx = subscriptions.indexOf(id)
		if (idx > -1) {
			subscriptions.splice(idx, 1)
			showToast('Отписка успешна', 'info')
		} else {
			subscriptions.push(id)
			showToast('Вы подписались на обновления!', 'success')
		}
		localStorage.setItem('livecast_subs', JSON.stringify(subscriptions))
		if (subscriptions.includes(id)) {
			subBtn.textContent = 'Отписаться'
			subBtn.classList.add('subscribed')
		} else {
			subBtn.textContent = 'Подписаться'
			subBtn.classList.remove('subscribed')
		}
		const subs = subscriptions.filter(s => s === id).length
		sMeta.textContent = `Подписчиков: ${subs} • Поддержек: ${Math.floor(Math.random() * 20)}`
	})

	// ===== ПОДДЕРЖКА (ДОНАТ) =====
	donateBtn.addEventListener('click', function () {
		if (!currentStream) return
		const amount = Math.floor(Math.random() * 500) + 10
		showToast(
			`🌾 ${username} поддержал проект «${currentStream.title}» на ${amount} руб.`,
			'donate',
		)
		const msg = document.createElement('div')
		msg.className = 'chat-message'
		msg.innerHTML = `<span class="user">⭐ Поддержка:</span> ${username} внёс вклад ${amount} руб.`
		chatMessages.appendChild(msg)
		chatMessages.scrollTop = chatMessages.scrollHeight
	})

	// ===== ЧАТ =====
	function addChatMessage(text, user = null) {
		const displayName = user || username || 'Аноним'
		const time = new Date().toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
		})
		const msg = document.createElement('div')
		msg.className = 'chat-message'
		msg.innerHTML = `<span class="user">${displayName}</span> <span>${text}</span> <span class="time">${time}</span>`
		chatMessages.appendChild(msg)
		chatMessages.scrollTop = chatMessages.scrollHeight
	}

	chatSendBtn.addEventListener('click', function () {
		const text = chatInput.value.trim()
		if (text) {
			addChatMessage(text)
			chatInput.value = ''
			setTimeout(() => {
				addChatMessage('Спасибо за вопрос!', 'Bot')
			}, 500)
		}
	})
	chatInput.addEventListener('keydown', function (e) {
		if (e.key === 'Enter') chatSendBtn.click()
	})

	// ===== ЭМОДЗИ =====
	document.getElementById('emojiBtn').addEventListener('click', function () {
		const emojis = [
			'😊',
			'🌾',
			'🌱',
			'🌿',
			'☀️',
			'💧',
			'🔬',
			'📊',
			'📈',
			'👍',
			'👏',
			'🌽',
			'🍞',
			'🥖',
			'🧪',
			'🔭',
		]
		chatInput.value += emojis[Math.floor(Math.random() * emojis.length)]
		chatInput.focus()
	})

	// ===== ТОСТЫ =====
	function showToast(message, type = 'info') {
		const toast = document.createElement('div')
		toast.className = `toast ${type}`
		const icon =
			type === 'success'
				? 'fa-check-circle'
				: type === 'donate'
					? 'fa-gem'
					: 'fa-info-circle'
		toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`
		toastContainer.appendChild(toast)
		setTimeout(() => {
			toast.style.opacity = '0'
			setTimeout(() => toast.remove(), 300)
		}, 3000)
	}

	// ===== ТЁМНАЯ ТЕМА =====
	let isLight = localStorage.getItem('livecast_theme') === 'light'
	if (isLight) {
		document.documentElement.style.setProperty('--bg', '#f4f8f4')
		document.documentElement.style.setProperty('--bg-card', '#ffffff')
		document.documentElement.style.setProperty('--text', '#1a2a1a')
		document.documentElement.style.setProperty('--text-secondary', '#4a6a4a')
		document.documentElement.style.setProperty('--border', '#c8dcc8')
		themeToggle.innerHTML = '☀️'
	}
	themeToggle.addEventListener('click', function () {
		isLight = !isLight
		const root = document.documentElement.style
		if (isLight) {
			root.setProperty('--bg', '#f4f8f4')
			root.setProperty('--bg-card', '#ffffff')
			root.setProperty('--text', '#1a2a1a')
			root.setProperty('--text-secondary', '#4a6a4a')
			root.setProperty('--border', '#c8dcc8')
			this.innerHTML = '☀️'
		} else {
			root.setProperty('--bg', '#0a0e0a')
			root.setProperty('--bg-card', '#141a14')
			root.setProperty('--text', '#e8efe8')
			root.setProperty('--text-secondary', '#8fa88f')
			root.setProperty('--border', '#2a3a2a')
			this.innerHTML = '🌙'
		}
		localStorage.setItem('livecast_theme', isLight ? 'light' : 'dark')
	})

	// ===== БУРГЕР =====
	burgerBtn.addEventListener('click', function () {
		this.classList.toggle('active')
		mobileNav.classList.toggle('active')
	})
	document.querySelectorAll('.mobile-nav a').forEach(link => {
		link.addEventListener('click', function (e) {
			e.preventDefault()
			burgerBtn.classList.remove('active')
			mobileNav.classList.remove('active')
			const tab = this.dataset.tab
			document
				.querySelectorAll('.tab-content')
				.forEach(el => el.classList.remove('active'))
			document.getElementById('tab-' + tab).classList.add('active')
		})
	})

	// ===== ВКЛАДКИ (десктоп) =====
	document.querySelectorAll('[data-tab]').forEach(link => {
		link.addEventListener('click', function (e) {
			e.preventDefault()
			const tab = this.dataset.tab
			document
				.querySelectorAll('.tab-content')
				.forEach(el => el.classList.remove('active'))
			document.getElementById('tab-' + tab).classList.add('active')
		})
	})

	// ===== СТАРТ =====
	showToast('Добро пожаловать на агронаучные трансляции СКСОС! 🌾', 'info')
})()
