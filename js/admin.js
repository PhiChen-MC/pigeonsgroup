/**
 * ========================================
 * 🕊️ 融合版逻辑（原型风格）
 * ========================================
 * 普通用户：显示首页视图
 * 管理员：可切换 首页 / 管理后台 两个视图
 * "管理中心"按钮权限控制
 */

// ==================== 安全检查 ====================
if (!isLoggedIn()) {
  window.location.href = 'login.html';
}

const session = getLoginSession();
const isAdmin = session.role === 'admin';

// ==================== 当前用户信息 ====================
let currentUser;
if (isAdmin) {
  currentUser = { name: '管理员', id: 'admin', score: '∞' };
} else {
  currentUser = getUserById(session.user.id);
}

// ==================== 填充右侧面板 ====================
document.getElementById('rightName').textContent = currentUser.name;
document.getElementById('rightRole').textContent = isAdmin ? '管理员' : '用户';
document.getElementById('rightScore').textContent = currentUser.score;

// ==================== 视图切换系统 ====================

// 显示管理后台左键（仅管理员）
if (isAdmin) {
  var adminLeftBtn = document.querySelector('.admin-only');
  if (adminLeftBtn) adminLeftBtn.style.display = '';
}

// 根据 hash 决定初始视图
if (window.location.hash === '#admin' && isAdmin) {
  switchView('admin');
} else {
  switchView('home');
}

function switchView(viewName) {
  // 隐藏所有视图
  document.querySelectorAll('.view').forEach(function(v) {
    v.style.display = 'none';
  });
  // 显示目标视图
  var target = document.querySelector('.view-' + viewName);
  if (target) target.style.display = '';

  // 更新左侧导航激活状态
  document.querySelectorAll('.view-tab').forEach(function(t) {
    t.classList.remove('active');
  });
  var activeTab = document.querySelector('.view-tab[data-view="' + viewName + '"]');
  if (activeTab) activeTab.classList.add('active');
}

// 左侧导航点击切换视图
document.querySelectorAll('.view-tab').forEach(function(tab) {
  tab.addEventListener('click', function(e) {
    e.preventDefault();
    var view = this.getAttribute('data-view');
    if (view) {
      switchView(view);
    }
  });
});

// ==================== 标题栏 "管理中心" 权限控制 ====================
document.querySelector('.manage-link').addEventListener('click', function(e) {
  e.preventDefault();
  if (isAdmin) {
    switchView('admin');
  } else {
    alert('❌ 无权限访问管理中心！');
  }
});

// ==================== 首页视图逻辑 ====================
document.getElementById('teamIntro').innerHTML = getTeamIntro();
document.getElementById('announcementText').innerHTML = getAnnouncement();

// 公告折叠
var announcementToggle = document.getElementById('announcementToggle');
var announcementBody = document.getElementById('announcementBody');
var toggleIcon = document.getElementById('toggleIcon');

if (announcementToggle) {
  announcementToggle.addEventListener('click', function() {
    announcementBody.classList.toggle('hidden');
    toggleIcon.classList.toggle('collapsed');
  });
}

// ==================== 修改密码弹窗 ====================
var pwdModal = document.getElementById('pwdModal');
var changePwdBtn = document.getElementById('changePwdBtn');
var cancelChangePwd = document.getElementById('cancelChangePwd');
var confirmChangePwd = document.getElementById('confirmChangePwd');

if (changePwdBtn) {
  changePwdBtn.addEventListener('click', function() {
    pwdModal.classList.add('show');
  });
}

if (cancelChangePwd) {
  cancelChangePwd.addEventListener('click', function() {
    pwdModal.classList.remove('show');
  });
}

if (confirmChangePwd) {
  confirmChangePwd.addEventListener('click', function() {
    var oldPwd = document.getElementById('oldPwd').value.trim();
    var newPwd = document.getElementById('newPwd').value.trim();
    var confirmPwd = document.getElementById('confirmPwd').value.trim();

    if (!oldPwd || !newPwd || !confirmPwd) {
      alert('请填写所有字段！');
      return;
    }

    if (newPwd !== confirmPwd) {
      alert('两次输入的新密码不一致！');
      return;
    }

    if (newPwd.length < 4) {
      alert('新密码至少4位哦！');
      return;
    }

    var success = false;
    if (isAdmin) {
      success = changeAdminPassword(oldPwd, newPwd);
    } else {
      success = changeUserPassword(currentUser.id, oldPwd, newPwd);
    }

    if (success) {
      alert('✅ 密码修改成功！请重新登录。');
      clearLoginSession();
      window.location.href = 'login.html';
    } else {
      alert('❌ 旧密码不正确！');
    }
  });
}

// ==================== 退出登录 ====================
document.getElementById('logoutBtn').addEventListener('click', function() {
  clearLoginSession();
  window.location.href = 'login.html';
});

// ==================== 管理后台逻辑 ====================

function showMsg(id, text) {
  var el = document.getElementById(id);
  if (el) {
    el.textContent = text;
    el.style.display = 'block';
  }
}

function hideMsg(id) {
  var el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

// ---------- 1. 创建用户 ----------
var createUserBtn = document.getElementById('createUserBtn');
if (createUserBtn) {
  createUserBtn.addEventListener('click', function() {
    var name = document.getElementById('newUserName').value.trim();
    var id = document.getElementById('newUserId').value.trim();
    var pwd = document.getElementById('newUserPwd').value.trim();

    if (!name || !id || !pwd) {
      showMsg('createErrorMsg', '请填写完整信息！');
      hideMsg('createMsg');
      return;
    }

    if (createUser(name, id, pwd)) {
      showMsg('createMsg', '✅ 用户 "' + name + '" 创建成功！ID: ' + id);
      hideMsg('createErrorMsg');
      document.getElementById('newUserName').value = '';
      document.getElementById('newUserId').value = '';
      document.getElementById('newUserPwd').value = '';
      renderUserTable();
    } else {
      showMsg('createErrorMsg', '❌ ID "' + id + '" 已存在，请换一个！');
      hideMsg('createMsg');
    }
  });
}

// ---------- 2. 发布公告 ----------
var currentAnnouncement = document.getElementById('currentAnnouncement');
if (currentAnnouncement) currentAnnouncement.innerHTML = getAnnouncement();

var saveAnnouncementBtn = document.getElementById('saveAnnouncementBtn');
if (saveAnnouncementBtn) {
  saveAnnouncementBtn.addEventListener('click', function() {
    var text = document.getElementById('announcementInput').value.trim();
    if (!text) {
      alert('公告内容不能为空！');
      return;
    }
    setAnnouncement(text);
    document.getElementById('currentAnnouncement').innerHTML = text;
    document.getElementById('announcementInput').value = '';
    document.getElementById('announcementText').innerHTML = text;
    showMsg('announcementMsg', '✅ 公告发布成功！');
    setTimeout(function() { hideMsg('announcementMsg'); }, 3000);
  });
}

// ---------- 3. 修改团队介绍 ----------
var currentTeamIntro = document.getElementById('currentTeamIntro');
if (currentTeamIntro) currentTeamIntro.innerHTML = getTeamIntro();

var saveTeamIntroBtn = document.getElementById('saveTeamIntroBtn');
if (saveTeamIntroBtn) {
  saveTeamIntroBtn.addEventListener('click', function() {
    var text = document.getElementById('teamIntroInput').value.trim();
    if (!text) {
      alert('团队介绍不能为空！');
      return;
    }
    setTeamIntro(text);
    document.getElementById('currentTeamIntro').innerHTML = text;
    document.getElementById('teamIntroInput').value = '';
    document.getElementById('teamIntro').innerHTML = text;
    showMsg('teamIntroMsg', '✅ 团队介绍更新成功！');
    setTimeout(function() { hideMsg('teamIntroMsg'); }, 3000);
  });
}

// ---------- 4. 用户列表 ----------
function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderUserTable() {
  var users = getAllUsers();
  var tbody = document.getElementById('userTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  if (users.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#888;">暂无用户</td></tr>';
    return;
  }

  users.forEach(function(user) {
    var tr = document.createElement('tr');

    var tdName = document.createElement('td');
    tdName.textContent = user.name;
    tr.appendChild(tdName);

    var tdId = document.createElement('td');
    tdId.textContent = user.id;
    tr.appendChild(tdId);

    var tdPwd = document.createElement('td');
    tdPwd.textContent = user.password;
    tr.appendChild(tdPwd);

    var tdScore = document.createElement('td');
    tdScore.textContent = user.score;
    tr.appendChild(tdScore);

    var tdAction = document.createElement('td');
    var delBtn = document.createElement('button');
    delBtn.className = 'btn btn-danger btn-small';
    delBtn.textContent = '删除';
    delBtn.addEventListener('click', function() {
      if (confirm('确定要删除ID为 "' + user.id + '" 的用户吗？')) {
        deleteUser(user.id);
        renderUserTable();
      }
    });
    tdAction.appendChild(delBtn);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
}

renderUserTable();

// ---------- 5. 管理积分 ----------
var updateScoreBtn = document.getElementById('updateScoreBtn');
if (updateScoreBtn) {
  updateScoreBtn.addEventListener('click', function() {
    var id = document.getElementById('scoreUserId').value.trim();
    var score = parseInt(document.getElementById('scoreValue').value);

    if (!id) {
      showMsg('scoreErrorMsg', '请输入用户ID！');
      hideMsg('scoreMsg');
      return;
    }

    if (isNaN(score)) {
      showMsg('scoreErrorMsg', '请输入有效的积分数字！');
      hideMsg('scoreMsg');
      return;
    }

    if (updateScore(id, score)) {
      showMsg('scoreMsg', '✅ 用户 ' + id + ' 的积分已更新为 ' + score);
      hideMsg('scoreErrorMsg');
      document.getElementById('scoreUserId').value = '';
      document.getElementById('scoreValue').value = '';
      renderUserTable();
    } else {
      showMsg('scoreErrorMsg', '❌ 找不到ID为 "' + id + '" 的用户！');
      hideMsg('scoreMsg');
    }
  });
}

// ---------- 6. 修改管理员密码 ----------
var adminChangePwdBtn = document.getElementById('adminChangePwdBtn');
if (adminChangePwdBtn) {
  adminChangePwdBtn.addEventListener('click', function() {
    var oldPwd = document.getElementById('adminOldPwd').value.trim();
    var newPwd = document.getElementById('adminNewPwd').value.trim();

    if (!oldPwd || !newPwd) {
      showMsg('pwdErrorMsg', '请填写旧密码和新密码！');
      hideMsg('pwdMsg');
      return;
    }

    if (newPwd.length < 4) {
      showMsg('pwdErrorMsg', '新密码至少4位！');
      hideMsg('pwdMsg');
      return;
    }

    if (changeAdminPassword(oldPwd, newPwd)) {
      showMsg('pwdMsg', '✅ 密码修改成功！');
      hideMsg('pwdErrorMsg');
      document.getElementById('adminOldPwd').value = '';
      document.getElementById('adminNewPwd').value = '';
    } else {
      showMsg('pwdErrorMsg', '❌ 旧密码不正确！');
      hideMsg('pwdMsg');
    }
  });
}
