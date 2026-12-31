

import * as THREE from 'three';

import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

// ===================================

// ===================================

 // ===================================
 // REALISTIC 3D SPORTS CAR
 // ===================================

const heroContainer = document.getElementById('canvas-container');

if (heroContainer) {

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x15152a);

    const camera = new THREE.PerspectiveCamera(
        45,
        heroContainer.clientWidth / heroContainer.clientHeight,
        0.1,
        100
    );

    camera.position.set(5, 3.2, 7);
    camera.lookAt(0, 0.7, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(heroContainer.clientWidth, heroContainer.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    heroContainer.appendChild(renderer.domElement);

    const car = new THREE.Group();

    // Materials
    const purplePaint = new THREE.MeshStandardMaterial({
        color: 0x7028d9,
        metalness: 0.85,
        roughness: 0.2
    });

    const black = new THREE.MeshStandardMaterial({
        color: 0x080a10,
        metalness: 0.4,
        roughness: 0.3
    });

    const glass = new THREE.MeshPhysicalMaterial({
        color: 0x172c45,
        metalness: 0.3,
        roughness: 0.12,
        transparent: true,
        opacity: 0.85
    });

    const chrome = new THREE.MeshStandardMaterial({
        color: 0xbfc5d2,
        metalness: 0.95,
        roughness: 0.18
    });

    // Helper function
    function addPart(geometry, material, x, y, z, parent = car) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    // Main body
    addPart(
        new THREE.BoxGeometry(2, 0.48, 4.1),
        purplePaint, 0, 0.65, 0
    );

    // Front hood
    addPart(
        new THREE.BoxGeometry(1.9, 0.22, 1.35),
        purplePaint, 0, 0.91, 1.25
    );

    // Rear section
    addPart(
        new THREE.BoxGeometry(1.9, 0.25, 0.9),
        purplePaint, 0, 0.88, -1.55
    );

    // Roof
    addPart(
        new THREE.BoxGeometry(1.5, 0.12, 1.65),
        purplePaint, 0, 1.55, -0.15
    );

    // Cabin
    addPart(
        new THREE.BoxGeometry(1.55, 0.65, 1.9),
        glass, 0, 1.2, -0.15
    );

    // Side windows
    for (const side of [-1, 1]) {

        addPart(
            new THREE.BoxGeometry(0.04, 0.42, 0.75),
            glass, side * 0.79, 1.25, 0.32
        );

        addPart(
            new THREE.BoxGeometry(0.04, 0.42, 0.72),
            glass, side * 0.79, 1.25, -0.55
        );

        // Side mirrors
        addPart(
            new THREE.BoxGeometry(0.22, 0.12, 0.22),
            purplePaint, side * 1.05, 1.05, 0.65
        );

        // Side skirts
        addPart(
            new THREE.BoxGeometry(0.12, 0.12, 2.5),
            black, side * 0.96, 0.42, 0
        );
    }

    // Windshield
    const windshield = addPart(
        new THREE.BoxGeometry(1.45, 0.06, 0.85),
        glass, 0, 1.25, 0.78
    );
    windshield.rotation.x = -0.45;

    // Rear windshield
    const rearGlass = addPart(
        new THREE.BoxGeometry(1.4, 0.06, 0.7),
        glass, 0, 1.27, -1.0
    );
    rearGlass.rotation.x = 0.4;

    // Wheels with alloy rims
    const tireMaterial = new THREE.MeshStandardMaterial({
        color: 0x101014,
        roughness: 0.85
    });

    const wheelPositions = [
        [-1, 0.48, 1.25],
        [1, 0.48, 1.25],
        [-1, 0.48, -1.25],
        [1, 0.48, -1.25]
    ];

    wheelPositions.forEach(([x, y, z]) => {

        const wheelGroup = new THREE.Group();
        wheelGroup.position.set(x, y, z);
        car.add(wheelGroup);

        const tire = new THREE.Mesh(
            new THREE.CylinderGeometry(0.43, 0.43, 0.27, 40),
            tireMaterial
        );
        tire.rotation.z = Math.PI / 2;
        wheelGroup.add(tire);

        const rim = new THREE.Mesh(
            new THREE.CylinderGeometry(0.25, 0.25, 0.29, 32),
            chrome
        );
        rim.rotation.z = Math.PI / 2;
        wheelGroup.add(rim);

        // Wheel hub
        const hub = new THREE.Mesh(
            new THREE.CylinderGeometry(0.09, 0.09, 0.31, 24),
            black
        );
        hub.rotation.z = Math.PI / 2;
        wheelGroup.add(hub);

        // Alloy spokes
        for (let i = 0; i < 5; i++) {
            const spoke = new THREE.Mesh(
                new THREE.BoxGeometry(0.035, 0.34, 0.07),
                chrome
            );

            spoke.position.x = x > 0 ? 0.16 : -0.16;
            spoke.rotation.x = i * Math.PI / 5;
            wheelGroup.add(spoke);
        }
    });

    // Front headlights
    for (const x of [-0.68, 0.68]) {
        const headlight = addPart(
            new THREE.BoxGeometry(0.48, 0.12, 0.08),
            new THREE.MeshStandardMaterial({
                color: 0xeaf6ff,
                emissive: 0x8acbff,
                emissiveIntensity: 1.5
            }),
            x, 0.83, 2.06
        );
    }

    // Front grille
    addPart(
        new THREE.BoxGeometry(0.85, 0.18, 0.06),
        black, 0, 0.53, 2.08
    );

    // Front bumper
    addPart(
        new THREE.BoxGeometry(2.05, 0.16, 0.18),
        black, 0, 0.42, 2.05
    );

    // Rear lights
    for (const x of [-0.7, 0.7]) {
        addPart(
            new THREE.BoxGeometry(0.5, 0.12, 0.07),
            new THREE.MeshStandardMaterial({
                color: 0xff2222,
                emissive: 0xaa0000,
                emissiveIntensity: 1
            }),
            x, 0.82, -2.06
        );
    }

    // Rear spoiler
    addPart(
        new THREE.BoxGeometry(1.8, 0.1, 0.28),
        black, 0, 1.2, -1.85
    );

    for (const x of [-0.65, 0.65]) {
        addPart(
            new THREE.BoxGeometry(0.08, 0.32, 0.08),
            chrome, x, 1.02, -1.85
        );
    }

    // Exhaust pipes
    for (const x of [-0.55, 0.55]) {
        const exhaust = addPart(
            new THREE.CylinderGeometry(0.09, 0.09, 0.16, 20),
            chrome, x, 0.48, -2.12
        );
        exhaust.rotation.x = Math.PI / 2;
    }

    scene.add(car);

    // Studio lighting
    const mainLight = new THREE.DirectionalLight(0xffffff, 3);
    mainLight.position.set(4, 6, 5);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const purpleLight = new THREE.PointLight(0x923cff, 30);
    purpleLight.position.set(-4, 2, -3);
    scene.add(purpleLight);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    // Animation
    function animateHero() {
        requestAnimationFrame(animateHero);

        car.rotation.y += 0.004;

        renderer.render(scene, camera);
    }

    animateHero();

    // Responsive
    window.addEventListener('resize', () => {
        const width = heroContainer.clientWidth;
        const height = heroContainer.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}


    // Responsive
    window.addEventListener('resize', () => {

        const width = heroContainer.clientWidth;
        const height = heroContainer.clientHeight;

        if (!width || !height) return;

        heroCamera.aspect = width / height;
        heroCamera.updateProjectionMatrix();

        heroRenderer.setSize(width, height);
    });



// ===================================
// 2. 3D EDITOR SETUP
// ===================================

const editorContainer = document.getElementById('editor-container');

const editorScene = new THREE.Scene();
editorScene.background = new THREE.Color(0x15152a);

const editorCamera = new THREE.PerspectiveCamera(
    60,
    1,
    0.1,
    100
);

editorCamera.position.set(0, 2, 7);
editorCamera.lookAt(0, 0, 0);

const editorRenderer = new THREE.WebGLRenderer({
    antialias: true
});

editorRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
editorContainer.appendChild(editorRenderer.domElement);

// Lights
const editorLight = new THREE.DirectionalLight(0xffffff, 3);
editorLight.position.set(4, 5, 5);
editorScene.add(editorLight);

editorScene.add(new THREE.AmbientLight(0xffffff, 1));

// Ground grid
const grid = new THREE.GridHelper(10, 10, 0x8b5cf6, 0x343450);
editorScene.add(grid);

// ===================================
// 3. OBJECT CREATION
// ===================================

let selectedObject = null;
let selectionHelper = null;
let objectCount = 0;

function addObject(type) {

    let geometry;

    if (type === 'cube') {
        geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    }

    else if (type === 'sphere') {
        geometry = new THREE.SphereGeometry(0.9, 32, 32);
    }

    else if (type === 'cylinder') {
        geometry = new THREE.CylinderGeometry(0.7, 0.7, 1.5, 32);
    }

    else if (type === 'cone') {
        geometry = new THREE.ConeGeometry(0.9, 1.8, 32);
    }

    const material = new THREE.MeshStandardMaterial({
        color: document.getElementById('object-color').value,
        metalness: 0.3,
        roughness: 0.4
    });

    const object = new THREE.Mesh(geometry, material);

    object.position.set(
        (objectCount % 3 - 1) * 1.8,
        0.8,
        -Math.floor(objectCount / 3) * 1.8
    );

    object.userData.isDesignObject = true;

    editorScene.add(object);

    selectedObject = object;
    objectCount++;

    console.log(type + ' added');
}

// Make function available to HTML buttons
window.addObject = addObject;

// ===================================
// 4. CHANGE OBJECT COLOR
// ===================================

window.changeColor = function (color) {

    if (selectedObject) {
        selectedObject.material.color.set(color);
    } else {
        alert('Please select an object first!');
    }

};

// ===================================
// 5. DELETE OBJECT
// ===================================

window.deleteObject = function () {

    if (selectedObject) {

        editorScene.remove(selectedObject);

        selectedObject.geometry.dispose();
        selectedObject.material.dispose();

        selectedObject = null;

    } else {
        alert('Please select an object first!');
    }

};

// ===================================
// 6. SELECT OBJECT USING MOUSE
// ===================================

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

editorRenderer.domElement.addEventListener('click', function (event) {

    const rect = editorRenderer.domElement.getBoundingClientRect();

    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, editorCamera);

    const objects = editorScene.children.filter(
        item => item.userData.isDesignObject
    );

    const hits = raycaster.intersectObjects(objects);

    if (hits.length > 0) {
        selectedObject = hits[0].object;
        function updateSelectedName() {
    const display = document.getElementById("selected-name");

    if (display) {
        display.textContent = selectedObject
            ? selectedObject.userData.objectType || "3D Object"
            : "None";
    }
}
        console.log('Object selected');
    } else {
        selectedObject = null;
    }

});

// ===================================
// 7. ROTATE SELECTED OBJECT
// ===================================

let isDragging = false;
let previousX = 0;
let previousY = 0;

editorRenderer.domElement.addEventListener('pointerdown', function (event) {

    isDragging = true;
    previousX = event.clientX;
    previousY = event.clientY;

});

editorRenderer.domElement.addEventListener('pointermove', function (event) {

    if (!isDragging || !selectedObject) return;

    const moveX = event.clientX - previousX;
    const moveY = event.clientY - previousY;

    selectedObject.rotation.y += moveX * 0.01;
    selectedObject.rotation.x += moveY * 0.01;

    previousX = event.clientX;
    previousY = event.clientY;

});

window.addEventListener('pointerup', function () {
    isDragging = false;
});

// ===================================
// 8. START DESIGNING BUTTON
// ===================================

window.startDesigning = function () {

    document.getElementById('workspace').scrollIntoView({
        behavior: 'smooth'
    });

};

// ===================================
// 9. IMAGE UPLOAD BUTTON
// ===================================

window.uploadImage = function () {

    document.getElementById('image-upload').click();

};

document.getElementById('image-upload').addEventListener(
    'change',
    function (event) {

        const file = event.target.files[0];

        if (file) {
            alert('Reference image selected: ' + file.name);
        }

    }
);

// ===================================
// 10. RESPONSIVE EDITOR
// ===================================

function resizeEditor() {

    const width = editorContainer.clientWidth;
    const height = editorContainer.clientHeight;

    if (width === 0 || height === 0) return;

    editorCamera.aspect = width / height;
    editorCamera.updateProjectionMatrix();

    editorRenderer.setSize(width, height);

}

const resizeObserver = new ResizeObserver(resizeEditor);
resizeObserver.observe(editorContainer);

resizeEditor();

// ===================================
// 11. ANIMATION
// ===================================

function animateEditor() {

    requestAnimationFrame(animateEditor);

    // Remove old highlight
    if (selectionHelper) {
        editorScene.remove(selectionHelper);
        selectionHelper.geometry.dispose();
        selectionHelper.material.dispose();
        selectionHelper = null;
    }

    // Highlight selected object
    if (selectedObject) {
        selectionHelper = new THREE.BoxHelper(
            selectedObject,
            0xa78bfa
        );

        editorScene.add(selectionHelper);
    }

    editorRenderer.render(editorScene, editorCamera);
    updateObjectCount();
}

animateEditor();
// ===================================
// 12. MOVE OBJECT
// ===================================

window.moveObject = function (direction) {

    if (!selectedObject) {
        alert("Please select an object first!");
        return;
    }

    const distance = 0.5;

    if (direction === "left") {
        selectedObject.position.x -= distance;
    }

    else if (direction === "right") {
        selectedObject.position.x += distance;
    }

    else if (direction === "up") {
        selectedObject.position.y += distance;
    }

    else if (direction === "down") {
        selectedObject.position.y -= distance;
    }
};

// ===================================
// 13. SCALE OBJECT
// ===================================

window.scaleObject = function (amount) {

    if (!selectedObject) {
        alert("Please select an object first!");
        return;
    }

    selectedObject.scale.multiplyScalar(amount);

};

// ===================================
// 14. DUPLICATE OBJECT
// ===================================

window.duplicateObject = function () {

    if (!selectedObject) {
        alert("Please select an object first!");
        return;
    }

    const newObject = selectedObject.clone();

    newObject.material = selectedObject.material.clone();

    newObject.position.x += 1.5;

    newObject.userData.isDesignObject = true;
object.userData.objectType = type;
updateSelectedName();
    editorScene.add(newObject);

    selectedObject = newObject;

};

// ===================================
// 15. SAVE PROJECT
// ===================================

window.saveProject = function () {

    const projectData = editorScene.toJSON();

    const file = new Blob(
        [JSON.stringify(projectData, null, 2)],
        { type: 'application/json' }
    );

    const link = document.createElement('a');

    link.href = URL.createObjectURL(file);
    link.download = 'my-3d-project.json';

    link.click();

    URL.revokeObjectURL(link.href);

    alert('Project saved successfully!');
};


// ===================================
// 16. EXPORT 3D MODEL
// ===================================

window.exportModel = function () {

    const designGroup = new THREE.Group();

    editorScene.children.forEach(object => {

        if (object.userData.isDesignObject) {
            designGroup.add(object.clone());
        }

    });

    if (designGroup.children.length === 0) {
        alert('Please create a 3D object first!');
        return;
    }

    const exporter = new GLTFExporter();

    exporter.parse(
        designGroup,

        function (result) {

            const blob = new Blob(
                [result],
                { type: 'model/gltf-binary' }
            );

            const link = document.createElement('a');

            link.href = URL.createObjectURL(blob);
            link.download = 'my-3d-model.glb';

            link.click();

            URL.revokeObjectURL(link.href);

            alert('3D Model exported successfully!');

        },

        function (error) {
            console.error(error);
            alert('Export failed!');
        },

        { binary: true }
    );

};

// ===================================
// 17. LOAD PROJECT
// ===================================

window.loadProject = function () {

    document.getElementById('project-file').click();

};


// ===================================
// 18. HANDLE PROJECT FILE
// ===================================

window.handleProjectFile = function (event) {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        try {

            const projectData = JSON.parse(e.target.result);

            const loader = new THREE.ObjectLoader();

            const loadedScene = loader.parse(projectData);

            // Remove existing design objects
            for (
                let i = editorScene.children.length - 1;
                i >= 0;
                i--
            ) {

                const object = editorScene.children[i];

                if (object.userData.isDesignObject) {
                    editorScene.remove(object);
                }

            }

            // Add saved design objects
            loadedScene.children.forEach(object => {

                if (object.userData.isDesignObject) {
                    editorScene.add(object);
                }

            });

            selectedObject = null;

            alert('Project loaded successfully!');

        } catch (error) {

            console.error(error);

            alert('Unable to load this project file!');

        }

    };

    reader.readAsText(file);

    event.target.value = '';

};

// ===================================
// 19. UPLOAD REFERENCE IMAGE
// ===================================

window.uploadImage = function () {

    document.getElementById('image-upload').click();

};


// ===================================
// 20. DISPLAY REFERENCE IMAGE
// ===================================

const imageInput = document.getElementById('image-upload');

imageInput.addEventListener('change', function (event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please select an image file!');
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {

        const editor = document.getElementById('editor-container');

        let referenceImage = document.getElementById('reference-image');

        if (!referenceImage) {

            referenceImage = document.createElement('img');

            referenceImage.id = 'reference-image';

            editor.appendChild(referenceImage);

        }

        referenceImage.src = e.target.result;

        referenceImage.style.display = 'block';

    };

    reader.readAsDataURL(file);

});

window.rotateObjectX = function () {
    if (selectedObject) {
        selectedObject.rotation.x += Math.PI / 12;
    }
};

window.rotateObjectY = function () {
    if (selectedObject) {
        selectedObject.rotation.y += Math.PI / 12;
    }
};

window.rotateObjectZ = function () {
    if (selectedObject) {
        selectedObject.rotation.z += Math.PI / 12;
    }
};

window.resetRotation = function () {
    if (selectedObject) {
        selectedObject.rotation.set(0, 0, 0);
    }
};

// ===================================
// 21. FINAL EDITOR TOOLS
// ===================================

// Update object count
function updateObjectCount() {
    const count = editorScene.children.filter(
        object => object.userData.isDesignObject
    ).length;

    const countDisplay = document.getElementById('object-count');

    if (countDisplay) {
        countDisplay.textContent = count;
    }
}

// Reset camera view
window.resetView = function () {
    editorCamera.position.set(0, 2, 7);
    editorCamera.lookAt(0, 0, 0);
};

// Clear all design objects
window.clearAllObjects = function () {

    const objects = editorScene.children.filter(
        object => object.userData.isDesignObject
    );

    if (objects.length === 0) {
        alert("No objects to clear!");
        return;
    }

    if (!confirm("Are you sure you want to clear all objects?")) {
        return;
    }

    objects.forEach(object => {
        editorScene.remove(object);
        object.geometry.dispose();

        if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
        } else {
            object.material.dispose();
        }
    });

    selectedObject = null;
    let selectionHelper = null;
    updateObjectCount();
};

// Help information
window.showHelp = function () {
    alert(
        "3D STUDIO - HELP\n\n" +
        "1. Add Objects: Create 3D shapes.\n" +
        "2. Select: Click an object.\n" +
        "3. Rotate: Drag the selected object.\n" +
        "4. Move: Use movement buttons.\n" +
        "5. Scale: Increase or decrease size.\n" +
        "6. Duplicate: Create a copy.\n" +
        "7. Delete: Remove selected object.\n" +
        "8. Reset View: Reset camera position.\n" +
        "9. Clear All: Remove all objects."
    );
};
function updateSelectedName() {
    const display = document.getElementById("selected-name");

    if (display) {
        display.textContent = selectedObject
            ? selectedObject.userData.objectType || "3D Object"
            : "None";
    }
}