/**
 * ========================================
 * 🕊️ 登录页逻辑（原型风格）
 * ========================================
 * 所有用户统一使用 用户名 + 密码登录
 * 登录成功/失败均弹窗提示
 */

// ---------- 获取元素 ----------
const userIdInput = document.getElementById('userId');
const userPwdInput = document.getElementById('userPassword');
const loginBtn = document.getElementById('loginBtn');
const errorMsg = document.getElementById('errorMsg');

// ---------- 如果已经登录，自动跳转 ----------
if (isLoggedIn()) {
  window.location.href = 'admin.html';
}

// ---------- 点击登录 ----------
loginBtn.addEventListener('click', function() {
  const id = userIdInput.value.trim();
  const password = userPwdInput.value.trim();

  if (!id || !password) {
    errorMsg.textContent = '请填写用户名和密码！';
    errorMsg.style.display = 'block';
    return;
  }

  errorMsg.style.display = 'none';

  const user = checkUserLogin(id, password);
  if (!user) {
    alert('❌ 登录失败！用户名或密码错误，请重新输入。');
    return;
  }

  // admin123 用户登录时给予管理员权限
  if (id === 'admin123') {
    setLoginSession('admin', { username: 'admin123' });
  } else {
    setLoginSession('user', user);
  }

  alert('✅ 登录成功！欢迎回来，' + user.name + '！');
  window.location.href = 'admin.html';
});

// ---------- 按回车登录 ----------
document.addEventListener('keyup', function(e) {
  if (e.key === 'Enter') {
    loginBtn.click();
  }
});
