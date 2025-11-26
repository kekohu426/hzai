
import { Word, LevelConfig, LevelId } from './types';

export const LEVELS: Record<string, LevelConfig> = {
  '1': {
    id: '1',
    name: '初级 (Level 1)',
    description: '基础名词和简单动作，适合刚开始练习的孩子。',
    words: {
      nouns: [
        { text: '苹果', pinyin: 'píng guǒ' },
        { text: '小狗', pinyin: 'xiǎo gǒu' },
        { text: '书包', pinyin: 'shū bāo' },
        { text: '大树', pinyin: 'dà shù' },
        { text: '汽车', pinyin: 'qì chē' },
        { text: '猫咪', pinyin: 'māo mī' },
        { text: '桌子', pinyin: 'zhuō zi' },
        { text: '椅子', pinyin: 'yǐ zi' },
        { text: '牛奶', pinyin: 'niú nǎi' },
        { text: '太阳', pinyin: 'tài yáng' }
      ],
      verbs: [
        { text: '吃', pinyin: 'chī' },
        { text: '跑', pinyin: 'pǎo' },
        { text: '看', pinyin: 'kàn' },
        { text: '拿', pinyin: 'ná' },
        { text: '坐', pinyin: 'zuò' },
        { text: '喝', pinyin: 'hē' },
        { text: '笑', pinyin: 'xiào' },
        { text: '走', pinyin: 'zǒu' },
        { text: '听', pinyin: 'tīng' },
        { text: '玩', pinyin: 'wán' }
      ],
      adjectives: [
        { text: '红色的', pinyin: 'hóng sè de' },
        { text: '大的', pinyin: 'dà de' },
        { text: '小的', pinyin: 'xiǎo de' },
        { text: '快乐的', pinyin: 'kuài lè de' },
        { text: '好吃的', pinyin: 'hǎo chī de' },
        { text: '高的', pinyin: 'gāo de' },
        { text: '新的', pinyin: 'xīn de' },
        { text: '热的', pinyin: 'rè de' }
      ]
    }
  },
  '2': {
    id: '2',
    name: '中级 (Level 2)',
    description: '丰富的场景和形容词，练习更完整的句子。',
    words: {
      nouns: [
        { text: '花园', pinyin: 'huā yuán' },
        { text: '老师', pinyin: 'lǎo shī' },
        { text: '朋友', pinyin: 'péng yǒu' },
        { text: '彩虹', pinyin: 'cǎi hóng' },
        { text: '气球', pinyin: 'qì qiú' },
        { text: '蝴蝶', pinyin: 'hú dié' },
        { text: '大海', pinyin: 'dà hǎi' },
        { text: '冰淇淋', pinyin: 'bīng qí lín' },
        { text: '飞机', pinyin: 'fēi jī' },
        { text: '公园', pinyin: 'gōng yuán' }
      ],
      verbs: [
        { text: '寻找', pinyin: 'xún zhǎo' },
        { text: '喜欢', pinyin: 'xǐ huan' },
        { text: '看见', pinyin: 'kàn jiàn' },
        { text: '飞翔', pinyin: 'fēi xiáng' },
        { text: '画画', pinyin: 'huà huà' },
        { text: '帮助', pinyin: 'bāng zhù' },
        { text: '追逐', pinyin: 'zhuī zhú' },
        { text: '分享', pinyin: 'fēn xiǎng' },
        { text: '种植', pinyin: 'zhòng zhí' },
        { text: '拥抱', pinyin: 'yōng bào' }
      ],
      adjectives: [
        { text: '美丽的', pinyin: 'měi lì de' },
        { text: '神奇的', pinyin: 'shén qí de' },
        { text: '温暖的', pinyin: 'wēn nuǎn de' },
        { text: '快速的', pinyin: 'kuài sù de' },
        { text: '可爱的', pinyin: 'kě ài de' },
        { text: '聪明的', pinyin: 'cōng míng de' },
        { text: '勇敢的', pinyin: 'yǒng gǎn de' },
        { text: '安静的', pinyin: 'ān jìng de' }
      ]
    }
  },
  '3': {
    id: '3',
    name: '高级 (Level 3)',
    description: '抽象词汇和复杂场景，挑战想象力。',
    words: {
      nouns: [
        { text: '梦想', pinyin: 'mèng xiǎng' },
        { text: '未来', pinyin: 'wèi lái' },
        { text: '秘密', pinyin: 'mì mì' },
        { text: '勇气', pinyin: 'yǒng qì' },
        { text: '宇宙', pinyin: 'yǔ zhòu' },
        { text: '时间', pinyin: 'shí jiān' },
        { text: '森林', pinyin: 'sēn lín' },
        { text: '宝藏', pinyin: 'bǎo zàng' },
        { text: '魔法', pinyin: 'mó fǎ' },
        { text: '探险家', pinyin: 'tàn xiǎn jiā' }
      ],
      verbs: [
        { text: '思考', pinyin: 'sī kǎo' },
        { text: '创造', pinyin: 'chuàng zào' },
        { text: '改变', pinyin: 'gǎi biàn' },
        { text: '决定', pinyin: 'jué dìng' },
        { text: '珍惜', pinyin: 'zhēn xī' },
        { text: '保护', pinyin: 'bǎo hù' },
        { text: '探索', pinyin: 'tàn suǒ' },
        { text: '解决', pinyin: 'jiě jué' },
        { text: '发明', pinyin: 'fā míng' },
        { text: '相信', pinyin: 'xiāng xìn' }
      ],
      adjectives: [
        { text: '闪亮的', pinyin: 'shǎn liàng de' },
        { text: '珍贵的', pinyin: 'zhēn guì de' },
        { text: '困难的', pinyin: 'kùn nán de' },
        { text: '神秘的', pinyin: 'shén mì de' },
        { text: '幸运的', pinyin: 'xìng yùn de' },
        { text: '巨大的', pinyin: 'jù dà de' },
        { text: '美妙的', pinyin: 'měi miào de' },
        { text: '自豪的', pinyin: 'zì háo de' }
      ]
    }
  }
};

export const getRandomWords = (levelId: LevelId, customWordList?: string[]): Word[] => {
  const words: Word[] = [];

  // Handle Custom or Mistakes mode (both rely on customWordList being passed)
  if ((levelId === 'custom' || levelId === 'mistakes') && customWordList && customWordList.length > 0) {
    const shuffled = [...customWordList].sort(() => Math.random() - 0.5);
    
    // Pick up to 3 words
    const count = Math.min(3, shuffled.length);
    const selected = shuffled.slice(0, count);
    
    // If we have fewer than 3 words in the custom/error list, we need to fill the rest.
    // Let's fill from Level 2 words for balance if needed.
    if (count < 3) {
        const fillCount = 3 - count;
        // Simple fallback to Level 2 nouns
        const fallbackPool = LEVELS['2'].words.nouns;
        const shuffledFallback = [...fallbackPool].sort(() => Math.random() - 0.5);
        const fillers = shuffledFallback.slice(0, fillCount);
        fillers.forEach(item => {
            words.push({
                id: `filler-${Date.now()}-${Math.random()}`,
                text: item.text,
                type: 'noun',
                pinyin: item.pinyin
            });
        });
    }

    selected.forEach((text, index) => {
        // Try to find if this word exists in our standard levels to get pinyin
        let pinyin: string | undefined = undefined;
        for (const lvl of Object.values(LEVELS)) {
          const found = 
            lvl.words.nouns.find(w => w.text === text) ||
            lvl.words.verbs.find(w => w.text === text) ||
            lvl.words.adjectives.find(w => w.text === text);
          if (found) {
            pinyin = found.pinyin;
            break;
          }
        }

        words.push({
            id: `custom-${index}-${Date.now()}`,
            text,
            type: 'custom',
            pinyin
        });
    });

    return words;
  }

  // Standard levels
  const config = LEVELS[levelId] || LEVELS['1'];
  const { nouns, verbs, adjectives } = config.words;

  // Get 1 noun
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  words.push({ id: `noun-${Date.now()}`, text: noun.text, type: 'noun', pinyin: noun.pinyin });
  
  // Get 1 verb
  const verb = verbs[Math.floor(Math.random() * verbs.length)];
  words.push({ id: `verb-${Date.now()}`, text: verb.text, type: 'verb', pinyin: verb.pinyin });
  
  // Get 1 adjective
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  words.push({ id: `adj-${Date.now()}`, text: adj.text, type: 'adjective', pinyin: adj.pinyin });
  
  // Shuffle positions
  return words.sort(() => Math.random() - 0.5);
};
