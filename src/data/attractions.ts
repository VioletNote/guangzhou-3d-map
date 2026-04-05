const buildDetailedContent = (name: string, district: string, description: string) => `
景点简介
${name}位于广州${district}，整体气质兼具城市记忆与当代生活感。${description}这里既适合初次到访的游客快速感受广州风貌，也值得慢慢停留，观察街区尺度、建筑细节与人群节奏，从中读到广州特有的岭南气息与开放活力。

游玩路线
建议以${name}为核心安排 1 至 2 小时的步行体验：先找到视野最开阔或最具辨识度的入口拍摄全景，再沿主游线缓慢深入，留意周边骑楼、绿地、水岸或文化设施。若时间充裕，可继续串联附近街区、小店与公共空间，把“打卡”延伸成一次更完整的城市漫游。

交通指南
前往${name}通常以地铁加步行为主最为方便，优先选择靠近${district}核心区的轨道站点，再步行抵达。若同行人数较多，也可选择网约车直达周边下客点；周末和节假日建议尽量错峰出行，避开午后和夜间高峰，以获得更舒适的参观与拍照体验。

出行贴士
推荐在清晨或傍晚到访，光线柔和、氛围更佳，也更容易感受到城市空间层次。夏季请注意补水与防晒，雨天则建议穿防滑鞋。若想真正理解这个地点，不妨放慢脚步，顺着街巷、树影、江风或人流去观察，你会更容易记住${name}作为广州城市切片的独特魅力。`;

export interface Attraction {
  id: string;
  name: string;
  district: string;
  description: string;
  images: [string, string, string];
  detailedContent: string;
}

const baseAttractions = [
  {
    id: 'beijing-road-pedestrian-street',
    name: '北京路步行街',
    district: '越秀区',
    description: '广州千年城脉上的经典商业街区，既能体验骑楼与古道遗址，也能感受老城最旺盛的消费活力。',
    images: [
      '/images/Guangzhou_Images/广州 北京路步行街 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 北京路步行街 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 北京路步行街 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'chen-clan-ancestral-hall',
    name: '陈家祠',
    district: '荔湾区',
    description: '岭南传统建筑艺术的代表作，以精湛的木雕、砖雕、石雕与灰塑装饰闻名，是了解广府文化的重要地标。',
    images: [
      '/images/Guangzhou_Images/广州 陈家祠 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 陈家祠 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 陈家祠 风景 高清/Image_3.jpeg',
    ],
  },
  {
    id: 'dongshankou',
    name: '东山口',
    district: '越秀区',
    description: '兼具民国洋楼、红砖骑楼与潮流小店的人文街区，是广州老城气质与当代审美交汇的代表地段。',
    images: [
      '/images/Guangzhou_Images/广州 东山口 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 东山口 风景 高清/Image_2.jpeg',
      '/images/Guangzhou_Images/广州 东山口 风景 高清/Image_3.jpeg',
    ],
  },
  {
    id: 'ersha-island-art-park',
    name: '二沙岛艺术公园',
    district: '越秀区',
    description: '坐落于珠江江心洲的开放式艺术绿地，视野开阔，周边汇集星海音乐厅与广东美术馆等文化资源。',
    images: [
      '/images/Guangzhou_Images/广州 二沙岛艺术公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 二沙岛艺术公园 风景 高清/Image_2.jpeg',
      '/images/Guangzhou_Images/广州 二沙岛艺术公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'guangxiao-temple',
    name: '光孝寺',
    district: '越秀区',
    description: '岭南历史最悠久的佛寺之一，承载广州深厚的佛教传播史与城市文化记忆。',
    images: [
      '/images/Guangzhou_Images/广州 光孝寺 风景 高清/Image_1.jpeg',
      '/images/Guangzhou_Images/广州 光孝寺 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 光孝寺 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'guangdong-museum',
    name: '广东省博物馆',
    district: '天河区',
    description: '珠江新城核心文化地标之一，馆藏覆盖岭南历史、艺术、自然与海洋文明等多个主题。',
    images: [
      '/images/Guangzhou_Images/广州 广东省博物馆 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 广东省博物馆 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 广东省博物馆 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'canton-tower',
    name: '广州塔',
    district: '海珠区',
    description: '广州城市天际线最具辨识度的地标建筑，登塔可俯瞰珠江两岸现代都市景观与夜色灯光。',
    images: [
      '/images/Guangzhou_Images/广州 广州塔 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 广州塔 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 广州塔 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'guangzhou-library',
    name: '广州图书馆',
    district: '天河区',
    description: '广州重要公共文化设施之一，现代感建筑与珠江新城天际线共同构成城市文化客厅。',
    images: [
      '/images/Guangzhou_Images/广州 广州图书馆 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 广州图书馆 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 广州图书馆 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'guangzhou-cultural-park',
    name: '广州文化公园',
    district: '荔湾区',
    description: '位于珠江边的城市公共休闲空间，节庆活动丰富，是老广州集会、赏景与休闲的重要场所。',
    images: [
      '/images/Guangzhou_Images/广州 广州文化公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 广州文化公园 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 广州文化公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'haixinsha-asian-games-park',
    name: '海心沙亚运公园',
    district: '天河区',
    description: '珠江江心洲上的城市开放空间，拥有良好的江景视野，是广州举办大型活动与观演的重要区域。',
    images: [
      '/images/Guangzhou_Images/广州 海心沙亚运公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 海心沙亚运公园 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 海心沙亚运公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'haizhu-wetland-park',
    name: '海珠湿地公园',
    district: '海珠区',
    description: '位于中心城区的国家湿地公园，兼具生态修复、自然教育与市民休闲功能，是广州绿色名片之一。',
    images: [
      '/images/Guangzhou_Images/广州 海珠湿地公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 海珠湿地公园 风景 高清/Image_2.png',
      '/images/Guangzhou_Images/广州 海珠湿地公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'huacheng-square',
    name: '花城广场',
    district: '天河区',
    description: '广州新中轴线核心公共空间，周边分布广州大剧院、博物馆与高楼群，是最具现代感的城市客厅。',
    images: [
      '/images/Guangzhou_Images/广州 花城广场 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 花城广场 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 花城广场 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'liwan-lake-park',
    name: '荔湾湖公园',
    district: '荔湾区',
    description: '典型岭南水乡园林风貌公园，湖网与亭桥交织，是体验西关慢生活和传统园林气质的好去处。',
    images: [
      '/images/Guangzhou_Images/广州 荔湾湖公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 荔湾湖公园 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 荔湾湖公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'litchi-bay',
    name: '荔枝湾',
    district: '荔湾区',
    description: '西关涌沿线最具广府水城韵味的历史景观带，适合漫步骑楼街巷、感受岭南水乡风情。',
    images: [
      '/images/Guangzhou_Images/广州 荔枝湾 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 荔枝湾 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 荔枝湾 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'liuhua-lake-park',
    name: '流花湖公园',
    district: '越秀区',
    description: '广州市中心经典大型公园，湖景开阔、植被丰富，是老城区重要的亲水休闲与城市绿肺空间。',
    images: [
      '/images/Guangzhou_Images/广州 流花湖公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 流花湖公园 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 流花湖公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'liurong-temple',
    name: '六榕寺',
    district: '越秀区',
    description: '广州著名佛教古刹，以花塔闻名，寺院格局庄重古雅，是老城宗教文化的重要象征。',
    images: [
      '/images/Guangzhou_Images/广州 六榕寺 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 六榕寺 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 六榕寺 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'nanyue-palace-museum-site',
    name: '南越王宫署遗址',
    district: '越秀区',
    description: '广州建城史上的重要考古遗址，能系统了解南越国宫苑格局与岭南古代城市发展脉络。',
    images: [
      '/images/Guangzhou_Images/广州 南越王宫署遗址 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 南越王宫署遗址 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 南越王宫署遗址 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'shamian-island',
    name: '沙面岛',
    district: '荔湾区',
    description: '欧陆风情浓郁的历史街区，保留大量近代使馆、洋行与花园式建筑，是广州近代开埠记忆的集中展示。',
    images: [
      '/images/Guangzhou_Images/广州 沙面岛 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 沙面岛 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 沙面岛 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'museum-of-the-mausoleum-of-the-nanyue-king',
    name: '西汉南越王博物馆',
    district: '越秀区',
    description: '以南越王墓遗址与出土文物为核心，全面展示广州两千多年历史文化与南越国文明。',
    images: [
      '/images/Guangzhou_Images/广州 西汉南越王博物馆 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 西汉南越王博物馆 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 西汉南越王博物馆 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'yongqing-fang',
    name: '永庆坊',
    district: '荔湾区',
    description: '广州城市更新的代表样本，将西关骑楼、麻石街巷与年轻化商业内容有机融合。',
    images: [
      '/images/Guangzhou_Images/广州 永庆坊 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 永庆坊 风景 高清/Image_2.png',
      '/images/Guangzhou_Images/广州 永庆坊 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'cantonese-opera-art-museum',
    name: '粤剧艺术博物馆',
    district: '荔湾区',
    description: '以岭南园林空间承载粤剧艺术展示与体验，建筑与水景交融，极具传统文化韵味。',
    images: [
      '/images/Guangzhou_Images/广州 粤剧艺术博物馆 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 粤剧艺术博物馆 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 粤剧艺术博物馆 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'yuexiu-park',
    name: '越秀公园',
    district: '越秀区',
    description: '广州最具代表性的城市公园之一，五羊石像与镇海楼极具辨识度，是认识广州城市记忆的经典入口。',
    images: [
      '/images/Guangzhou_Images/广州 越秀公园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 越秀公园 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 越秀公园 风景 高清/Image_3.jpg',
    ],
  },
  {
    id: 'yuntai-garden',
    name: '云台花园',
    district: '白云区',
    description: '位于白云山南麓的大型花园式景区，以开阔中轴、喷泉与四季花景著称，所属行政区严格为白云区。',
    images: [
      '/images/Guangzhou_Images/广州 云台花园 风景 高清/Image_1.jpg',
      '/images/Guangzhou_Images/广州 云台花园 风景 高清/Image_2.jpg',
      '/images/Guangzhou_Images/广州 云台花园 风景 高清/Image_3.jpg',
    ],
  },
] as const;

export const attractions: Attraction[] = baseAttractions.map((attraction) => ({
  ...attraction,
  images: [...attraction.images] as [string, string, string],
  detailedContent: buildDetailedContent(attraction.name, attraction.district, attraction.description),
}));

export default attractions;
