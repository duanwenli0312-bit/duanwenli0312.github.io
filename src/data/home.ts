import fastNqsFigure from '../assets/fastnqs.png';
import flashVanFigure from '../assets/flashvan.png';

export type Language = 'en' | 'zh';

const fastNqs = 'https://openreview.net/forum?id=Ck2rJAZTDl';
const flashVan = 'https://arxiv.org/abs/2606.22984';
const universityNews = 'https://news.uestc.edu.cn/info/1005/46894.htm';

export const profile = {
  email: 'duanwenli0312@gmail.com',
  university: { en: 'https://en.uestc.edu.cn/', zh: 'https://www.uestc.edu.cn/' },
};

export const copy = {
  en: {
    name: 'Wenli Duan',
    university: 'University of Electronic Science and Technology of China',
    bio: [
      'I build algorithms and systems that make difficult scientific problems computationally accessible.',
      'I currently use neural quantum states to study quantum many-body systems and generative models to simulate spin glasses. I enjoy tracking down computational bottlenecks, from rethinking sampling algorithms to fusing GPU kernels to get more computation out of every byte moved.',
      'I’m a master’s student at the Institute of Fundamental and Frontier Sciences at UESTC, advised by Prof. Ying Tang.',
    ],
    about: 'About',
    publications: 'Publications',
    news: 'News',
    coFirst: 'Co-first authors',
    viewFigure: 'View full size',
    backToTop: 'Back to top',
    skip: 'Skip to content',
    nav: 'Main navigation',
    portrait: 'Wenli Duan outdoors',
    locale: 'en',
  },
  zh: {
    name: '段雯丽',
    university: '电子科技大学',
    bio: [
      '同样的算力，能不能用来探索更复杂的科学问题？这是我做算法设计和系统优化时一直在思考的问题。',
      '目前，我用神经量子态（NQS）研究量子多体系统，也用生成模型模拟自旋玻璃。在寻找计算瓶颈的过程中，我可能会重新设计采样算法，也可能会考虑融合 GPU 算子，让每一次显存读写都能支撑更多的计算。',
      '我目前在电子科技大学基础与前沿研究院攻读硕士学位，师从汤迎教授。',
    ],
    about: '关于我',
    publications: '研究成果',
    news: '动态',
    coFirst: '共同第一作者',
    viewFigure: '查看大图',
    backToTop: '返回顶部',
    skip: '跳到正文',
    nav: '主导航',
    portrait: '段雯丽的户外生活照',
    locale: 'zh-CN',
  },
};

export const publications = [
  {
    key: 'fastnqs',
    shortTitle: 'FastNQS',
    venue: 'ICLR 2027',
    title: 'Scalable Neural Quantum States with Modern Language Modeling',
    authors: ['Wenli Duan', 'Lu Zhong'],
    coFirst: true,
    illustration: fastNqsFigure,
    illustrationAlt: {
      en: 'FastNQS training workflow, model architecture, and speed benchmarks',
      zh: 'FastNQS 的训练流程、模型架构与加速效果',
    },
    summary: {
      en: 'Rethinking neural quantum states through the lens of modern language modeling.',
      zh: '从现代语言建模出发，重新思考神经网络量子态的设计。',
    },
    paper: { label: 'OpenReview', url: fastNqs },
    pdf: 'https://openreview.net/pdf?id=Ck2rJAZTDl',
  },
  {
    key: 'flashvan',
    shortTitle: 'FlashVAN',
    venue: 'arXiv 2026',
    title: 'Scalable Physics-Inspired Transformers for Spin Glasses',
    authors: ['Lu Zhong', 'Wenli Duan', 'Jing Liu', 'Pan Zhang', 'Ying Tang'],
    coFirst: false,
    illustration: flashVanFigure,
    illustrationAlt: {
      en: 'FlashVAN model architecture, training workflow, and spin-glass simulation benchmarks',
      zh: 'FlashVAN 的模型架构、训练流程与自旋玻璃模拟结果',
    },
    summary: {
      en: 'Scaling up spin-glass simulations with physics-inspired transformers and FlashAttention.',
      zh: '用物理启发的 Transformer 和 FlashAttention 扩大自旋玻璃模拟的规模。',
    },
    paper: { label: 'arXiv', url: flashVan },
    pdf: 'https://arxiv.org/pdf/2606.22984',
  },
];

export const news = [
  {
    date: '2026-12-25',
    href: universityNews,
    text: {
      en: ['UESTC ', 'featured our work on FastNQS', ' following its acceptance at ICLR 2027.'],
      zh: ['FastNQS 被 ICLR 2027 接收，', '电子科技大学报道了这项工作', '。'],
    },
  },
  {
    date: '2026-06-22',
    href: flashVan,
    text: {
      en: ['We posted our ', 'FlashVAN preprint', ' on arXiv.'],
      zh: ['我们在 arXiv 发布了 ', 'FlashVAN 预印本', '。'],
    },
  },
];
