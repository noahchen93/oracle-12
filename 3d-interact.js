/**
 * 3D Interaction with Three.js
 */

document.addEventListener('DOMContentLoaded', function() {
    // Setup 3D background
    setupHeaderBackground();
    
    // Setup main 3D demo
    setup3DDemo();
});

function setupHeaderBackground() {
    const container = document.getElementById('3d-background');
    
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);
    
    // Create particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.01,
        color: 0xffffff
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    camera.position.z = 5;
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        particlesMesh.rotation.x += 0.0003;
        particlesMesh.rotation.y += 0.0004;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', function() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    });
}

function setup3DDemo() {
    const container = document.getElementById('3d-container');
    const rotateButton = document.getElementById('rotate-3d');
    const colorButton = document.getElementById('change-color-3d');
    
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    // Create geometry
    const geometry = new THREE.TorusKnotGeometry(1, 0.4, 100, 16);
    const material = new THREE.MeshPhongMaterial({ 
        color: 0x6366f1,
        shininess: 100
    });
    
    const shape = new THREE.Mesh(geometry, material);
    scene.add(shape);
    
    camera.position.z = 5;
    
    // Rotation state
    let autoRotate = false;
    let rotationSpeed = 0.01;
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        if (autoRotate) {
            shape.rotation.x += rotationSpeed;
            shape.rotation.y += rotationSpeed;
        }
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Add interactivity
    if (rotateButton) {
        rotateButton.addEventListener('click', function() {
            autoRotate = !autoRotate;
            
            // Update button text based on state
            const isEnglish = !document.querySelector('.lang-en').classList.contains('hidden');
            rotateButton.textContent = autoRotate 
                ? (isEnglish ? 'Stop' : '停止') 
                : (isEnglish ? 'Rotate' : '旋转');
        });
    }
    
    if (colorButton) {
        colorButton.addEventListener('click', function() {
            // Generate random color
            const color = new THREE.Color(Math.random(), Math.random(), Math.random());
            material.color = color;
        });
    }
    
    // Make interactive with mouse
    let isDragging = false;
    let previousMousePosition = {
        x: 0,
        y: 0
    };
    
    container.addEventListener('mousedown', function(e) {
        isDragging = true;
        
        // Stop auto rotation when user interacts
        autoRotate = false;
        if (rotateButton) {
            const isEnglish = !document.querySelector('.lang-en').classList.contains('hidden');
            rotateButton.textContent = isEnglish ? 'Rotate' : '旋转';
        }
    });
    
    container.addEventListener('mouseup', function() {
        isDragging = false;
    });
    
    container.addEventListener('mousemove', function(e) {
        if (isDragging) {
            const deltaMove = {
                x: e.offsetX - previousMousePosition.x,
                y: e.offsetY - previousMousePosition.y
            };
            
            shape.rotation.y += deltaMove.x * 0.01;
            shape.rotation.x += deltaMove.y * 0.01;
        }
        
        previousMousePosition = {
            x: e.offsetX,
            y: e.offsetY
        };
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    });
}
