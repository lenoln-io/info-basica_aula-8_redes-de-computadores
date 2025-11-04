let currentSlideIndex = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function updateSlideDisplay() {
	slides.forEach((slide, index) => {
		slide.classList.toggle("active", index === currentSlideIndex);
		if (index === currentSlideIndex) {
			slide.classList.add("fade-in");
		} else {
			slide.classList.remove("fade-in");
		}
	});

	document.getElementById("currentSlide").textContent = currentSlideIndex + 1;
	document.getElementById("totalSlides").textContent = totalSlides;

	// Atualizar barra de progresso
	const progress = ((currentSlideIndex + 1) / totalSlides) * 100;
	document.getElementById("progressBar").style.width = `${progress}%`;

	// Atualizar botões de navegação
	document.getElementById("prevBtn").disabled = currentSlideIndex === 0;
	document.getElementById("nextBtn").disabled =
		currentSlideIndex === totalSlides - 1;
}

function changeSlide(direction) {
	const newIndex = currentSlideIndex + direction;

	if (newIndex >= 0 && newIndex < totalSlides) {
		currentSlideIndex = newIndex;
		updateSlideDisplay();
	}
}

// Navegação por teclado
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowLeft") {
		changeSlide(-1);
	} else if (e.key === "ArrowRight") {
		changeSlide(1);
	}
});

// Navegação por toque (mobile)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
	touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
	touchEndX = e.changedTouches[0].screenX;
	handleSwipe();
});

function handleSwipe() {
	const swipeThreshold = 50;
	const diff = touchStartX - touchEndX;

	if (Math.abs(diff) > swipeThreshold) {
		if (diff > 0) {
			changeSlide(1); // Swipe left - next slide
		} else {
			changeSlide(-1); // Swipe right - previous slide
		}
	}
}

// Inicializar apresentação
updateSlideDisplay();

// Adicionar efeitos de hover nos cards interativos
document.addEventListener("DOMContentLoaded", () => {
	const interactiveCards = document.querySelectorAll(".interactive-card");
	interactiveCards.forEach((card) => {
		card.addEventListener("mouseenter", () => {
			card.style.transform = "translateY(-4px)";
		});
		card.addEventListener("mouseleave", () => {
			card.style.transform = "translateY(0)";
		});
	});
});
