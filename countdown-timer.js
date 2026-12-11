class CountdownTimer {
	constructor() {
		this.timeInput = document.getElementById('timeInput');
		this.display = document.getElementById('display');
		this.startBtn = document.getElementById('startBtn');
		this.pauseBtn = document.getElementById('pauseBtn');
		this.resetBtn = document.getElementById('resetBtn');
		this.status = document.getElementById('status');

		this.totalSeconds = 0;
		this.remainingSeconds = 0;
		this.isRunning = false;
		this.intervalId = null;

		this.initEventListeners();
	}

	initEventListeners() {
		this.startBtn.addEventListener('click', () => this.start());
		this.pauseBtn.addEventListener('click', () => this.pause());
		this.resetBtn.addEventListener('click', () => this.reset());
		this.timeInput.addEventListener('change', () => this.updateDisplay());
	}

	start() {
		if (this.isRunning) return;

		if (this.remainingSeconds === 0) {
			const inputValue = parseInt(this.timeInput.value);
			if (isNaN(inputValue) || inputValue <= 0) {
				this.status.textContent = '請輸入有效的秒數';
				return;
			}
			this.totalSeconds = inputValue;
			this.remainingSeconds = inputValue;
		}

		this.isRunning = true;
		this.timeInput.disabled = true;
		this.startBtn.disabled = true;
		this.pauseBtn.disabled = false;
		this.status.textContent = '計時中...';

		this.intervalId = setInterval(() => {
			this.remainingSeconds--;
			this.updateDisplay();

			if (this.remainingSeconds === 0) {
				this.finish();
			}
		}, 1000);
	}

	pause() {
		this.isRunning = false;
		clearInterval(this.intervalId);
		this.startBtn.disabled = false;
		this.pauseBtn.disabled = true;
		this.status.textContent = '已暫停';
	}

	reset() {
		this.isRunning = false;
		clearInterval(this.intervalId);
		this.remainingSeconds = 0;
		this.totalSeconds = 0;
		this.timeInput.disabled = false;
		this.startBtn.disabled = false;
		this.pauseBtn.disabled = true;
		this.status.textContent = '';
		this.updateDisplay();
	}

	finish() {
		this.isRunning = false;
		clearInterval(this.intervalId);
		this.timeInput.disabled = false;
		this.startBtn.disabled = false;
		this.pauseBtn.disabled = true;
		this.status.innerHTML = '<span class="finished">🎉 倒數完成！</span>';
		this.playNotification();
	}

	updateDisplay() {
		const seconds = this.remainingSeconds || parseInt(this.timeInput.value) || 0;
		const minutes = Math.floor(seconds / 60);
		const secs = seconds % 60;
		this.display.textContent = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
	}

	playNotification() {
		const audioContext = new (window.AudioContext || window.webkitAudioContext)();
		const oscillator = audioContext.createOscillator();
		const gainNode = audioContext.createGain();

		oscillator.connect(gainNode);
		gainNode.connect(audioContext.destination);

		oscillator.frequency.value = 800;
		oscillator.type = 'sine';

		gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
		gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

		oscillator.start(audioContext.currentTime);
		oscillator.stop(audioContext.currentTime + 0.5);
	}
}

document.addEventListener('DOMContentLoaded', () => {
	new CountdownTimer();
});
