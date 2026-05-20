/**
 * ========================================
 * 🕊️ 积分排名页逻辑（原型风格）
 * ========================================
 */

// ---------- 安全检查 ----------
if (!isLoggedIn()) {
  window.location.href = 'login.html';
}

const session = getLoginSession();
const isAdmin = session.role === 'admin';

// ---------- 显示用户信息 ----------
let currentUser;
if (isAdmin) {
  currentUser = { name: '管理员', id: 'admin', score: '∞' };
} else {
  currentUser = getUserById(session.user.id);
}

document.getElementById('rightName').textContent = currentUser.name;
document.getElementById('rightRole').textContent = isAdmin ? '管理员' : '用户';
document.getElementById('rightScore').textContent = currentUser.score;

// ---------- 显示管理员左键 ----------
if (isAdmin) {
  var adminBtn = document.querySelector('.admin-only');
  if (adminBtn) adminBtn.style.display = '';
}

// ---------- 标题栏"管理中心"权限控制 ----------
var manageLink = document.querySelector('.manage-link');
if (manageLink) {
  manageLink.addEventListener('click', function(e) {
    e.preventDefault();
    if (isAdmin) {
      window.location.href = 'admin.html#admin';
    } else {
      alert('❌ 无权限访问管理中心！');
    }
  });
}

// ---------- 生成排行榜 ----------
function renderRanking() {
  const ranking = getScoreRanking();
  const list = document.getElementById('rankingList');
  list.innerHTML = '';

  ranking.forEach(function(user, index) {
    const li = document.createElement('li');
    li.className = 'ranking-item';
    li.innerHTML =
      '<span class="rank-num">' + (index + 1) + '</span>' +
      '<span class="rank-avatar-circle"></span>' +
      '<span class="rank-name">' + user.name + '</span>' +
      '<span class="rank-score">' + user.score + ' 分</span>';
    list.appendChild(li);
  });

  if (ranking.length === 0) {
    list.innerHTML = '<li style="padding:20px;color:#888;text-align:center;">暂无用户数据</li>';
  }
}

renderRanking();

// ---------- 退出登录 ----------
document.getElementById('logoutBtn').addEventListener('click', function() {
  clearLoginSession();
  window.location.href = 'login.html';
});
