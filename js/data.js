/**
 * ========================================
 * 🕊️ 小鸽子聚集地管理系统 Beta 2 - 数据层
 * ========================================
 * 这个文件是"迷你后端"，负责所有数据操作：
 * - 管理员账号管理
 * - 用户账号管理（由管理员创建）
 * - 公告管理
 * - 积分管理
 * - 登录状态管理
 */

// ==================== 初始化 ====================
function initData() {
  // 初始化管理员账号
  if (!localStorage.getItem('pigeon_admin')) {
    const admin = { username: 'admin', password: '123456' };
    localStorage.setItem('pigeon_admin', JSON.stringify(admin));
  }

  // 初始化用户列表（空数组）
  if (!localStorage.getItem('pigeon_users')) {
    // 默认创建一个示例用户
    const defaultUsers = [
      { id: '001', name: '小明', password: '123456', score: 100, avatar: '🐦' },
      { id: '002', name: '小红', password: '123456', score: 80, avatar: '🐣' },
      { id: 'admin123', name: 'admin[0]ppx&rrat', password: 'kulipamao001', score: 0 }
    ];
    localStorage.setItem('pigeon_users', JSON.stringify(defaultUsers));
  }

  // 初始化公告
  if (!localStorage.getItem('pigeon_announcement')) {
    localStorage.setItem('pigeon_announcement', '欢迎来到小鸽子聚集地！');
  }

  // 初始化题库
  if (!localStorage.getItem('pigeon_problems')) {
    const defaultProblems = [
      { id: 'T115531', title: '计算Rank', difficulty: '普及-', content: '给定一组选手的成绩，按照分数从高到低排名，输出每个选手的排名。' },
      { id: 'T115529', title: 'note 的移动', difficulty: '普及/提高-', content: '在音乐游戏中，note从屏幕上方落下，计算玩家击打note的判定结果。' },
      { id: 'T115503', title: '【高级赛01-T4】数字重排游戏', difficulty: '普及/提高-', content: '给定一个数字序列，通过重新排列数字得到满足条件的目标序列的最小操作次数。' },
      { id: 'T115502', title: '【高级赛01-T3】括号树', difficulty: '普及+/提高', content: '一棵树上的每个节点是一个括号，求从根节点到每个节点的路径上的合法括号子串个数。' },
      { id: 'T115500', title: '【高级赛01-T2】数字迷宫路径', difficulty: '普及/提高-', content: '在 n×m 的数字迷宫中，从起点到终点寻找一条路径，使路径上的数字之和最大。' },
      { id: 'T115498', title: '【高级赛01-T1】字符串编码与解码', difficulty: '入门', content: '对给定的字符串进行编码和解码操作，实现指定的编码规则。' },
      { id: 'T115354', title: '【低级赛01-T1】准确率评级', difficulty: '入门', content: '根据玩家的准确率数据，输出对应的评级等级。' },
      { id: 'T115320', title: '【低级赛01-T3】Accuracy判定计算', difficulty: '普及-', content: '根据判定结果计算最终的准确率，包含 perfect、great、good、miss 等判定。' },
      { id: 'T115280', title: '【低级赛01-T2】连击数统计', difficulty: '入门', content: '统计玩家在游戏中的最大连击数和总连击数。' },
      { id: 'T115180', title: '【整活】直接点提交，有惊喜', difficulty: '入门', content: '这道题是彩蛋题，直接提交即可通过！惊喜等着你！' },
      { id: 'T115008', title: '计算RankingScore', difficulty: '入门', content: '根据多个维度的得分计算最终的 RankingScore 排名分。' },
      { id: 'T114531', title: '斐波那契数列', difficulty: '入门', content: '输入 n，输出斐波那契数列的第 n 项。斐波那契数列定义：f(1)=1, f(2)=1, f(n)=f(n-1)+f(n-2)。' },
      { id: 'T114530', title: '判断素数', difficulty: '入门', content: '输入一个正整数，判断它是否为素数（质数）。素数是指只能被1和自身整除的大于1的自然数。' },
      { id: 'T114529', title: '数字反转', difficulty: '入门', content: '输入一个整数，将其数字反转后输出。例如输入 1234，输出 4321。' },
      { id: 'T114528', title: '字符判断', difficulty: '入门', content: '输入一个字符，判断它是大写字母、小写字母、数字还是其他字符。' },
      { id: 'T114527', title: '判断闰年', difficulty: '入门', content: '输入一个年份，判断该年份是否为闰年。闰年的判断规则：能被4整除但不能被100整除，或者能被400整除。' },
      { id: 'T114526', title: '计算1到n的和', difficulty: '入门', content: '输入一个正整数 n，计算 1 + 2 + 3 + ... + n 的值并输出。' },
      { id: 'T114525', title: '求最大数', difficulty: '入门', content: '输入三个整数，输出其中的最大值。' },
      { id: 'T114524', title: '计算平均分', difficulty: '入门', content: '输入一个学生的三门课成绩，计算并输出平均分（保留一位小数）。' },
      { id: 'T114523', title: '判断奇偶数', difficulty: '入门', content: '输入一个整数，判断它是奇数还是偶数。如果是偶数输出"even"，奇数输出"odd"。' },
      { id: 'T114522', title: 'A+B Problem', difficulty: '入门', content: '输入两个整数 a 和 b，输出它们的和。' },
      { id: 'T113898', title: '密码强度检测', difficulty: '入门', content: '输入一个密码字符串，判断其强度等级。包含大小写字母、数字、特殊字符等条件。' },
      { id: 'T113891', title: '字符画矩形', difficulty: '入门', content: '给定矩形的宽和高，使用指定字符画出一个矩形。' },
      { id: 'T113887', title: '幸运数判断', difficulty: '入门', content: '如果一个数字的各位数字之和能被7整除，则称为幸运数。判断输入的数字是否为幸运数。' },
      { id: 'T113883', title: '植树计划', difficulty: '普及-', content: '学校组织植树活动，每棵树间隔固定距离，计算需要购买的树苗数量。' },
      { id: 'T113880', title: '图书管理员', difficulty: '入门', content: '图书馆需要统计图书借阅情况，实现图书管理系统的核心逻辑。' },
      { id: 'T113879', title: '运动会积分', difficulty: '普及-', content: '运动会中，每个项目取前五名积分，计算各班级的总积分并排序。' },
      { id: 'T113877', title: '字母加密', difficulty: '普及-', content: '对输入的英文字母进行凯撒加密，每个字母向后移动指定位置。' },
      { id: 'T113876', title: '小明的零花钱', difficulty: '普及-', content: '小明每天获得一定零花钱，每周末统计本周总花费，计算结余。' },
      { id: 'T113871', title: '最大连续奇数和', difficulty: '入门', content: '给定一个整数数组，找出和最大的连续奇数子数组。' },
      { id: 'T113820', title: '统计字母出现次数', difficulty: '入门', content: '输入一段英文文本，统计每个字母（忽略大小写）出现的次数。' },
      { id: 'T113819', title: '简单计算器', difficulty: '入门', content: '实现一个简单的计算器，支持加减乘除运算，处理两个操作数和一个运算符。' },
      { id: 'T113790', title: '数字三角形', difficulty: '入门', content: '给定一个数字三角形，从顶部到底部寻找一条路径，使得路径上的数字之和最大。' }
    ];
    localStorage.setItem('pigeon_problems', JSON.stringify(defaultProblems));
  }
  if (!localStorage.getItem('pigeon_team_intro')) {
    localStorage.setItem('pigeon_team_intro', '小鸽子聚集地成立于2026年，已举办了多场比赛，题库多达33+题！');
  }
}

// ==================== 管理员相关 ====================

// 验证管理员登录
function checkAdminLogin(username, password) {
  const admin = JSON.parse(localStorage.getItem('pigeon_admin'));
  return admin.username === username && admin.password === password;
}

// 修改管理员密码
function changeAdminPassword(oldPwd, newPwd) {
  const admin = JSON.parse(localStorage.getItem('pigeon_admin'));
  if (admin.password === oldPwd) {
    admin.password = newPwd;
    localStorage.setItem('pigeon_admin', JSON.stringify(admin));
    return true;
  }
  return false;
}

// ==================== 用户相关 ====================

// 获取所有用户
function getAllUsers() {
  return JSON.parse(localStorage.getItem('pigeon_users')) || [];
}

// 通过ID查找用户
function getUserById(id) {
  const users = getAllUsers();
  return users.find(function(u) { return u.id === id; });
}

// 验证用户登录（用ID+密码登录）
function checkUserLogin(id, password) {
  const user = getUserById(id);
  if (user && user.password === password) {
    return user;
  }
  return null;
}

// 创建新用户（管理员操作）
function createUser(name, id, password) {
  const users = getAllUsers();
  // 检查ID是否已存在
  if (users.find(function(u) { return u.id === id; })) {
    return false; // ID重复
  }
  users.push({ id: id, name: name, password: password, score: 0 });
  localStorage.setItem('pigeon_users', JSON.stringify(users));
  return true;
}

// 删除用户
function deleteUser(id) {
  let users = getAllUsers();
  users = users.filter(function(u) { return u.id !== id; });
  localStorage.setItem('pigeon_users', JSON.stringify(users));
}

// 修改用户信息（管理员操作）
function updateUser(id, newName, newPassword) {
  const users = getAllUsers();
  const user = users.find(function(u) { return u.id === id; });
  if (user) {
    if (newName) user.name = newName;
    if (newPassword) user.password = newPassword;
    localStorage.setItem('pigeon_users', JSON.stringify(users));
    return true;
  }
  return false;
}

// 修改用户密码（用户自己操作）
function changeUserPassword(id, oldPwd, newPwd) {
  const users = getAllUsers();
  const user = users.find(function(u) { return u.id === id; });
  if (user && user.password === oldPwd) {
    user.password = newPwd;
    localStorage.setItem('pigeon_users', JSON.stringify(users));
    return true;
  }
  return false;
}

// ==================== 积分相关 ====================

// 修改用户积分（管理员操作）
function updateScore(id, newScore) {
  const users = getAllUsers();
  const user = users.find(function(u) { return u.id === id; });
  if (user) {
    user.score = newScore;
    localStorage.setItem('pigeon_users', JSON.stringify(users));
    return true;
  }
  return false;
}

// 获取积分排行榜（从高到低排序）
function getScoreRanking() {
  const users = getAllUsers();
  return users.sort(function(a, b) { return b.score - a.score; });
}

// ==================== 公告相关 ====================

// 获取公告
function getAnnouncement() {
  return localStorage.getItem('pigeon_announcement') || '暂无公告';
}

// 设置公告
function setAnnouncement(text) {
  localStorage.setItem('pigeon_announcement', text);
}

// ==================== 团队介绍 ====================

function getTeamIntro() {
  return localStorage.getItem('pigeon_team_intro') || '';
}

function setTeamIntro(text) {
  localStorage.setItem('pigeon_team_intro', text);
}

// ==================== 登录状态 ====================

// 设置登录状态
function setLoginSession(role, userInfo) {
  const session = { role: role, user: userInfo, time: Date.now() };
  localStorage.setItem('pigeon_session', JSON.stringify(session));
}

// 获取当前登录信息
function getLoginSession() {
  const data = localStorage.getItem('pigeon_session');
  return data ? JSON.parse(data) : null;
}

// 清除登录状态（退出）
function clearLoginSession() {
  localStorage.removeItem('pigeon_session');
}

// 检查是否已登录
function isLoggedIn() {
  return getLoginSession() !== null;
}

// 获取当前登录角色（'admin' 或 'user'）
function getLoginRole() {
  const session = getLoginSession();
  return session ? session.role : null;
}

// 页面加载时初始化数据
initData();

// ==================== 题库相关 ====================

// 获取所有题目
function getAllProblems() {
  return JSON.parse(localStorage.getItem('pigeon_problems')) || [];
}

// 通过 ID 获取题目
function getProblemById(id) {
  const problems = getAllProblems();
  return problems.find(function(p) { return p.id === id; });
}

// 按难度筛选
function getProblemsByDifficulty(difficulty) {
  const problems = getAllProblems();
  if (difficulty === '全部') return problems;
  return problems.filter(function(p) { return p.difficulty === difficulty; });
}

// 关键词搜索（标题）
function searchProblems(keyword) {
  const problems = getAllProblems();
  if (!keyword) return problems;
  return problems.filter(function(p) {
    return p.title.indexOf(keyword) !== -1 || p.id.indexOf(keyword.toUpperCase()) !== -1;
  });
}
