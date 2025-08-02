import * as THREE from "three";
const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setClearColor('#eeeeee')
document.body.appendChild(renderer.domElement);
//カメラをオブジェクトの子にしてオブジェクトを回転させる
const cameraPole = new THREE.Object3D();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 4;
scene.add(cameraPole);
cameraPole.add(camera);
//ライト
const directionalLight = new THREE.DirectionalLight(0xffffff);
//カメラにライトを追加してライトも動くようにする
camera.add(directionalLight);
//cubeをランダムに配置
const cubeList = [];
for (let i = 0; i < 30; i++) {
  const cubeGeometry = new THREE.BoxGeometry(0.3, 0.3, 0.3);
  const material = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const mesh = new THREE.Mesh(cubeGeometry, material);
  mesh.position.set(rand(-3, 3), rand(-3, 3), rand(-3, 3));
  mesh.rotation.set(rand(Math.PI), rand(Math.PI), 0 );
  scene.add(mesh);
  cubeList.push(mesh);
}
//マウス座標を正規化して管理
const mousePosition = new THREE.Vector2();
let color
window.addEventListener('pointermove', function (e) {
  mousePosition.x = (e.clientX / window.innerWidth) * 2 - 1;
  mousePosition.y = -(e.clientY / window.innerHeight) * 2 + 1;
  color = randomColor()
});
const rayCaster = new THREE.Raycaster();

onResize();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", onResize);
function animate() {
  //カメラがシーンの周りを動きく
  cameraPole.rotation.y += 0.005
  //rayCaster
  rayCaster.setFromCamera(mousePosition, camera);
  const intersects = rayCaster.intersectObjects(cubeList);
  cubeList.forEach((cube) => {  
    if (intersects.length > 0 && cube === intersects[0].object) {
      cube.material.color.set(color);
    } else {
      cube.material.color.set(0xffffff);
    }
  });
  renderer.render(scene, camera);
}

function onResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
//ランダム
function rand(min, max) {
  if (max === undefined) {
    max = min;
    min = 0;
  }
  return min + (max - min) * Math.random();
}
function randomColor() {
  return `hsl(${rand(360) | 0}, ${rand(50, 100) | 0}%, 50%)`;
}
