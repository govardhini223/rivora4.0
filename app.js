// RIVORA - AI-Powered Smart Canal Intelligence Network
// Product Demo Interactive Engine

const SCENE_DATA = [
    {
        id: 0,
        title: "Problem Statement",
        timeRange: "0:00 - 0:15",
        virtualSeconds: 15,
        durationMs: 8000,
        narration: "Traditional irrigation canals suffer from extreme inefficiencies. While some sectors overflow, flooding adjacent villages, other parched fields receive no water due to leaks, cracked canal walls, and uneven water distribution under poor manual monitoring."
    },
    {
        id: 1,
        title: "Existing Traditional System",
        timeRange: "0:15 - 0:30",
        virtualSeconds: 15,
        durationMs: 7000,
        narration: "The current system relies entirely on manual operation. Irrigation officers must physically travel to check depth markers, hand-crank heavy iron gates, and log data in paper registers, leading to critical delays and suboptimal water scheduling."
    },
    {
        id: 2,
        title: "Introduction of RIVORA",
        timeRange: "0:30 - 0:45",
        virtualSeconds: 15,
        durationMs: 6500,
        narration: "Introducing RIVORA: the AI-Powered Smart Canal Intelligence Network. RIVORA freezes manual delays, dispersing digital intelligence across the network to transform legacy canals into a highly connected, smart utility."
    },
    {
        id: 3,
        title: "IoT Sensor Network",
        timeRange: "0:45 - 1:05",
        virtualSeconds: 20,
        durationMs: 9000,
        narration: "A robust layer of IoT sensors automatically measures water levels, volumetric flow rates, rain, soil moisture, wall leaks, and gate openings. This sensor suite continuously feeds real-time telemetry into the RIVORA Cloud."
    },
    {
        id: 4,
        title: "AI Intelligence Engine",
        timeRange: "1:05 - 1:25",
        virtualSeconds: 20,
        durationMs: 8500,
        narration: "At the control center, RIVORA's AI brain calculates reservoir capacities, local crops' soil demands, precipitation forecasts, and structural leak probabilities, using predictive neural nets to balance supply and demand."
    },
    {
        id: 5,
        title: "AI Decision Support",
        timeRange: "1:25 - 1:45",
        virtualSeconds: 20,
        durationMs: 10000,
        narration: "Main Innovation: RIVORA acts as a decision support aid, not an autonomous agent. The AI suggests optimized gate adjustments; the system waits for the human operator's manual approval before triggering motor gates."
    },
    {
        id: 6,
        title: "Predictive Analytics",
        timeRange: "1:45 - 2:00",
        virtualSeconds: 15,
        durationMs: 8000,
        narration: "As rainstorms approach, the AI forecasts high inflows hours ahead of time. It issues predictive flood warnings and alerts maintenance teams to micro-leak coordinates, preventing canal breach failures before they can start."
    },
    {
        id: 7,
        title: "Digital Twin Model",
        timeRange: "2:00 - 2:15",
        virtualSeconds: 15,
        durationMs: 8500,
        narration: "The entire network is visualized in real-time as a 3D Digital Twin. Operators can rotate the virtual model to monitor live flow velocities, gate status changes, and regional water availability instantly."
    },
    {
        id: 8,
        title: "Comparative Results",
        timeRange: "2:15 - 2:30",
        virtualSeconds: 15,
        durationMs: 8000,
        narration: "The results are clear. Before RIVORA: leakage, flooding, and crop failures. After RIVORA: balanced water distribution, water conservation, bumper crop yields, and empowered government teams."
    },
    {
        id: 9,
        title: "Future Horizon",
        timeRange: "2:30 - 3:00",
        virtualSeconds: 30,
        durationMs: 8000,
        narration: "With RIVORA, we achieve the ultimate goal: Right Water, Right Place, Right Time. Helping secure the agricultural future of the nation, one drop at a time."
    }
];

class RivoraDemoEngine {
    constructor() {
        this.currentScene = 0;
        this.isPlaying = false;
        this.isMuted = true;
        this.speedMultiplier = 1;
        this.playTimeout = null;
        this.typewriterTimeout = null;
        this.currentTime = 0;
        this.virtualClockInterval = null;
        this.currentUtterance = null;
        
        // Digital twin perspective rotation degree
        this.twinRotation = 45;
        
        // DOM bindings
        this.scenes = document.querySelectorAll('.scene');
        this.navItems = document.querySelectorAll('.scene-item');
        this.narrationText = document.getElementById('narration-text');
        this.progressBar = document.getElementById('active-scene-progress');
        this.clockDisplay = document.getElementById('video-clock');
        
        this.btnPlay = document.getElementById('btn-play-pause');
        this.btnPrev = document.getElementById('btn-prev');
        this.btnNext = document.getElementById('btn-next');
        this.btnVoice = document.getElementById('btn-voice-toggle');
        this.btnSandbox = document.getElementById('btn-sandbox-toggle');
        this.speedSelector = document.getElementById('play-speed');
        
        // Initialize Speech Synthesis
        this.speechSynth = window.speechSynthesis;
        
        this.initEvents();
        this.initSceneHelpers();
        this.showScene(0);
    }
    
    initEvents() {
        this.btnPlay.addEventListener('click', () => this.togglePlay());
        this.btnPrev.addEventListener('click', () => this.prevScene());
        this.btnNext.addEventListener('click', () => this.nextScene());
        this.btnVoice.addEventListener('click', () => this.toggleVoice());
        this.btnSandbox.addEventListener('click', () => this.toggleSandboxMode());
        
        this.speedSelector.addEventListener('change', (e) => {
            this.speedMultiplier = parseFloat(e.target.value);
            if (this.isPlaying) {
                // Reset timeout for the remaining time of the scene scaled by new speed
                this.pause();
                this.play();
            }
        });
        
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                const idx = parseInt(item.getAttribute('data-scene'));
                this.pause();
                this.showScene(idx);
            });
        });
    }
    
    showScene(index) {
        // Clear schedules
        clearTimeout(this.playTimeout);
        clearTimeout(this.typewriterTimeout);
        if (this.currentUtterance) {
            this.speechSynth.cancel();
        }
        
        // Update active class on views
        this.scenes.forEach(s => s.classList.remove('active'));
        this.navItems.forEach(n => n.classList.remove('active'));
        
        this.currentScene = index;
        this.scenes[index].classList.add('active');
        this.navItems[index].classList.add('active');
        
        // Typewriter Narration
        const activeData = SCENE_DATA[index];
        this.typewriter(this.narrationText, activeData.narration);
        
        // Speak narration
        if (!this.isMuted) {
            this.speak(activeData.narration);
        }
        
        // Virtual clock time display
        this.clockDisplay.textContent = `${activeData.timeRange} / 3:00`;
        
        // Handle custom animations per scene
        this.runSceneScript(index);
        
        // Reset progress bar
        this.progressBar.style.transition = 'none';
        this.progressBar.style.width = '0%';
        
        if (this.isPlaying) {
            // Trigger animation of progress bar matching the scene duration
            setTimeout(() => {
                this.progressBar.style.transition = `width ${activeData.durationMs / this.speedMultiplier}ms linear`;
                this.progressBar.style.width = '100%';
            }, 50);
            
            // Queue next scene
            this.playTimeout = setTimeout(() => {
                if (this.currentScene < SCENE_DATA.length - 1) {
                    this.showScene(this.currentScene + 1);
                } else {
                    this.pause(); // End of timeline
                }
            }, activeData.durationMs / this.speedMultiplier);
        }
    }
    
    typewriter(element, text) {
        element.innerHTML = "";
        let charIndex = 0;
        const type = () => {
            if (charIndex < text.length) {
                element.innerHTML += text.charAt(charIndex);
                charIndex++;
                this.typewriterTimeout = setTimeout(type, 15);
            }
        };
        type();
    }
    
    speak(text) {
        if (!this.speechSynth) return;
        this.speechSynth.cancel();
        
        this.currentUtterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance.rate = 1.05 * this.speedMultiplier;
        this.currentUtterance.pitch = 1.0;
        
        // Try to pick a premium natural sounding voice if available
        const voices = this.speechSynth.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.name.includes('Google') || 
            voice.name.includes('Natural') || 
            voice.name.includes('Samantha')
        );
        if (preferredVoice) {
            this.currentUtterance.voice = preferredVoice;
        }
        
        this.speechSynth.speak(this.currentUtterance);
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        this.isPlaying = true;
        this.btnPlay.innerHTML = '<i class="fa-solid fa-pause"></i>';
        this.showScene(this.currentScene);
    }
    
    pause() {
        this.isPlaying = false;
        this.btnPlay.innerHTML = '<i class="fa-solid fa-play"></i>';
        clearTimeout(this.playTimeout);
        this.progressBar.style.transition = 'none';
        this.progressBar.style.width = '0%';
        if (this.speechSynth) {
            this.speechSynth.cancel();
        }
    }
    
    prevScene() {
        if (this.currentScene > 0) {
            this.showScene(this.currentScene - 1);
        }
    }
    
    nextScene() {
        if (this.currentScene < SCENE_DATA.length - 1) {
            this.showScene(this.currentScene + 1);
        }
    }
    
    toggleVoice() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.btnVoice.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            if (this.speechSynth) this.speechSynth.cancel();
        } else {
            this.btnVoice.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            this.speak(SCENE_DATA[this.currentScene].narration);
        }
    }
    
    toggleSandboxMode() {
        this.pause();
        const modeBadge = document.getElementById('current-mode-badge');
        if (modeBadge.textContent.includes('Cinematic')) {
            modeBadge.textContent = "Interactive Sandbox Mode";
            modeBadge.classList.replace('badge-primary', 'badge-success');
            this.btnSandbox.innerHTML = '<i class="fa-solid fa-film"></i> Back to Cinematic';
            
            // Enable all scenes sandbox interactions
            document.querySelectorAll('.sensor-node').forEach(node => node.style.cursor = 'pointer');
            this.showScene(3); // Jump to IoT Network sandbox by default
        } else {
            modeBadge.textContent = "Cinematic Demo Mode";
            modeBadge.classList.replace('badge-success', 'badge-primary');
            this.btnSandbox.innerHTML = '<i class="fa-solid fa-cubes"></i> Open Sandbox Mode';
            this.showScene(0);
        }
    }
    
    // Scene-specific scripted triggers
    runSceneScript(index) {
        switch(index) {
            case 3: // IoT Sensors
                this.resetSensorTooltips();
                break;
            case 5: // AI Decision Support
                this.resetGateSimulator();
                break;
            case 7: // Digital Twin
                this.resetDigitalTwinModel();
                break;
            case 8: // Comparison Slider
                this.initComparisonSlider();
                break;
        }
    }
    
    initSceneHelpers() {
        // IoT Hover/Click Binding
        const sensors = document.querySelectorAll('.iot-sensor');
        const detailPanel = document.getElementById('sensor-details');
        
        sensors.forEach(sensor => {
            const updateDetails = () => {
                const name = sensor.getAttribute('data-sensor');
                const desc = sensor.getAttribute('data-desc');
                detailPanel.innerHTML = `<strong>${name}</strong><br>${desc}`;
            };
            
            sensor.addEventListener('mouseover', updateDetails);
            sensor.addEventListener('click', updateDetails);
        });
        
        // Gate Simulation Buttons
        const approveBtn = document.getElementById('btn-approve-rec');
        const rejectBtn = document.getElementById('btn-reject-rec');
        const gatePlate = document.getElementById('physical-gate');
        const gateLED = document.getElementById('gate-status-led');
        const gateText = document.getElementById('gate-status-txt');
        const gateWaterFlow = document.getElementById('gate-water-flow');
        
        approveBtn.addEventListener('click', () => {
            // Animate gate lifting and LED indicator green
            gatePlate.style.transition = 'transform 2.5s ease-in-out';
            gatePlate.style.transform = 'translateY(-75px)';
            
            gateLED.classList.replace('glowing-red-led', 'glowing-green-led');
            gateLED.setAttribute('fill', '#39ff14');
            gateText.textContent = "STATUS: SYSTEM OPEN • WATER RELEASED";
            gateText.setAttribute('fill', '#39ff14');
            
            // Activate flowing water overlay simulation
            gateWaterFlow.style.transition = 'opacity 1s ease';
            gateWaterFlow.style.opacity = '1';
            
            // Update recommendation action text
            document.getElementById('rec-action-text').textContent = "Gate Actuated (1.8m³/s)";
            document.getElementById('rec-action-text').classList.replace('text-accent', 'text-success');
        });
        
        rejectBtn.addEventListener('click', () => {
            this.resetGateSimulator();
        });
        
        // Digital Twin rotate controls
        const btnRotLeft = document.getElementById('btn-rotate-left');
        const btnRotRight = document.getElementById('btn-rotate-right');
        const isoGroup = document.getElementById('twin-isometric-group');
        
        btnRotLeft.addEventListener('click', () => {
            this.twinRotation -= 15;
            isoGroup.style.transform = `translate(400px, 300px) scale(1, 0.6) rotate(${this.twinRotation}deg)`;
        });
        
        btnRotRight.addEventListener('click', () => {
            this.twinRotation += 15;
            isoGroup.style.transform = `translate(400px, 300px) scale(1, 0.6) rotate(${this.twinRotation}deg)`;
        });
    }
    
    resetSensorTooltips() {
        document.getElementById('sensor-details').innerHTML = "Hover or tap on a sensor to view its role in the smart canal network.";
    }
    
    resetGateSimulator() {
        const gatePlate = document.getElementById('physical-gate');
        const gateLED = document.getElementById('gate-status-led');
        const gateText = document.getElementById('gate-status-txt');
        const gateWaterFlow = document.getElementById('gate-water-flow');
        
        gatePlate.style.transition = 'none';
        gatePlate.style.transform = 'translateY(0px)';
        
        gateLED.setAttribute('class', 'glowing-red-led');
        gateLED.setAttribute('fill', '#ef4444');
        gateText.textContent = "STATUS: WAITING APPROVAL";
        gateText.setAttribute('fill', '#a0b0c0');
        
        gateWaterFlow.style.opacity = '0.3';
        document.getElementById('rec-action-text').textContent = "Release 1.8 m³/s";
        document.getElementById('rec-action-text').setAttribute('class', 'rec-value text-accent');
    }
    
    resetDigitalTwinModel() {
        this.twinRotation = 45;
        const isoGroup = document.getElementById('twin-isometric-group');
        if (isoGroup) {
            isoGroup.style.transform = `translate(400px, 300px) scale(1, 0.6) rotate(45deg)`;
        }
    }
    
    initComparisonSlider() {
        const container = document.querySelector('.comparison-slider-container');
        const afterSide = document.querySelector('.slider-after');
        const handle = document.querySelector('.slider-handle');
        
        if (!container || !afterSide || !handle) return;
        
        // Reset slider to mid point
        afterSide.style.clipPath = 'inset(0 0 0 50%)';
        handle.style.left = '50%';
        
        let active = false;
        
        const moveSlider = (clientX) => {
            const rect = container.getBoundingClientRect();
            const x = clientX - rect.left;
            let percentage = (x / rect.width) * 100;
            
            // Constrain between 5% and 95%
            percentage = Math.max(5, Math.min(95, percentage));
            
            afterSide.style.clipPath = `inset(0 0 0 ${percentage}%)`;
            handle.style.left = `${percentage}%`;
        };
        
        const startDragging = () => { active = true; };
        const stopDragging = () => { active = false; };
        
        handle.addEventListener('mousedown', startDragging);
        window.addEventListener('mouseup', stopDragging);
        window.addEventListener('mousemove', (e) => {
            if (!active) return;
            moveSlider(e.clientX);
        });
        
        // Mobile support
        handle.addEventListener('touchstart', startDragging);
        window.addEventListener('touchend', stopDragging);
        window.addEventListener('touchmove', (e) => {
            if (!active) return;
            moveSlider(e.touches[0].clientX);
        });
    }
}

// Instantiate application on page load
window.addEventListener('DOMContentLoaded', () => {
    window.demoEngine = new RivoraDemoEngine();
});
