const publicRoot = '../../../../public';
const template = document.querySelector('#san-khau');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const query = new URLSearchParams(location.search);
const inspect = query.has('pose');
const buttonBo = [...document.querySelectorAll('[data-bo]')];
const buttonChao = [...document.querySelectorAll('[data-chao]')];
const sources = {
  'dong-phuc': '/avatar/than/a1.webp',
  'ao-dai': '/avatar/tp/aodai-a1.webp',
};
const headLayers = ['dau', 'long-may', 'toc-truoc'];
const animations = {
  vay: {
    duration: 1460, peak: 370,
    right: [[0, 0], [.25, 130], [.76, 130], [1, 0]],
    forearm: [[0, 0], [.25, 18], [.335, -18], [.42, 18], [.505, -18],
      [.59, 18], [.675, -18], [.76, 18], [1, 0]],
    head: [[0, 0], [.26, 5], [.76, 5], [1, 0]], mouth: [.15, .87],
  },
  gat: {
    duration: 1240, peak: 300,
    nod: [[0, 0], [.24, 20], [.44, -5], [.63, 17], [.83, -3], [1, 0]],
    head: [[0, 0], [.24, -4], [.44, 1], [.63, -3], [.83, 1], [1, 0]],
    eyes: [.12, .84], mouth: [.12, .87],
  },
  reo: {
    duration: 1370, peak: 493,
    torso: [[0, 0], [.14, 22], [.36, -53], [.68, 7], [.8, -9], [1, 0]],
    feet: [[0, 0], [.14, 0], [.36, -53], [.68, 0], [.8, -9], [1, 0]],
    right: [[0, 0], [.14, 15], [.36, 146], [.56, 135], [1, 0]],
    left: [[0, 0], [.14, -15], [.36, -146], [.56, -135], [1, 0]],
    flap: [[0, 0], [.36, -1.7], [.61, 1.3], [1, 0]],
    mouth: [.19, .81],
  },
  nhay: {
    duration: 1210, peak: 520,
    head: [[0, 0], [.43, -8], [.62, -8], [1, 0]], wink: [.26, .72],
  },
  nhun: {
    duration: 1220, peak: 557, low: 280,
    torso: [[0, 0], [.23, 31], [.457, -46], [.7, 8], [1, 0]],
    feet: [[0, 0], [.23, 0], [.457, -46], [.7, 0], [1, 0]],
    right: [[0, 0], [.23, 10], [.457, 23], [.7, 7], [1, 0]],
    left: [[0, 0], [.23, -10], [.457, -23], [.7, -7], [1, 0]],
    flap: [[0, 0], [.27, 1.3], [.52, -1.5], [.76, .6], [1, 0]],
  },
};
let state;
let chosen = Object.hasOwn(sources, query.get('bo')) ? query.get('bo') : 'dong-phuc';
let selection = 0;

function wrapper(parent, origin) {
  const element = document.createElement('div');
  element.className = 'part';
  if (origin) element.style.transformOrigin = `${origin.x / 10.24}% ${origin.y / 18}%`;
  parent.append(element);
  return element;
}

function layer(parent, url, classes) {
  const img = new Image();
  img.alt = '';
  img.className = `pixels ${classes}`;
  img.src = url;
  parent.append(img);
  return img;
}

function makeRig(parent, bo, { diemXoay: pivot, thuTuLop: order }) {
  const root = document.createElement('div');
  root.className = 'rig';
  root.setAttribute('role', 'img');
  root.setAttribute('aria-label', 'Cherry');
  parent.append(root);
  const rig = { root, torso: [], head: [], headY: [], idleLift: [],
    eyes: { open: [], closed: [] }, mouth: {} };
  function movingRoot(key, rise = true) {
    const outer = wrapper(root);
    if (key === 'chan') rig.feet = outer;
    else rig.torso.push(outer);
    const inner = wrapper(outer);
    if (rise) rig.idleLift.push(inner);
    return inner;
  }
  function headRoot() {
    const bob = wrapper(movingRoot('dau'));
    const spin = wrapper(bob, pivot.dau);
    rig.headY.push(bob);
    rig.head.push(spin);
    return spin;
  }
  let face;
  for (const key of order) {
    const headPng = name => `../lop/${name}.png`;
    if (key === 'toc-sau') {
      layer(headRoot(), headPng(key), 'head');
      continue;
    }
    if (headLayers.includes(key) || key === 'mat-mo' || key === 'mieng-cuoi') {
      face ||= headRoot();
      if (key === 'mat-mo') {
        for (const side of ['left', 'right']) {
          rig.eyes.open.push(layer(face, headPng('mat-mo'), `head eye-${side}`));
          rig.eyes.closed.push(layer(face, headPng('mat-nham'), `head eye-${side} closed`));
        }
      } else if (key === 'mieng-cuoi') {
        rig.mouth.open = layer(face, headPng('mieng-mo'), 'head open-mouth');
        rig.mouth.closed = layer(face, headPng(key), 'head');
      } else {
        layer(face, headPng(key), 'head');
      }
      continue;
    }
    const webp = `web/${bo}/${key}.webp`;
    if (key === 'cang-tay-phai') {
      rig.forearm = wrapper(rig.right, pivot['khuyu-phai']);
      layer(rig.forearm, webp, '');
      continue;
    }
    const flesh = movingRoot(key, key === 'tay-phai' || key === 'tay-trai');
    switch (key) {
      case 'minh':
      case 'ta-truoc': {
        const breathing = wrapper(flesh, pivot.hong);
        (rig.breathe ||= []).push(breathing);
        const part = key === 'minh' ? breathing : wrapper(breathing, pivot[key]);
        if (key === 'ta-truoc') rig.flap = part;
        layer(part, webp, '');
        break;
      }
      case 'tay-phai':
      case 'tay-trai': {
        const side = key === 'tay-phai' ? 'right' : 'left';
        rig[side] = wrapper(flesh, pivot[key.replace('tay', 'vai')]);
        layer(rig[side], webp, '');
        break;
      }
      default:
        layer(flesh, webp, '');
    }
  }
  return rig;
}

const turn = value => `rotate(${value}deg)`;
const rise = value => `translateY(${value / 18}%)`;
const stretch = value => `scaleY(${value})`;

function animate(node, values, convert, duration, iterations = 1, easing = 'ease-in-out') {
  return node.animate(values.map(([offset, value]) => ({
    offset, easing, transform: convert(value),
  })), {duration, iterations});
}

function idle() {
  if (inspect || reduced.matches) return;
  const start = document.timeline.currentTime;
  for (const rig of state.rigs) {
    const loops = [
      ...rig.breathe.map(node => [node, [[0, 1], [.5, 1.008], [1, 1]], stretch, 3400]),
      ...rig.idleLift.map(node => [node, [[0, 0], [.5, -2.2], [1, 0]], rise, 3400]),
      ...rig.head.map(node => [node, [[0, 0], [.25, 2], [.75, -2], [1, 0]], turn, 5100]),
      [rig.right, [[0, 0], [.25, 2], [.75, -2], [1, 0]], turn, 3600],
      [rig.left, [[0, 0], [.25, -2], [.75, 2], [1, 0]], turn, 4100],
    ];
    for (const [node, values, convert, duration] of loops) {
      const animation = animate(node, values, convert, duration, Infinity);
      animation.startTime = start;
      state.idle.push(animation);
    }
  }
  scheduleBlink();
}

function opacityPair(open, closed, duration, begin, end, easing = 'linear') {
  const gap = Math.min(.045, (end - begin) / 3);
  const offsets = [0, begin, begin + gap, end - gap, end, 1];
  return [[open, [1, 1, 0, 0, 1, 1]], [closed, [0, 0, 1, 1, 0, 0]]].map(
    ([node, opacity]) => node.animate(offsets.map((offset, i) => ({
      offset, opacity: opacity[i], easing,
    })), {duration})
  );
}

function scheduleBlink() {
  clearTimeout(state.timer);
  state.timer = setTimeout(() => {
    state.blink = state.rigs.flatMap(rig => rig.eyes.open.flatMap((eye, index) =>
      opacityPair(eye, rig.eyes.closed[index], 146, 0, 1)
    ));
    scheduleBlink();
  }, 2000 + Math.random() * 3000);
}

function clearMotion() {
  if (!state) return;
  clearTimeout(state.timer);
  state.greeting?.forEach(action => action.cancel());
  state.blink?.forEach(action => action.cancel());
  state.idle.forEach(action => action.cancel());
  state.idle = [];
  state.blink = null;
  state.greeting = null;
}

function greet(key, frozenAt) {
  if (!state || (!inspect && reduced.matches)) return;
  const pose = animations[key];
  if (!pose) return;
  clearMotion();
  const actions = [];
  for (const rig of state.rigs) {
    const motions = [
      [rig.torso, pose.torso, rise], [[rig.feet], pose.feet, rise],
      [rig.headY, pose.nod, rise], [rig.head, pose.head, turn],
      [[rig.right], pose.right, turn], [[rig.left], pose.left, turn],
      [[rig.forearm], pose.forearm, turn], [[rig.flap], pose.flap, turn],
    ];
    for (const [nodes, stops, convert] of motions) {
      if (!stops) continue;
      for (const target of nodes) {
        if (target) actions.push(animate(target, stops, convert, pose.duration));
      }
    }
    if (pose.mouth) actions.push(...opacityPair(rig.mouth.closed, rig.mouth.open, pose.duration, ...pose.mouth));
    if (pose.eyes) {
      rig.eyes.open.forEach((eye, index) => actions.push(
        ...opacityPair(eye, rig.eyes.closed[index], pose.duration, ...pose.eyes)
      ));
    }
    if (pose.wink) actions.push(...opacityPair(rig.eyes.open[0], rig.eyes.closed[0], pose.duration, ...pose.wink));
  }
  state.greeting = actions;
  if (frozenAt !== undefined) {
    for (const action of actions) {
      action.pause();
      action.currentTime = frozenAt;
    }
  } else {
    const start = document.timeline.currentTime;
    for (const action of actions) action.startTime = start;
    actions[0].onfinish = () => {
      if (state.greeting !== actions) return;
      state.greeting = null;
      idle();
    };
  }
}

function stage(canh, caption) {
  const figure = document.importNode(template.content.firstElementChild, true);
  const scene = figure.querySelector('.sk');
  scene.style.backgroundImage = `url(${publicRoot}/san-khau/${canh}.webp)`;
  const rim = new Image();
  rim.className = 'sk-mep';
  rim.alt = '';
  rim.src = `${publicRoot}/san-khau/mep.webp`;
  scene.append(rim);
  figure.querySelector('figcaption').textContent = caption;
  return figure;
}

async function show(bo, specs) {
  const request = ++selection;
  const pending = [];
  const rigs = [];
  buttonBo.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.bo === bo)));
  for (const pair of document.querySelectorAll('[data-canh]')) {
    const moving = stage(pair.dataset.canh, 'Hoạt ảnh');
    const still = stage(pair.dataset.canh, 'Ảnh tĩnh');
    rigs.push(makeRig(moving.querySelector('.sk-nv'), bo, specs[bo]));
    const image = new Image();
    image.src = publicRoot + sources[bo];
    image.alt = 'Cherry trong app';
    still.querySelector('.sk-nv').append(image);
    pending.push({ pair, moving, still });
  }
  try {
    const images = pending.flatMap(({ moving, still }) => [...moving.querySelectorAll('img'), ...still.querySelectorAll('img')]);
    await Promise.all(images.map(async image => {
      try {
        await image.decode();
      } catch (cause) {
        throw new Error(image.src, { cause });
      }
    }));
    if (request !== selection) return;
  } catch (error) {
    if (request !== selection) return;
    document.querySelector('#loi').hidden = false;
    throw error;
  }
  clearMotion();
  document.querySelector('#loi').hidden = true;
  state = { rigs, idle: [] };
  for (const { pair, moving, still } of pending) pair.replaceChildren(moving, still);
  document.body.dataset.bo = bo;
  if (inspect) {
    const key = query.get('pose');
    const pose = animations[key];
    if (pose) {
      const time = query.has('ms') ? Number(query.get('ms')) : (query.has('low') ? pose.low : pose.peak);
      greet(key, Math.max(0, Math.min(pose.duration - 1, time)));
    }
    const outfit = buttonBo.find(button => button.dataset.bo === bo);
    const greeting = buttonChao.find(button => button.dataset.chao === key);
    document.querySelector('h1').textContent = [outfit, greeting].filter(Boolean).map(button => button.textContent).join(' · ');
  } else {
    idle();
  }
}

function updateReduced() {
  buttonChao.forEach(button => { button.disabled = reduced.matches; });
  if (!state || inspect) return;
  clearMotion();
  idle();
}

async function init() {
  if (inspect) document.body.classList.add('inspect');
  const response = await fetch('lop/khop.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { bo: specs } = await response.json();
  for (const button of buttonBo) button.addEventListener('click', () => {
    chosen = button.dataset.bo;
    show(chosen, specs).catch(console.error);
  });
  for (const button of buttonChao) button.addEventListener('click', () => greet(button.dataset.chao));
  reduced.addEventListener('change', updateReduced);
  updateReduced();
  await show(chosen, specs);
}

init().catch(error => {
  document.querySelector('#loi').hidden = false;
  console.error(error);
});
