/* 人教版 PEP 一年级起点词库，按单元主题分组 */
const WORDS = [
  /* ===== 一年级上册 ===== */
  /* Unit 1 School 文具 */
  { en: 'ruler', zh: '尺子', emoji: '📏', topic: 'school' },
  { en: 'pencil', zh: '铅笔', emoji: '✏️', topic: 'school' },
  { en: 'eraser', zh: '橡皮', emoji: '🧽', topic: 'school' },
  { en: 'crayon', zh: '蜡笔', emoji: '🖍️', topic: 'school' },
  { en: 'book', zh: '书', emoji: '📖', topic: 'school' },
  { en: 'bag', zh: '书包', emoji: '🎒', topic: 'school' },
  { en: 'pen', zh: '钢笔', emoji: '🖊️', topic: 'school' },

  /* Unit 2 Colours 颜色 */
  { en: 'red', zh: '红色', emoji: '🔴', topic: 'colors' },
  { en: 'green', zh: '绿色', emoji: '🟢', topic: 'colors' },
  { en: 'yellow', zh: '黄色', emoji: '🟡', topic: 'colors' },
  { en: 'blue', zh: '蓝色', emoji: '🔵', topic: 'colors' },
  { en: 'black', zh: '黑色', emoji: '⚫', topic: 'colors' },
  { en: 'white', zh: '白色', emoji: '⚪', topic: 'colors' },
  { en: 'orange', zh: '橙色', emoji: '🟠', topic: 'colors' },
  { en: 'pink', zh: '粉色', emoji: '🌸', topic: 'colors' },
  { en: 'purple', zh: '紫色', emoji: '🟣', topic: 'colors' },
  { en: 'brown', zh: '棕色', emoji: '🟤', topic: 'colors' },

  /* Unit 3 Animals 动物 */
  { en: 'cat', zh: '猫', emoji: '🐱', topic: 'animals' },
  { en: 'dog', zh: '狗', emoji: '🐶', topic: 'animals' },
  { en: 'duck', zh: '鸭子', emoji: '🦆', topic: 'animals' },
  { en: 'pig', zh: '猪', emoji: '🐷', topic: 'animals' },
  { en: 'bird', zh: '鸟', emoji: '🐦', topic: 'animals' },
  { en: 'bear', zh: '熊', emoji: '🐻', topic: 'animals' },
  { en: 'elephant', zh: '大象', emoji: '🐘', topic: 'animals' },
  { en: 'monkey', zh: '猴子', emoji: '🐵', topic: 'animals' },
  { en: 'panda', zh: '熊猫', emoji: '🐼', topic: 'animals' },
  { en: 'tiger', zh: '老虎', emoji: '🐯', topic: 'animals' },

  /* Unit 4 Numbers 数字 */
  { en: 'one', zh: '一', emoji: '1️⃣', topic: 'numbers' },
  { en: 'two', zh: '二', emoji: '2️⃣', topic: 'numbers' },
  { en: 'three', zh: '三', emoji: '3️⃣', topic: 'numbers' },
  { en: 'four', zh: '四', emoji: '4️⃣', topic: 'numbers' },
  { en: 'five', zh: '五', emoji: '5️⃣', topic: 'numbers' },
  { en: 'six', zh: '六', emoji: '6️⃣', topic: 'numbers' },
  { en: 'seven', zh: '七', emoji: '7️⃣', topic: 'numbers' },
  { en: 'eight', zh: '八', emoji: '8️⃣', topic: 'numbers' },
  { en: 'nine', zh: '九', emoji: '9️⃣', topic: 'numbers' },
  { en: 'ten', zh: '十', emoji: '🔟', topic: 'numbers' },

  /* Unit 5 Body 身体 */
  { en: 'face', zh: '脸', emoji: '😊', topic: 'body' },
  { en: 'ear', zh: '耳朵', emoji: '👂', topic: 'body' },
  { en: 'eye', zh: '眼睛', emoji: '👁️', topic: 'body' },
  { en: 'nose', zh: '鼻子', emoji: '👃', topic: 'body' },
  { en: 'mouth', zh: '嘴', emoji: '👄', topic: 'body' },

  /* Unit 6 Food 食物 */
  { en: 'cake', zh: '蛋糕', emoji: '🎂', topic: 'food' },
  { en: 'bread', zh: '面包', emoji: '🍞', topic: 'food' },
  { en: 'hamburger', zh: '汉堡', emoji: '🍔', topic: 'food' },
  { en: 'chicken', zh: '鸡肉', emoji: '🍗', topic: 'food' },
  { en: 'milk', zh: '牛奶', emoji: '🥛', topic: 'food' },
  { en: 'water', zh: '水', emoji: '💧', topic: 'food' },

  /* ===== 一年级下册 ===== */
  /* Classroom 教室 */
  { en: 'classroom', zh: '教室', emoji: '🏫', topic: 'classroom' },
  { en: 'window', zh: '窗户', emoji: '🪟', topic: 'classroom' },
  { en: 'door', zh: '门', emoji: '🚪', topic: 'classroom' },
  { en: 'picture', zh: '图画', emoji: '🖼️', topic: 'classroom' },
  { en: 'blackboard', zh: '黑板', emoji: '📋', topic: 'classroom' },
  { en: 'light', zh: '灯', emoji: '💡', topic: 'classroom' },
  { en: 'computer', zh: '电脑', emoji: '💻', topic: 'classroom' },
  { en: 'wall', zh: '墙', emoji: '🧱', topic: 'classroom' },

  /* Room 房间 */
  { en: 'room', zh: '房间', emoji: '🏠', topic: 'room' },
  { en: 'chair', zh: '椅子', emoji: '🪑', topic: 'room' },
  { en: 'bed', zh: '床', emoji: '🛏️', topic: 'room' },
  { en: 'sofa', zh: '沙发', emoji: '🛋️', topic: 'room' },
  { en: 'table', zh: '桌子', emoji: '🪵', topic: 'room' },
  { en: 'lamp', zh: '台灯', emoji: '💡', topic: 'room' },

  /* Family 家庭 */
  { en: 'family', zh: '家庭', emoji: '👨‍👩‍👧', topic: 'family' },
  { en: 'father', zh: '爸爸', emoji: '👨', topic: 'family' },
  { en: 'mother', zh: '妈妈', emoji: '👩', topic: 'family' },
  { en: 'brother', zh: '兄弟', emoji: '👦', topic: 'family' },
  { en: 'sister', zh: '姐妹', emoji: '👧', topic: 'family' },
  { en: 'grandfather', zh: '爷爷', emoji: '👴', topic: 'family' },
  { en: 'grandmother', zh: '奶奶', emoji: '👵', topic: 'family' },

  /* Fruits 水果 */
  { en: 'apple', zh: '苹果', emoji: '🍎', topic: 'fruits' },
  { en: 'banana', zh: '香蕉', emoji: '🍌', topic: 'fruits' },
  { en: 'pear', zh: '梨', emoji: '🍐', topic: 'fruits' },
  { en: 'watermelon', zh: '西瓜', emoji: '🍉', topic: 'fruits' },
  { en: 'strawberry', zh: '草莓', emoji: '🍓', topic: 'fruits' },
  { en: 'grape', zh: '葡萄', emoji: '🍇', topic: 'fruits' },

  /* Clothes 衣物 */
  { en: 'shirt', zh: '衬衫', emoji: '👕', topic: 'clothes' },
  { en: 'T-shirt', zh: 'T 恤', emoji: '👕', topic: 'clothes' },
  { en: 'skirt', zh: '裙子', emoji: '👗', topic: 'clothes' },
  { en: 'dress', zh: '连衣裙', emoji: '👗', topic: 'clothes' },
  { en: 'socks', zh: '袜子', emoji: '🧦', topic: 'clothes' },
  { en: 'shoes', zh: '鞋子', emoji: '👟', topic: 'clothes' },

  /* ===== 二年级上册 ===== */
  /* Family 家人 */
  { en: 'parents', zh: '父母', emoji: '👫', topic: 'family2' },
  { en: 'uncle', zh: '叔叔', emoji: '🧔', topic: 'family2' },
  { en: 'aunt', zh: '阿姨', emoji: '👩‍🦰', topic: 'family2' },
  { en: 'cousin', zh: '表亲', emoji: '🧒', topic: 'family2' },
  { en: 'baby', zh: '宝宝', emoji: '👶', topic: 'family2' },

  /* People 人物 */
  { en: 'boy', zh: '男孩', emoji: '👦', topic: 'people' },
  { en: 'girl', zh: '女孩', emoji: '👧', topic: 'people' },
  { en: 'man', zh: '男人', emoji: '🧑', topic: 'people' },
  { en: 'woman', zh: '女人', emoji: '👩', topic: 'people' },
  { en: 'friend', zh: '朋友', emoji: '👥', topic: 'people' },
  { en: 'teacher', zh: '老师', emoji: '🧑‍🏫', topic: 'people' },
  { en: 'student', zh: '学生', emoji: '🧑‍🎓', topic: 'people' },

  /* Community 社区 */
  { en: 'hospital', zh: '医院', emoji: '🏥', topic: 'community' },
  { en: 'cinema', zh: '电影院', emoji: '🎬', topic: 'community' },
  { en: 'supermarket', zh: '超市', emoji: '🛒', topic: 'community' },
  { en: 'bookstore', zh: '书店', emoji: '📚', topic: 'community' },
  { en: 'library', zh: '图书馆', emoji: '📖', topic: 'community' },

  /* Park 公园 */
  { en: 'park', zh: '公园', emoji: '🏞️', topic: 'park' },
  { en: 'lake', zh: '湖', emoji: '🌊', topic: 'park' },
  { en: 'tree', zh: '树', emoji: '🌳', topic: 'park' },
  { en: 'flower', zh: '花', emoji: '🌷', topic: 'park' },
  { en: 'grass', zh: '草', emoji: '🌿', topic: 'park' },
  { en: 'boat', zh: '小船', emoji: '⛵', topic: 'park' },
  { en: 'hill', zh: '小山', emoji: '⛰️', topic: 'park' },

  /* Holidays 节日 */
  { en: 'Christmas', zh: '圣诞节', emoji: '🎄', topic: 'holidays' },
  { en: 'gift', zh: '礼物', emoji: '🎁', topic: 'holidays' },
  { en: 'card', zh: '卡片', emoji: '💌', topic: 'holidays' },
  { en: 'bell', zh: '铃铛', emoji: '🔔', topic: 'holidays' },
  { en: 'Santa', zh: '圣诞老人', emoji: '🎅', topic: 'holidays' },

  /* ===== 二年级下册 ===== */
  /* Playtime 运动 */
  { en: 'football', zh: '足球', emoji: '⚽', topic: 'playtime' },
  { en: 'basketball', zh: '篮球', emoji: '🏀', topic: 'playtime' },
  { en: 'swim', zh: '游泳', emoji: '🏊', topic: 'playtime' },
  { en: 'bike', zh: '自行车', emoji: '🚲', topic: 'playtime' },
  { en: 'kite', zh: '风筝', emoji: '🪁', topic: 'playtime' },
  { en: 'snowman', zh: '雪人', emoji: '⛄', topic: 'playtime' },

  /* Weather 天气 */
  { en: 'sunny', zh: '晴天', emoji: '☀️', topic: 'weather' },
  { en: 'cloudy', zh: '多云', emoji: '☁️', topic: 'weather' },
  { en: 'rainy', zh: '下雨', emoji: '🌧️', topic: 'weather' },
  { en: 'snowy', zh: '下雪', emoji: '🌨️', topic: 'weather' },
  { en: 'windy', zh: '刮风', emoji: '🌬️', topic: 'weather' },

  /* Seasons 季节 */
  { en: 'spring', zh: '春天', emoji: '🌱', topic: 'seasons' },
  { en: 'summer', zh: '夏天', emoji: '🌞', topic: 'seasons' },
  { en: 'autumn', zh: '秋天', emoji: '🍂', topic: 'seasons' },
  { en: 'winter', zh: '冬天', emoji: '❄️', topic: 'seasons' },

  /* Meals 三餐 */
  { en: 'breakfast', zh: '早餐', emoji: '🍳', topic: 'meals' },
  { en: 'lunch', zh: '午餐', emoji: '🍱', topic: 'meals' },
  { en: 'dinner', zh: '晚餐', emoji: '🍽️', topic: 'meals' }
];

/* 主题元信息：场景图标与名称 */
const TOPICS = {
  school:    { name: '文具', scene: '🎒', sceneTitle: '我的书包' },
  colors:    { name: '颜色', scene: '🎨', sceneTitle: '彩色画笔' },
  animals:   { name: '动物', scene: '🦁', sceneTitle: '动物园' },
  numbers:   { name: '数字', scene: '🔢', sceneTitle: '数字乐园' },
  body:      { name: '身体', scene: '🧒', sceneTitle: '我的身体' },
  food:      { name: '食物', scene: '🍽️', sceneTitle: '好吃的' },
  classroom: { name: '教室', scene: '🏫', sceneTitle: '我的教室' },
  room:      { name: '房间', scene: '🏠', sceneTitle: '我的房间' },
  family:    { name: '家庭', scene: '👨‍👩‍👧', sceneTitle: '我的家人' },
  fruits:    { name: '水果', scene: '🧺', sceneTitle: '水果篮' },
  clothes:   { name: '衣物', scene: '👚', sceneTitle: '我的衣柜' },
  family2:   { name: '家人', scene: '👨‍👩‍👦', sceneTitle: '我的家人' },
  people:    { name: '人物', scene: '👥', sceneTitle: '他们是谁' },
  community: { name: '社区', scene: '🏙️', sceneTitle: '我们的社区' },
  park:      { name: '公园', scene: '🏞️', sceneTitle: '公园里' },
  holidays:  { name: '节日', scene: '🎄', sceneTitle: '快乐的节日' },
  playtime:  { name: '运动', scene: '⚽', sceneTitle: '一起运动' },
  weather:   { name: '天气', scene: '🌤️', sceneTitle: '今天的天气' },
  seasons:   { name: '季节', scene: '🍂', sceneTitle: '四季' },
  meals:     { name: '三餐', scene: '🍽️', sceneTitle: '一日三餐' }
};

/* 年级 / 学期分组 */
const GRADES = [
  { key: 'g1a', name: '一年级上册', topics: ['school', 'colors', 'animals', 'numbers', 'body', 'food'] },
  { key: 'g1b', name: '一年级下册', topics: ['classroom', 'room', 'family', 'fruits', 'clothes'] },
  { key: 'g2a', name: '二年级上册', topics: ['family2', 'people', 'community', 'park', 'holidays'] },
  { key: 'g2b', name: '二年级下册', topics: ['playtime', 'weather', 'seasons', 'meals'] }
];
