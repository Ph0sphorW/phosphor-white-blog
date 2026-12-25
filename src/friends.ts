interface Friend {
  name: string;
  url: string;
  description: string;
  avatar?: string;
}

export const friends: Friend[] = [
  {
    name: "SL1me's Blog",
    url: 'https://sl1me.lol/',
    description: '史莱姆农场',
    avatar: 'https://api.sl1me.lol/api/v3/objects/avatar/ixnhxd9ohkvzp7hd2g.jpg',
  },
  {
    name: 'Yarinaoshi',
    url: 'https://yarinaoshi.top/',
    description: '冰可乐小站',
    avatar: 'https://yarinaoshi.top/img/avatar.png',
  },
  {
    name: 'amSakayuri',
    url: 'https://blog.amsakayuri.cn/',
    description: '请输入文字。',
    avatar: 'https://avatars.githubusercontent.com/u/138006076?v=4',
  },
  {
    name: 'STE Network',
    url: 'https://lookatthesky.cn/',
    description: '四体八十七的观星点',
    avatar: 'https://avatars.githubusercontent.com/u/104258961?v=4',
  },
  {
    name: 'Polaris Light的小站',
    url: 'https://gldym.github.io/',
    description: '猫猫很可爱',
    avatar: 'https://gldym.github.io/img/icon.png',
  },
];
