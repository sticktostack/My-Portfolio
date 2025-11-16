// ===== INITIALIZE GSAP SCROLLTRIGGER =====
        gsap.registerPlugin(ScrollTrigger);

        // ===== THEME TOGGLE FUNCTIONALITY =====
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle.querySelector('.theme-icon');
        const body = document.body;

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            themeIcon.textContent = body.classList.contains('light-mode') ? 'Nox' : 'Lumos';

            // Update 3D scene background based on theme
            if (body.classList.contains('light-mode')) {
                scene.background = new THREE.Color(0xB0E0E6); // Sky blue for light mode
                scene.fog.color.set(0x87CEEB);
            } else {
                scene.background = null; // Dark mode background
                scene.fog.color.set(0x0a0a1a);
            }

            // Update ground color based on theme
            if (body.classList.contains('light-mode')) {
                groundMaterial.color.set(0x90EE90); // Light green grass
            } else {
                groundMaterial.color.set(0x228B22); // Dark green grass
            }

            // Animate theme toggle button
            gsap.to(themeToggle, {
                rotation: 360,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        // ===== CUSTOM CURSOR - FIXED VERSION =====
        const cursor = document.querySelector('.cursor');
        const cursorTrail = document.querySelector('.cursor-trail');
        const heroSection = document.getElementById('hero');
        let isInHeroSection = false;

        // Function to check if element is clickable
        function isClickable(element) {
            if (!element) return false;
            return element.tagName === 'A' || 
                   element.tagName === 'BUTTON' || 
                   element.onclick != null ||
                   element.classList.contains('clickable') ||
                   window.getComputedStyle(element).cursor === 'pointer';
        }

        document.addEventListener('mousemove', (e) => {
            const heroRect = heroSection.getBoundingClientRect();
            const isInsideHero =
                e.clientY >= heroRect.top &&
                e.clientY <= heroRect.bottom &&
                e.clientX >= heroRect.left &&
                e.clientX <= heroRect.right;

            // Check if hovering over clickable element
            const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);
            const isOverClickable = isClickable(hoveredElement);

            // Show/hide custom cursor based on hero section AND not over clickable elements
            if (isInsideHero && !isOverClickable && !isInHeroSection) {
                document.body.classList.add('hero-cursor');
                isInHeroSection = true;
            } else if ((!isInsideHero || isOverClickable) && isInHeroSection) {
                document.body.classList.remove('hero-cursor');
                isInHeroSection = false;
            }

            // Always show default cursor over clickable elements
            if (isOverClickable) {
                document.body.style.cursor = 'pointer';
                cursor.style.opacity = '0';
                cursorTrail.style.opacity = '0';
            } else if (isInsideHero) {
                document.body.style.cursor = 'none';
                cursor.style.opacity = '1';
                cursorTrail.style.opacity = '1';
            } else {
                document.body.style.cursor = 'auto';
                cursor.style.opacity = '0';
                cursorTrail.style.opacity = '0';
            }

            // Update cursor positions
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });

            gsap.to(cursorTrail, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.2,
                ease: "power2.out"
            });
        });

        // Simple fix - disable custom cursor for all links
        document.querySelectorAll('a, button, .clickable').forEach(element => {
            element.addEventListener('mouseenter', () => {
                document.body.classList.remove('hero-cursor');
                cursor.style.opacity = '0';
                cursorTrail.style.opacity = '0';
            });
            
            element.addEventListener('mouseleave', (event) => {
                const heroRect = heroSection.getBoundingClientRect();
                const isInsideHero = 
                    event.clientY >= heroRect.top &&
                    event.clientY <= heroRect.bottom &&
                    event.clientX >= heroRect.left &&
                    event.clientX <= heroRect.right;
                
                if (isInsideHero) {
                    document.body.classList.add('hero-cursor');
                    cursor.style.opacity = '1';
                    cursorTrail.style.opacity = '1';
                }
            });
        });

        // ===== SCROLL PROGRESS BAR =====
        const scrollProgress = document.querySelector('.scroll-progress');
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = `${scrolled}%`;
        });

        // ===== HERO SECTION ANIMATIONS =====
        gsap.to('.hero-title', {
            opacity: 1,
            duration: 1.5,
            delay: 0.5,
            ease: "power2.out"
        });

        gsap.to('.hero-subtitle', {
            opacity: 1,
            duration: 1.5,
            delay: 1,
            ease: "power2.out"
        });

        gsap.to('.hero-cta', {
            opacity: 1,
            duration: 1,
            delay: 1.5,
            ease: "power2.out"
        });

        // Typewriter effect for hero title
        const title = document.getElementById('animated-title');
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        setTimeout(typeWriter, 500);

        // ===== ACHIEVEMENT BOXES ANIMATIONS =====
        let carouselInterval = null; // Store interval ID

        gsap.to('.achievement-box', {
            scrollTrigger: {
                trigger: '.achievement-boxes',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "back.out(1.7)",
            onComplete: function () {
                startAchievementAnimations();
            }
        });

        function startAchievementAnimations() {
            // Animate experience counter (0 to 4+)
            gsap.to({ count: 0 }, {
                count: 4,
                duration: 2,
                ease: "power2.out",
                onUpdate: function () {
                    document.getElementById('experience-count').textContent = Math.floor(this.targets()[0].count) + '+';
                }
            });

            // Animate repository counter (0 to 40+)
            gsap.to({ count: 0 }, {
                count: 40,
                duration: 2.5,
                ease: "power2.out",
                delay: 0.5,
                onUpdate: function () {
                    document.getElementById('repos-count').textContent = Math.floor(this.targets()[0].count) + '+';
                }
            });

            // Start technology carousel ONLY if not already running
            if (!carouselInterval) {
                startTechCarousel();
            }
        }

        function startTechCarousel() {
            const techItems = document.querySelectorAll('.tech-item');
            let currentIndex = 0;

            // Set first item as active initially
            techItems[currentIndex].classList.add('active');

            // Store the interval ID
            carouselInterval = setInterval(() => {
                // Remove active class from current item
                techItems[currentIndex].classList.remove('active');

                // Move to next item
                currentIndex = (currentIndex + 1) % techItems.length;

                // Add active class to new item
                techItems[currentIndex].classList.add('active');
            }, 1000);
        }

        // ===== ABOUT SECTION ANIMATIONS =====
        gsap.to('.about-text', {
            scrollTrigger: {
                trigger: '.about-text',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        });

        gsap.to('.about-image', {
            scrollTrigger: {
                trigger: '.about-image',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        });

        // ===== SKILLS SECTION ANIMATIONS =====
        gsap.to('.skill-card', {
            scrollTrigger: {
                trigger: '.skills-container',
                start: 'top 70%',
                end: 'bottom 30%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });

        // ===== FLOATING TECH ICONS ANIMATION =====
        gsap.to('.floating-icons-container', {
            scrollTrigger: {
                trigger: '.floating-icons-container',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            onStart: animateFloatingIcons
        });

        function animateFloatingIcons() {
            const icons = gsap.utils.toArray('.tech-icon');

            icons.forEach((icon, index) => {
                gsap.to(icon, {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    delay: index * 0.1,
                    ease: "back.out(1.7)"
                });

                // Add floating animation
                gsap.to(icon, {
                    y: "+=12",
                    rotation: "+=4",
                    duration: 1,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: index * 0.05
                });
            });
        }

        // ===== PROJECTS SECTION ANIMATIONS =====
        gsap.to('.project-card', {
            scrollTrigger: {
                trigger: '.projects-container',
                start: 'top 70%',
                end: 'bottom 30%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });

        // ===== CONTACT SECTION ANIMATIONS =====
        gsap.to('.contact-text', {
            scrollTrigger: {
                trigger: '.contact-text',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        });

        gsap.to('.contact-form', {
            scrollTrigger: {
                trigger: '.contact-form',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        });

        // ===== THREE.JS 3D SCENE =====
        const canvas = document.getElementById('magic-canvas');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Add fog for magical atmosphere
        scene.fog = new THREE.FogExp2(0x0a0a1a, 0.02);

        // Lighting setup
        const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
        scene.add(ambientLight);

        const moonLight = new THREE.DirectionalLight(0x8f5eff, 0.5);
        moonLight.position.set(10, 10, 5);
        moonLight.castShadow = true;
        moonLight.shadow.mapSize.width = 2048;
        moonLight.shadow.mapSize.height = 2048;
        scene.add(moonLight);

        // Golden window lights with flicker effect
        const windowLights = [];
        for (let i = 0; i < 20; i++) {
            const light = new THREE.PointLight(0xd4af37, 0.8, 10);
            light.position.set(
                (Math.random() - 0.5) * 30,
                Math.random() * 10 + 2,
                (Math.random() - 0.5) * 30
            );
            scene.add(light);
            windowLights.push(light);

            // Add flickering animation
            gsap.to(light, {
                intensity: Math.random() * 0.5 + 0.5,
                duration: Math.random() * 2 + 1,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }

        // Create Hogwarts-inspired castle
        function createCastle() {
            const castleGroup = new THREE.Group();

            // Main tower
            const mainTowerGeometry = new THREE.CylinderGeometry(2, 3, 15, 8);
            const mainTowerMaterial = new THREE.MeshStandardMaterial({
                color: 0x3a3a3a,
                roughness: 0.8,
                metalness: 0.2
            });
            const mainTower = new THREE.Mesh(mainTowerGeometry, mainTowerMaterial);
            mainTower.position.y = 7.5;
            mainTower.castShadow = true;
            castleGroup.add(mainTower);

            // Tower top
            const towerTopGeometry = new THREE.ConeGeometry(2.5, 4, 8);
            const towerTopMaterial = new THREE.MeshStandardMaterial({
                color: 0x2a2a2a,
                roughness: 0.7,
                metalness: 0.3
            });
            const towerTop = new THREE.Mesh(towerTopGeometry, towerTopMaterial);
            towerTop.position.y = 15;
            towerTop.castShadow = true;
            castleGroup.add(towerTop);

            // Smaller surrounding towers
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2;
                const radius = 8;

                const towerGeometry = new THREE.CylinderGeometry(1, 1.5, 10, 6);
                const towerMaterial = new THREE.MeshStandardMaterial({
                    color: 0x4a4a4a,
                    roughness: 0.8,
                    metalness: 0.2
                });
                const tower = new THREE.Mesh(towerGeometry, towerMaterial);
                tower.position.set(
                    Math.cos(angle) * radius,
                    5,
                    Math.sin(angle) * radius
                );
                tower.castShadow = true;
                castleGroup.add(tower);

                // Tower tops
                const smallTowerTopGeometry = new THREE.ConeGeometry(1.5, 3, 6);
                const smallTowerTopMaterial = new THREE.MeshStandardMaterial({
                    color: 0x3a3a3a,
                    roughness: 0.7,
                    metalness: 0.3
                });
                const smallTowerTop = new THREE.Mesh(smallTowerTopGeometry, smallTowerTopMaterial);
                smallTowerTop.position.set(
                    Math.cos(angle) * radius,
                    12,
                    Math.sin(angle) * radius
                );
                smallTowerTop.castShadow = true;
                castleGroup.add(smallTowerTop);
            }

            // Castle walls
            const wallGeometry = new THREE.BoxGeometry(25, 5, 1);
            const wallMaterial = new THREE.MeshStandardMaterial({
                color: 0x5a5a5a,
                roughness: 0.9,
                metalness: 0.1
            });

            for (let i = 0; i < 4; i++) {
                const wall = new THREE.Mesh(wallGeometry, wallMaterial);
                wall.position.y = 2.5;
                wall.rotation.y = (i / 4) * Math.PI * 2;
                wall.castShadow = true;
                castleGroup.add(wall);
            }

            scene.add(castleGroup);
            return castleGroup;
        }

        const castle = createCastle();

        // Create terrain/ground
        const groundGeometry = new THREE.PlaneGeometry(100, 100, 20, 20);
        groundGeometry.rotateX(-Math.PI / 2);

        // Add terrain variation
        const vertices = groundGeometry.attributes.position.array;
        for (let i = 0; i < vertices.length; i += 3) {
            const x = vertices[i];
            const z = vertices[i + 2];
            const distance = Math.sqrt(x * x + z * z);
            vertices[i + 1] = Math.sin(distance * 0.1) * 2;
        }
        groundGeometry.computeVertexNormals();

        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0x00FF7F,
            roughness: 1,
            metalness: 0.1
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.receiveShadow = true;
        scene.add(ground);

        // Create background mountains
        function createMountains() {
            const mountainGroup = new THREE.Group();

            for (let i = 0; i < 8; i++) {
                const mountainGeometry = new THREE.ConeGeometry(
                    Math.random() * 10 + 5,
                    Math.random() * 20 + 10,
                    4
                );
                const mountainMaterial = new THREE.MeshStandardMaterial({
                    color: 0x1a1a1a,
                    roughness: 0.9,
                    metalness: 0
                });
                const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);

                const angle = (i / 8) * Math.PI * 2;
                const distance = 40 + Math.random() * 20;
                mountain.position.set(
                    Math.cos(angle) * distance,
                    -5,
                    Math.sin(angle) * distance
                );
                mountain.rotation.y = Math.random() * Math.PI;
                mountain.castShadow = true;
                mountainGroup.add(mountain);
            }

            scene.add(mountainGroup);
            return mountainGroup;
        }

        const mountains = createMountains();

        // Magical particle system
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 10000;

        const posArray = new Float32Array(particlesCount * 3);
        const colorArray = new Float32Array(particlesCount * 3);
        const sizeArray = new Float32Array(particlesCount);

        for (let i = 0; i < particlesCount * 3; i += 3) {
            const radius = 20 + Math.random() * 17;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
            posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
            posArray[i + 2] = radius * Math.cos(phi);

            // Gold and white particles
            const colorChoice = Math.random();
            if (colorChoice < 0.7) {
                colorArray[i] = 0.85;     // Gold R
                colorArray[i + 1] = 0.65; // Gold G
                colorArray[i + 2] = 0.15; // Gold B
            } else {
                colorArray[i] = 1.0;      // White R
                colorArray[i + 1] = 1.0;  // White G
                colorArray[i + 2] = 1.0;  // White B
            }

            sizeArray[i / 3] = Math.random() * 0.08 + 0.02;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
        particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizeArray, 1));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // 3D cursor particle
        const cursorGeometry = new THREE.SphereGeometry(0.2, 16, 16);
        const cursor3DMaterial = new THREE.MeshBasicMaterial({
            color: 0xd4af37,
            transparent: true,
            opacity: 0.8
        });
        const cursorParticle = new THREE.Mesh(cursorGeometry, cursor3DMaterial);
        scene.add(cursorParticle);

        // Cursor trail particles
        const trailParticles = [];
        const trailGeometry = new THREE.SphereGeometry(0.05, 8, 8);
        const trail3DMaterial = new THREE.MeshBasicMaterial({
            color: 0x8f5eff,
            transparent: true,
            opacity: 0.6
        });

        for (let i = 0; i < 10; i++) {
            const trailParticle = new THREE.Mesh(trailGeometry, trail3DMaterial);
            trailParticle.visible = false;
            scene.add(trailParticle);
            trailParticles.push({
                mesh: trailParticle,
                life: 0
            });
        }

        let trailIndex = 0;
        camera.position.set(0, 10, 25);

        // Mouse movement for 3D scene interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        document.addEventListener('mousemove', (event) => {
            targetX = (event.clientX / window.innerWidth - 0.5) * 2;
            targetY = -(event.clientY / window.innerHeight - 0.5) * 2;
        });

        // ===== MAIN ANIMATION LOOP =====
        const clock = new THREE.Clock();

        const animate = () => {
            const elapsedTime = clock.getElapsedTime();

            // Smooth mouse movement
            mouseX += (targetX - mouseX) * 0.05;
            mouseY += (targetY - mouseY) * 0.05;

            // Camera movement - orbiting around castle
            camera.position.x = Math.sin(elapsedTime * 0.1) * 25 + mouseX * 15;
            camera.position.z = Math.cos(elapsedTime * 0.1) * 25 + mouseY * 15;
            camera.position.y = 10 + Math.sin(elapsedTime * 0.2) * 2;
            camera.lookAt(0, 5, 0);

            // Update particles
            particlesMesh.rotation.y = elapsedTime * 0.02;

            // Update 3D cursor position
            const vector = new THREE.Vector3(
                (mouseX * 10),
                (mouseY * 10),
                5
            );
            vector.unproject(camera);
            const dir = vector.sub(camera.position).normalize();
            const distance = -camera.position.z / dir.z;
            const pos = camera.position.clone().add(dir.multiplyScalar(distance));
            cursorParticle.position.copy(pos);

            // Update cursor trail
            if (elapsedTime % 0.05 < 0.01) {
                const trailParticle = trailParticles[trailIndex];
                trailParticle.mesh.position.copy(pos);
                trailParticle.mesh.visible = true;
                trailParticle.life = 1.0;
                trailIndex = (trailIndex + 1) % trailParticles.length;
            }

            // Fade trail particles
            trailParticles.forEach(particle => {
                if (particle.life > 0) {
                    particle.life -= 0.02;
                    particle.mesh.material.opacity = particle.life * 0.6;
                    if (particle.life <= 0) {
                        particle.mesh.visible = false;
                    }
                }
            });

            // Subtle castle rotation
            castle.rotation.y = elapsedTime * 0.01;

            renderer.render(scene, camera);
            window.requestAnimationFrame(animate);
        };

        animate();

        // Handle window resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // ===== MUSIC TOGGLE FUNCTIONALITY =====
        const musicToggle = document.getElementById('musicToggle');
        const backgroundMusic = document.getElementById('backgroundMusic');
        let musicPlaying = false;

        if (musicToggle) {
            musicToggle.addEventListener('click', () => {
                if (musicPlaying) {
                    backgroundMusic.pause();
                    musicToggle.innerHTML = '<span class="music-icon">🔇</span>';
                } else {
                    backgroundMusic.play().catch(e => {
                        console.log("Audio play failed:", e);
                    });
                    musicToggle.innerHTML = '<span class="music-icon">🎵</span>';
                }
                musicPlaying = !musicPlaying;

                gsap.to(musicToggle, {
                    rotation: 360,
                    duration: 0.5,
                    ease: "power2.out"
                });
            });
        }

        // ===== CONTACT FORM SUBMISSION =====
        const contactForm = document.querySelector('.contact-form');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                // Success animation
                gsap.to('.submit-btn', {
                    backgroundColor: 'var(--gold)',
                    color: 'var(--bg-dark)',
                    duration: 0.3,
                    onComplete: () => {
                        setTimeout(() => {
                            gsap.to('.submit-btn', {
                                backgroundColor: 'transparent',
                                color: 'var(--gold)',
                                duration: 0.3
                            });
                        }, 1000);
                    }
                });

                contactForm.reset();
                alert('Your message has been sent! I\'ll respond as soon as possible.');
            }
        });