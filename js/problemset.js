/**
 * ========================================
 * 🕊️ 题库页面逻辑（分页版）
 * ========================================
 */

// ---------- 配置 ----------
var PAGE_SIZE = 10;
var currentPage = 1;
var allProblems = [];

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

// ---------- 显示管理中心左键 ----------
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

// ---------- 难度映射 ----------
function diffClass(difficulty) {
  var map = {
    '入门': 'ru-men',
    '普及-': 'pu-ji',
    '普及/提高-': 'pu-ti',
    '普及+/提高': 'pu-jia'
  };
  return map[difficulty] || '';
}

// ---------- 渲染题目列表（当前页） ----------
function renderProblems(list) {
  allProblems = list;
  var total = list.length;
  var totalPages = Math.ceil(total / PAGE_SIZE) || 1;

  // 确保当前页不越界
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  var start = (currentPage - 1) * PAGE_SIZE;
  var end = Math.min(start + PAGE_SIZE, total);
  var pageData = list.slice(start, end);

  var tbody = document.getElementById('problemTableBody');
  tbody.innerHTML = '';

  pageData.forEach(function(p) {
    var tr = document.createElement('tr');
    tr.setAttribute('data-id', p.id);
    tr.innerHTML =
      '<td style="font-weight:600;color:#2563eb;">' + p.id + '</td>' +
      '<td style="font-weight:500;color:#1a2744;">' + p.title + '</td>' +
      '<td><span class="badge-difficulty ' + diffClass(p.difficulty) + '">' + p.difficulty + '</span></td>';

    tr.addEventListener('click', function() {
      var cleanId = p.id.replace(/^T/i, '');
      window.open('https://www.acgo.cn/problemset/info/' + cleanId + '?teamCode=2043940847022313472', '_blank');
    });

    tbody.appendChild(tr);
  });

  if (pageData.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;padding:30px;color:#888;">暂无匹配的题目</td></tr>';
  }

  renderPagination(totalPages, total);
}

// ---------- 分页控件 ----------
function renderPagination(totalPages, total) {
  var container = document.getElementById('pagination');
  if (!container) return;

  var html = '';

  // 上一页
  html += '<button class="page-btn" id="prevPageBtn"' + (currentPage <= 1 ? ' disabled' : '') + '>‹</button>';

  // 页码（最多显示 5 个）
  var startPage = Math.max(1, currentPage - 2);
  var endPage = Math.min(totalPages, startPage + 4);
  if (endPage - startPage < 4) {
    startPage = Math.max(1, endPage - 4);
  }

  for (var i = startPage; i <= endPage; i++) {
    html += '<button class="page-btn' + (i === currentPage ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
  }

  // 下一页
  html += '<button class="page-btn" id="nextPageBtn"' + (currentPage >= totalPages ? ' disabled' : '') + '>›</button>';

  // 总数
  html += '<span class="page-info">共 ' + total + ' 题</span>';

  container.innerHTML = html;

  // 绑定页码点击
  container.querySelectorAll('[data-page]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      currentPage = parseInt(this.getAttribute('data-page'));
      renderProblems(allProblems);
    });
  });

  // 上一页/下一页
  var prevBtn = document.getElementById('prevPageBtn');
  var nextBtn = document.getElementById('nextPageBtn');
  if (prevBtn && !prevBtn.disabled) {
    prevBtn.addEventListener('click', function() {
      currentPage--;
      renderProblems(allProblems);
    });
  }
  if (nextBtn && !nextBtn.disabled) {
    nextBtn.addEventListener('click', function() {
      currentPage++;
      renderProblems(allProblems);
    });
  }
}

// ---------- 初始渲染 ----------
renderProblems(getAllProblems());

// ---------- 筛选交互 ----------
var searchInput = document.getElementById('searchInput');
var difficultyFilter = document.getElementById('difficultyFilter');

function filterProblems() {
  currentPage = 1; // 筛选后回到第一页
  var keyword = searchInput.value.trim();
  var difficulty = difficultyFilter.value;

  var result = searchProblems(keyword);
  if (difficulty !== '全部') {
    result = result.filter(function(p) { return p.difficulty === difficulty; });
  }
  renderProblems(result);
}

searchInput.addEventListener('input', filterProblems);
difficultyFilter.addEventListener('change', filterProblems);

// ---------- 退出登录 ----------
document.getElementById('logoutBtn').addEventListener('click', function() {
  clearLoginSession();
  window.location.href = 'login.html';
});
