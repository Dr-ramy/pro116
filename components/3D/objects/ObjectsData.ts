'use client';

export const Objects = [
    {
    id: 'babyscale',
    url: '/models/babyscale.glb',
    name: 'babyscale',
    position: [-5.5, 5, -9] as [number, number, number],
    rotation: [0, Math.PI / 2, 0] as [number, number, number],
    scale: .7,
    tdistance: 10,
    animations: ['idle', 'hands', 'sleep','onearm','sit','legs'],
    defaultAnimation: 'sleep',
    animationtype: 1,
    visible: true,
    isHeld:false,
    holdOffset: [0, -2, -3] as [number, number, number], // أمام اللاعب قليلاً
    onClickAction: () => {
      console.log('Baby clicked!');
    },
  },
  {
    id: 'baby',
    url: '/models/baby.glb',
    name: 'baby',
    position: [-2.5, 5, -5] as [number, number, number],
    rotation: [0, Math.PI / 2, 0] as [number, number, number],
    scale: .7,
    tdistance: 7,
    animations: ['idle', 'hands', 'sleep','onearm','sit','legs'],
    defaultAnimation: 'sleep',
    animationtype: 1,
    visible: true,
    isHeld:false,
    holdOffset: [0, -2, -3] as [number, number, number], // أمام اللاعب قليلاً
    onClickAction: () => {
      console.log('Baby clicked!');
    },
  },
   {
    id: 'mother',
    url: '/models/mother.glb',
    name: 'mother',
    position: [-6, 0, -11] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: 3,
    tdistance: 7,
    animations: ['idle', 'talk'],
    defaultAnimation: 'talk',
    animationtype: 0,
    visible: true,
    isHeld:false,
    holdOffset: [0, -2, -3] as [number, number, number], // أمام اللاعب قليلاً
    onClickAction: () => {
      console.log('Baby clicked!');
    },
  },
     {
    id: 'woman',
    url: '/models/woman.glb',
    name: 'woman',
    position: [11, 0, -11] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: 3,
    tdistance: 7,
    animations: ['idle', 'talk'],
    defaultAnimation: 'talk',
    animationtype: 0,
    visible: true,
    isHeld:false,
    holdOffset: [0, -2, -3] as [number, number, number], // أمام اللاعب قليلاً
    onClickAction: () => {
      console.log('woman clicked!');
    },
  },   {
    id: 'child',
    url: '/models/child.glb',
    name: 'child',
    position: [9, 0, -11] as [number, number, number],
    //position: [30, 1, -6] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: .07,
    tdistance: 12,
    animations: ['off', 'wear'],
    defaultAnimation: 'wear',
    animationtype: 0,
    visible: true,
    isHeld:false,
    holdOffset: [0, -2, -3] as [number, number, number], // أمام اللاعب قليلاً
    onClickAction: () => {
      console.log('child clicked!');
    },
  },
  {
    id: 'spray',
    url: '/models/spray.glb',
    name: 'spray',
    position: [100, 100, 100] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    scale: .2,
    tdistance: 4,
    animations: ['idle','play'],
    defaultAnimation: 'idle',
    animationtype: 0,
    visible: true,
    isHeld:false,
    holdOffset: [3.5, -2.5, -4.5] as [number, number, number], // أعلى وأبعد للشخصيات الكبيرة
    onClickAction: () => {
      console.log('spray clicked!');
    },
  },
  {
    id: 'cotton',
    url: '/models/cotton.glb',
    name: 'cotton',
    position: [100, 100, 100] as [number, number, number],
    rotation: [0, Math.PI/2, 0] as [number, number, number],
    scale: .2,
    tdistance: 4,
    animations: ['idle','play'],
    defaultAnimation: 'idle',
    animationtype: 0,
    visible: true,
    isHeld:false,
    holdOffset: [3.5, -2.3, -5.5] as [number, number, number], // أعلى وأبعد للشخصيات الكبيرة
    onClickAction: () => {
      console.log('cotton clicked!');
    },
  },
  {
    id: 'tap',
    url: '/models/tap.glb',
    name: 'tap',
    position: [1, 4.9, -3.9] as [number, number, number],
    rotation: [0, 0, 0] as [number, number, number],
    //position: [-1.5, 5.5, -4] as [number, number, number],
   // rotation: [Math.PI/2, Math.PI, 0] as [number, number, number],
    scale: .6,
    tdistance: 4,
    animations: ['idle'],
    defaultAnimation: 'idle',
    animationtype: 0,
    visible: true,
    isHeld:false,
    holdOffset: [0, -1, -6.5] as [number, number, number], // أعلى وأبعد للمقياس الكبير
    onClickAction: () => {
      console.log('tap clicked!');
    },
  },
  {
    id: 'pen',
    url: '/models/pen.glb',
    name: 'pen',
    position: [100, 100, 100] as [number, number, number],
    rotation: [0, Math.PI, Math.PI] as [number, number, number],
   // rotation: [Math.PI, 0, 0] as [number, number, number],
    scale: 2,
    tdistance: 2,
    animations: ['idle'],
    defaultAnimation: 'idle',
    animationtype: 0,
    visible: true,
    isHeld:true,
    holdOffset: [3.5, -1, -5] as [number, number, number], // أعلى وأبعد للشخصيات الكبيرة
    onClickAction: () => { 
      console.log('Pen clicked!'); 
    },
  },
    {
    id: 'scale',
    url: '/models/scale.glb',
    name: 'scale',
    position: [1, 5, -6] as [number, number, number],
    rotation: [0,0, 0] as [number, number, number],
   // rotation: [Math.PI, 0, 0] as [number, number, number],
    scale: 2,
    tdistance: 1,
    animations: ['off','on','weight'],
    defaultAnimation: 'off',
    animationtype: 0,
    visible: true,
    isHeld:true,
    holdOffset: [1, -1, -6.5] as [number, number, number], // بجانب اللاعب للأدوات الصغيرة
    onClickAction: () => { 
      console.log('scale clicked!'); 
    },
    },
        {
    id: 'scale2',
    url: '/models/scale2.glb',
    name: 'scale2',
    position: [1, 5, -6] as [number, number, number],
    rotation: [0,0, 0] as [number, number, number],
   // rotation: [Math.PI, 0, 0] as [number, number, number],
    scale: 1,
    tdistance: 1,
    animations: ['off','on','weight'],
    defaultAnimation: 'off',
    animationtype: 0,
    visible: true,
    isHeld:true,
    holdOffset: [1, -1, -6.5] as [number, number, number], // بجانب اللاعب للأدوات الصغيرة
    onClickAction: () => { 
      console.log('scale2 clicked!'); 
    },
    },
        {
    id: 'height',
    url: '/models/height.glb',
    name: 'height',
    position: [30, 0, -6] as [number, number, number],
    rotation: [0,Math.PI/2, 0] as [number, number, number],
   // rotation: [Math.PI, 0, 0] as [number, number, number],
    scale: .09,
    tdistance: 10,
    animations: ['off','on',],
    defaultAnimation: 'off',
    animationtype: 0,
    visible: true,
    isHeld:true,
    holdOffset: [1, -1, -6.5] as [number, number, number], // بجانب اللاعب للأدوات الصغيرة
    onClickAction: () => { 
      console.log('height clicked!'); 
    },
    },
        {
    id: 'gloves',
    url: '/models/gloves.glb',
    name: 'gloves',
    position: [100, 100, 100] as [number, number, number],
    rotation: [0,0, 0] as [number, number, number],
   // rotation: [0, 0, 0] as [number, number, number],
    scale: 1,
    tdistance: 2,
    animations: ['idle'],
    defaultAnimation: 'idle',
    animationtype: 0,
    visible: true,
    isHeld:true,
    holdOffset: [0, -1, -2] as [number, number, number], // بجانب اللاعب للأدوات الصغيرة
    onClickAction: () => { 
      console.log('gloves clicked!'); 
    },
    },

];