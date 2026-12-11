export type QuoteAuthor = '嘉豪' | '神' | '花生'

export type Quote = {
  id: string
  author: QuoteAuthor
  text: string
  truncated?: boolean
}

export const quoteMeta: Record<QuoteAuthor, { en: string; source: string }> = {
  嘉豪: { en: 'JIAHAO', source: '打瓦赢了以后' },
  神: { en: 'THE GOD', source: '汽修二班语录' },
  花生: { en: 'HUASHENG', source: '生活态度 belike' },
}

export const quotes: Quote[] = [
  // 嘉豪
  { id: 'jh-01', author: '嘉豪', text: 'ggfkez' },
  { id: 'jh-02', author: '嘉豪', text: '杀你无须第二剑，豪你无须第二遍。' },
  {
    id: 'jh-03',
    author: '嘉豪',
    text: '神仙操作顶级意识无敌思路，绝对的冷静自信，无敌的准度压制。以后我不用求上帝了，因为我的神就在我面前。',
  },
  { id: 'jh-04', author: '嘉豪', text: '感谢封神。' },
  { id: 'jh-05', author: '嘉豪', text: '瞄准，似乎比呼吸更简单啊。' },
  { id: 'jh-06', author: '嘉豪', text: '遊びはここまでだ' },
  { id: 'jh-07', author: '嘉豪', text: '成为天才少女的代价……是不懂爱。' },
  { id: 'jh-08', author: '嘉豪', text: '差距自己找，投降右上角。' },
  { id: 'jh-09', author: '嘉豪', text: '不收徒。' },
  {
    id: 'jh-10',
    author: '嘉豪',
    text: '下把来人排，你不需要杀人，只需要在对面死的时候帮我看看我的发型乱没乱就行。',
  },
  { id: 'jh-11', author: '嘉豪', text: '我来，这场战争就结束了。' },
  { id: 'jh-12', author: '嘉豪', text: '刚开显示屏，大家怎么这么安静？' },
  { id: 'jh-13', author: '嘉豪', text: '即使全世界的力量，也无法与我抗衡吗……' },
  { id: 'jh-14', author: '嘉豪', text: '带上你的失败离开吧。' },
  { id: 'jh-15', author: '嘉豪', text: '才稍微发发力，你们就把持不住了吗？' },
  { id: 'jh-16', author: '嘉豪', text: '如果世界荒凉如冰岛，那我是你最后的依靠。' },
  { id: 'jh-17', author: '嘉豪', text: '下课。' },
  { id: 'jh-18', author: '嘉豪', text: '1z' },
  { id: 'jh-19', author: '嘉豪', text: '我这么暴力，打完要红了。' },
  { id: 'jh-20', author: '嘉豪', text: '可惜，没有让我尽兴啊。' },
  { id: 'jh-21', author: '嘉豪', text: '原来是十个人的游戏吗……我还以为是我一个人的屠杀。' },
  { id: 'jh-22', author: '嘉豪', text: '瞄准之神吗？有点意思，我好久没被这么叫过了。' },
  { id: 'jh-23', author: '嘉豪', text: '用神来形容我，真的够吗？' },
  { id: 'jh-24', author: '嘉豪', text: '在狂字出来之前，他们喊的都是我的名字。' },
  { id: 'jh-25', author: '嘉豪', text: '天资，果然是个很残忍的东西呢。' },
  { id: 'jh-26', author: '嘉豪', text: '这波击杀，还进不了我的无畏时刻。' },
  { id: 'jh-27', author: '嘉豪', text: '我的存在，就是让凡人接触神。' },

  // 神
  { id: 'shen-01', author: '神', text: '踩到蚂蚁这种事，我没空记住。' },
  { id: 'shen-02', author: '神', text: '一般吧，不打职业不用学。' },
  { id: 'shen-03', author: '神', text: '别乱请神，容易请到我。' },
  { id: 'shen-04', author: '神', text: '上票吧，炸鱼好毁我手感。' },
  { id: 'shen-05', author: '神', text: '叫老公，这把翻盘。' },
  { id: 'shen-06', author: '神', text: '我想赢，就赢了。' },
  { id: 'shen-07', author: '神', text: '不拯救世界的日子，真是无趣。' },
  { id: 'shen-08', author: '神', text: '深呼吸，头晕是正常的。' },
  { id: 'shen-09', author: '神', text: '还有什么遗言吗？我的拳头可等不及了。' },
  { id: 'shen-10', author: '神', text: '跟这个世界说再见吧。' },
  { id: 'shen-11', author: '神', text: '抱歉，刚分手。' },
  { id: 'shen-12', author: '神', text: '被我盯上的猎物，可别想着逃走。' },
  { id: 'shen-13', author: '神', text: '观蝼蚁之争，甚是有趣。' },
  { id: 'shen-14', author: '神', text: '胜你，无需第二剑。' },
  { id: 'shen-15', author: '神', text: '能与我交手，是你的机缘。' },
  { id: 'shen-16', author: '神', text: '羊群总是成群结队，而我总……', truncated: true },

  // 花生
  { id: 'hs-01', author: '花生', text: '贫贱我就移。' },
  {
    id: 'hs-02',
    author: '花生',
    text: '富贵我就迎，贫贱我就移；威武我就屈，色诱我就从。打我我就哭，不打我就招；有气我就生，有钱我就花；饿了我就吃，困了我就睡；有苦我不吃，有活我不干。人生不过三万天，舒服一天是一天。',
  },
  {
    id: 'hs-03',
    author: '花生',
    text: '其实，富贵不来求，贫贱躲不掉；威武只能屈，色诱扛不住。打我我就受，不打我就狂；有气我就生，有钱我就花；饿了我狂吃，困了我睡死；有苦没办法不吃，有活被逼着干。人生不过三万天，牛马每一天。',
  },
]

export const quoteCount = quotes.length
