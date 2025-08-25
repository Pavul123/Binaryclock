let startTime = Date.now();
let updateCount = 0;
let is24Hour = true;
let currentTheme = 'ocean';

function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animation = `float ${Math.random() * 10 + 5}s infinite linear`;
        container.appendChild(particle);
    }
}

function addParticleAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Binary conversion
function decimalToBinary4Bit(decimal) {
    return decimal.toString(2).padStart(4, '0');
}

// Update binary display with animations
function updateBinaryDisplay(value, digitType) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    
    updateDigit(tens, `${digitType}-tens`);
    updateDigit(ones, `${digitType}-ones`);
}

function updateDigit(value, digitType) {
    const binary = decimalToBinary4Bit(value);
    const bits = document.querySelectorAll(`[data-digit="${digitType}"] .binary-bit`);
    
    bits.forEach((bit, index) => {
        const isActive = binary[index] === '1';
        const wasActive = bit.classList.contains('active');
        
        bit.textContent = binary[index];
        
        if (isActive !== wasActive) {
            bit.classList.add('pulse-animation');
            setTimeout(() => bit.classList.remove('pulse-animation'), 600);
        }
        
        if (isActive) {
            bit.classList.add('active');
        } else {
            bit.classList.remove('active');
        }
    });
}

// Count active bits
function countActiveBits() {
    return document.querySelectorAll('.binary-bit.active').length;
}

// Update all displays
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // Handle 12/24 hour format
    let displayHours = hours;
    if (!is24Hour) {
        displayHours = hours % 12 || 12;
    }
    
    // Update digital display
    const timeString = `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('digitalTime').textContent = timeString;
    
    // Update binary displays
    updateBinaryDisplay(displayHours, 'h');
    updateBinaryDisplay(minutes, 'm');
    updateBinaryDisplay(seconds, 's');
    
    // Update statistics
    updateCount++;
    updateStatistics();
}

function updateStatistics() {
    // Uptime
    const uptime = new Date(Date.now() - startTime);
    const uptimeString = `${uptime.getUTCHours().toString().padStart(2, '0')}:${uptime.getUTCMinutes().toString().padStart(2, '0')}:${uptime.getUTCSeconds().toString().padStart(2, '0')}`;
    document.getElementById('uptime').textContent = uptimeString;
    
    // Update count
    document.getElementById('updates').textContent = updateCount.toLocaleString();
    
    // Active bits
    const activeBits = countActiveBits();
    document.getElementById('activeBits').textContent = `${activeBits}/24`;
    
    // Timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    document.getElementById('timezone').textContent = timezone.split('/').pop() || 'UTC';
}

// Theme management
function setTheme(theme) {
    currentTheme = theme;
    document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.${theme}-theme`).classList.add('active');
    
    const root = document.documentElement;
    
    const themes = {
        ocean: {
            primary: '#00d4ff',
            secondary: '#00ff88',
            accent: '#0099cc'
        },
        matrix: {
            primary: '#00ff00',
            secondary: '#00cc00',
            accent: '#008800'
        },
        cyber: {
            primary: '#ff00ff',
            secondary: '#ff0080',
            accent: '#8800ff'
        },
        sunset: {
            primary: '#ff6b6b',
            secondary: '#ffa500',
            accent: '#ff4500'
        }
    };
    
    if (themes[theme]) {
        root.style.setProperty('--primary', themes[theme].primary);
        root.style.setProperty('--secondary', themes[theme].secondary);
        root.style.setProperty('--accent', themes[theme].accent);
        root.style.setProperty('--glow', themes[theme].primary + '80');
    }
}

// Toggle time format
function toggleMode() {
    is24Hour = !is24Hour;
    const button = document.getElementById('modeToggle');
    button.textContent = is24Hour ? '24H Format' : '12H Format';
    updateClock();
}

// Navigation functions
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

function showStats() {
    alert(`📊 ChronoMatrix Statistics:
    
🕐 System Uptime: ${document.getElementById('uptime').textContent}
🔄 Total Updates: ${document.getElementById('updates').textContent}
💡 Active Bits: ${document.getElementById('activeBits').textContent}
🌍 Timezone: ${document.getElementById('timezone').textContent}
🎨 Current Theme: ${currentTheme.charAt(0).toUpperCase() + currentTheme.slice(1)}
⚡ Format: ${is24Hour ? '24-hour' : '12-hour'}

Built for Hackathon 2025 🏆`);
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Fullscreen not supported:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

function exportData() {
    const now = new Date();
    const data = {
        timestamp: now.toISOString(),
        digitalTime: document.getElementById('digitalTime').textContent,
        binaryRepresentation: {
            hours: {
                tens: Array.from(document.querySelectorAll('[data-digit="h-tens"] .binary-bit')).map(bit => bit.textContent),
                ones: Array.from(document.querySelectorAll('[data-digit="h-ones"] .binary-bit')).map(bit => bit.textContent)
            },
            minutes: {
                tens: Array.from(document.querySelectorAll('[data-digit="m-tens"] .binary-bit')).map(bit => bit.textContent),
                ones: Array.from(document.querySelectorAll('[data-digit="m-ones"] .binary-bit')).map(bit => bit.textContent)
            },
            seconds: {
                tens: Array.from(document.querySelectorAll('[data-digit="s-tens"] .binary-bit')).map(bit => bit.textContent),
                ones: Array.from(document.querySelectorAll('[data-digit="s-ones"] .binary-bit')).map(bit => bit.textContent)
            }
        },
        statistics: {
            uptime: document.getElementById('uptime').textContent,
            updates: updateCount,
            activeBits: countActiveBits(),
            timezone: document.getElementById('timezone').textContent
        },
        settings: {
            theme: currentTheme,
            format: is24Hour ? '24h' : '12h'
        }
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chronomatrix-data-${now.getTime()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Show success message
    const originalText = document.querySelector('[onclick="exportData()"]').textContent;
    document.querySelector('[onclick="exportData()"]').textContent = '✅ Downloaded!';
    setTimeout(() => {
        document.querySelector('[onclick="exportData()"]').textContent = originalText;
    }, 2000);
}

function shareProject() {
    const shareData = {
        title: 'ChronoMatrix - Binary Clock System',
        text: 'Check out this amazing binary clock built for the hackathon! Learn to read time in binary format.',
        url: window.location.href
    };

    if (navigator.share && navigator.canShare(shareData)) {
        navigator.share(shareData);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(`🕐 ChronoMatrix - Binary Clock System
        
${shareData.text}

Experience it live: ${window.location.href}

#Hackathon #BinaryClock #WebDev #Innovation`).then(() => {
            const originalText = document.querySelector('[onclick="shareProject()"]').textContent;
            document.querySelector('[onclick="shareProject()"]').textContent = '✅ Copied!';
            setTimeout(() => {
                document.querySelector('[onclick="shareProject()"]').textContent = originalText;
            }, 2000);
        }).catch(() => {
            alert('Sharing not supported. Please copy the URL manually.');
        });
    }
}

// Enhanced bit interactions
function initializeBitInteractions() {
    document.querySelectorAll('.binary-bit').forEach(bit => {
        bit.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'rgba(0, 212, 255, 0.3)';
                this.style.borderColor = 'var(--primary)';
                this.style.transform = 'scale(1.05)';
            }
        });
        
        bit.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.background = '#2a2a3a';
                this.style.borderColor = '#333';
                this.style.transform = 'scale(1)';
            }
        });

        bit.addEventListener('click', function() {
            // Show bit value explanation
            const value = this.dataset.value;
            const isActive = this.classList.contains('active');
            const digit = this.closest('[data-digit]').dataset.digit;
            
            const tooltip = document.createElement('div');
            tooltip.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 1rem 2rem;
                border-radius: 10px;
                border: 2px solid var(--primary);
                z-index: 10000;
                font-size: 1.1rem;
                text-align: center;
                animation: fadeInUp 0.3s ease-out;
            `;
            tooltip.innerHTML = `
                <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Binary Bit Information</h4>
                <p><strong>Position:</strong> ${digit.replace('-', ' ').toUpperCase()}</p>
                <p><strong>Value:</strong> ${value}</p>
                <p><strong>Status:</strong> ${isActive ? 'ON (1)' : 'OFF (0)'}</p>
                <p style="margin-top: 1rem; font-size: 0.9rem; opacity: 0.8;">Click anywhere to close</p>
            `;
            
            document.body.appendChild(tooltip);
            
            const closeTooltip = () => {
                document.body.removeChild(tooltip);
                document.removeEventListener('click', closeTooltip);
            };
            
            setTimeout(() => {
                document.addEventListener('click', closeTooltip);
            }, 100);
        });
    });
}

// Performance monitoring
function monitorPerformance() {
    let frameCount = 0;
    let lastTime = performance.now();
    
    function countFrames() {
        frameCount++;
        const currentTime = performance.now();
        
        if (currentTime - lastTime >= 1000) {
            // Optional: Display FPS in console for debugging
            // console.log(`FPS: ${frameCount}`);
            frameCount = 0;
            lastTime = currentTime;
        }
        
        requestAnimationFrame(countFrames);
    }
    
    requestAnimationFrame(countFrames);
}

// Keyboard shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'e':
                    e.preventDefault();
                    exportData();
                    break;
                case 'f':
                    e.preventDefault();
                    toggleFullscreen();
                    break;
                case 's':
                    e.preventDefault();
                    shareProject();
                    break;
                case 't':
                    e.preventDefault();
                    toggleMode();
                    break;
            }
        }
        
        // Theme switching with number keys
        if (e.key >= '1' && e.key <= '4') {
            const themes = ['ocean', 'matrix', 'cyber', 'sunset'];
            setTheme(themes[parseInt(e.key) - 1]);
        }
    });
}

// Initialize everything
function initialize() {
    createParticles();
    addParticleAnimation();
    initializeBitInteractions();
    initializeKeyboardShortcuts();
    monitorPerformance();
    
    // Start the clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Show welcome message
    setTimeout(() => {
        console.log(`
🕐 ChronoMatrix Initialized Successfully!

Keyboard Shortcuts:
• Ctrl/Cmd + E: Export data
• Ctrl/Cmd + F: Toggle fullscreen  
• Ctrl/Cmd + S: Share project
• Ctrl/Cmd + T: Toggle time format
• 1-4: Switch themes

Built for Hackathon 2025 🏆
        `);
    }, 1000);
}

// Start the application
document.addEventListener('DOMContentLoaded', initialize);

// Handle visibility change for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('ChronoMatrix paused (tab hidden)');
    } else {
        console.log('ChronoMatrix resumed (tab visible)');
        updateClock(); // Immediate update when tab becomes visible
    }
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: Service worker would need to be implemented separately
        console.log('PWA capabilities detected');
    });
}