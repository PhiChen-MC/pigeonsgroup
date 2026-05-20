/**
 * ========================================
 * 🕊️ 主页逻辑
 * ========================================
 * 负责：显示团队介绍、公告、用户信息、修改密码、退出
 */

// ---------- 安全检查 ----------
if (!isLoggedIn()) {
  window.location.href = 'login.html';
}

const session = getLoginSession();

// 如果是管理员也能看主页，显示管理员信息
let currentUser = null;
if (session.role === 'user') {
  // 重新获取最新的用户数据（积分可能被管理员改了）
  currentUser = getUserById(session.user.id);
} else {
  // 管理员访问主页
  currentUser = { name: '管理员', id: 'admin', score: '∞' };
}

// ---------- 如果是管理员，导航栏加上"管理后台"链接 ----------
if (session.role === 'admin') {
  const navLinks = document.querySelector('.nav-links');
  const adminLink = document.createElement('a');
  adminLink.href = 'index.html';
  adminLink.textContent = '管理后台';
  navLinks.appendChild(adminLink);
}

// ---------- 填充页面信息 ----------
document.getElementById('teamIntro').textContent = getTeamIntro();
document.getElementById('announcementText').textContent = getAnnouncement();
document.getElementById('userName').textContent = currentUser.name;
document.getElementById('userIdDisplay').textContent = 'ID: ' + currentUser.id;
document.getElementById('userScore').textContent = currentUser.score;

// ---------- 公告折叠功能 ----------
const announcementToggle = document.getElementById('announcementToggle');
const announcementBody = document.getElementById('announcementBody');
const toggleIcon = document.getElementById('toggleIcon');

announcementToggle.addEventListener('click', function() {
  announcementBody.classList.toggle('hidden');
  toggleIcon.classList.toggle('collapsed');
});

// ---------- 修改密码弹窗 ----------
const pwdModal = document.getElementById('pwdModal');
const changePwdBtn = document.getElementById('changePwdBtn');
const cancelChangePwd = document.getElementById('cancelChangePwd');
const confirmChangePwd = document.getElementById('confirmChangePwd');

changePwdBtn.addEventListener('click', function() {
  pwdModal.classList.add('show');
});

cancelChangePwd.addEventListener('click', function() {
  pwdModal.classList.remove('show');
});

confirmChangePwd.addEventListener('click', function() {
  const oldPwd = document.getElementById('oldPwd').value.trim();
  const newPwd = document.getElementById('newPwd').value.trim();
  const confirmPwd = document.getElementById('confirmPwd').value.trim();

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

  // 根据角色调用不同的改密码函数
  let success = false;
  if (session.role === 'admin') {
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

// ---------- 退出登录 ----------
document.getElementById('logoutBtn').addEventListener('click', function() {
  clearLoginSession();
  window.location.href = 'login.html';
});
