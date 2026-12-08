/**
 * Minimal i18n scaffold. Default UI language is English.
 * Add more locales by adding a new key (e.g. "vi") with the same shape.
 */
(function (global) {
  'use strict';

  const STRINGS = {
    en: {
      appName: 'Password Manager',
      tagline: 'Your private password vault.',
      createVault: 'Create Vault',
      unlockVault: 'Unlock Vault',
      cannotRecover: 'Your Master Password protects your vault. We cannot recover it for you.',
      neverShare: 'Never share your Master Password.',
      neverStoreInEntries: 'Never store your Master Password in your password entries.',
      vault: 'Vault',
      favorites: 'Favorites',
      recent: 'Recent',
      security: 'Security',
      settings: 'Settings',
      lockNow: 'Lock Now',
      searchPlaceholder: 'Search passwords...',
      addPassword: '+ Add Password',
      theme: 'Theme',
      language: 'Language',
      autoLock: 'Auto Lock',
      clipboardAutoClear: 'Clipboard auto-clear',
      changeMasterPassword: 'Change Master Password',
      backupVault: 'Backup Vault',
      importVault: 'Import Vault',
      exportVault: 'Export Vault',
      deleteVault: 'Delete Vault',
      about: 'About'
    },
    vi: {
      appName: 'Trình Quản Lý Mật Khẩu',
      tagline: 'Kho lưu trữ mật khẩu riêng tư của bạn.',
      createVault: 'Tạo Kho Mật Khẩu',
      unlockVault: 'Mở Khóa Kho',
      cannotRecover: 'Mật Khẩu Chính bảo vệ kho của bạn. Chúng tôi không thể khôi phục nó giúp bạn.',
      neverShare: 'Không bao giờ chia sẻ Mật Khẩu Chính.',
      neverStoreInEntries: 'Không bao giờ lưu Mật Khẩu Chính vào các mục mật khẩu.',
      vault: 'Kho Mật Khẩu',
      favorites: 'Yêu Thích',
      recent: 'Gần Đây',
      security: 'Bảo Mật',
      settings: 'Cài Đặt',
      lockNow: 'Khóa Ngay',
      searchPlaceholder: 'Tìm kiếm mật khẩu...',
      addPassword: '+ Thêm Mật Khẩu',
      theme: 'Giao Diện',
      language: 'Ngôn Ngữ',
      autoLock: 'Tự Động Khóa',
      clipboardAutoClear: 'Xóa nhanh khay nhớ tạm',
      changeMasterPassword: 'Đổi Mật Khẩu Chính',
      backupVault: 'Sao Lưu Kho',
      importVault: 'Nhập Kho',
      exportVault: 'Xuất Kho',
      deleteVault: 'Xóa Kho',
      about: 'Giới Thiệu'
    },
    es: {
      appName: 'Gestor de Contraseñas',
      tagline: 'Tu bóveda de contraseñas privada.',
      createVault: 'Crear Bóveda',
      unlockVault: 'Desbloquear Bóveda',
      cannotRecover: 'Tu contraseña maestra protege tu bóveda. No podemos recuperarla por ti.',
      neverShare: 'Nunca compartas tu contraseña maestra.',
      neverStoreInEntries: 'Nunca guardes tu contraseña maestra en tus entradas.',
      vault: 'Bóveda',
      favorites: 'Favoritos',
      recent: 'Recientes',
      security: 'Seguridad',
      settings: 'Ajustes',
      lockNow: 'Bloquear',
      searchPlaceholder: 'Buscar contraseñas...',
      addPassword: '+ Añadir Contraseña',
      theme: 'Tema',
      language: 'Idioma',
      autoLock: 'Bloqueo automático',
      clipboardAutoClear: 'Borrado automático del portapapeles',
      changeMasterPassword: 'Cambiar contraseña maestra',
      backupVault: 'Respaldar Bóveda',
      importVault: 'Importar Bóveda',
      exportVault: 'Exportar Bóveda',
      deleteVault: 'Eliminar Bóveda',
      about: 'Acerca de'
    },
    fr: {
      appName: 'Gestionnaire de Mots de Passe',
      tagline: 'Votre coffre-fort de mots de passe privé.',
      createVault: 'Créer le Coffre',
      unlockVault: 'Déverrouiller le Coffre',
      cannotRecover: 'Votre mot de passe maître protège votre coffre. Nous ne pouvons pas le récupérer.',
      neverShare: 'Ne partagez jamais votre mot de passe maître.',
      neverStoreInEntries: 'Ne stockez jamais votre mot de passe maître dans vos entrées.',
      vault: 'Coffre',
      favorites: 'Favoris',
      recent: 'Récent',
      security: 'Sécurité',
      settings: 'Paramètres',
      lockNow: 'Verrouiller',
      searchPlaceholder: 'Rechercher des mots de passe...',
      addPassword: '+ Ajouter',
      theme: 'Thème',
      language: 'Langue',
      autoLock: 'Verrouillage auto',
      clipboardAutoClear: 'Effacement auto du presse-papiers',
      changeMasterPassword: 'Modifier le mot de passe maître',
      backupVault: 'Sauvegarder',
      importVault: 'Importer',
      exportVault: 'Exporter',
      deleteVault: 'Supprimer le coffre',
      about: 'À propos'
    },
    de: {
      appName: 'Passwort-Manager',
      tagline: 'Ihr privater Passworttresor.',
      createVault: 'Tresor erstellen',
      unlockVault: 'Tresor entsperren',
      cannotRecover: 'Ihr Master-Passwort schützt Ihren Tresor. Wir können es nicht wiederherstellen.',
      neverShare: 'Teilen Sie niemals Ihr Master-Passwort.',
      neverStoreInEntries: 'Speichern Sie Ihr Master-Passwort niemals in Einträgen.',
      vault: 'Tresor',
      favorites: 'Favoriten',
      recent: 'Kürzlich',
      security: 'Sicherheit',
      settings: 'Einstellungen',
      lockNow: 'Sperren',
      searchPlaceholder: 'Passwörter durchsuchen...',
      addPassword: '+ Passwort hinzufügen',
      theme: 'Thema',
      language: 'Sprache',
      autoLock: 'Automatische Sperre',
      clipboardAutoClear: 'Zwischenablage automatisch leeren',
      changeMasterPassword: 'Master-Passwort ändern',
      backupVault: 'Tresor sichern',
      importVault: 'Tresor importieren',
      exportVault: 'Tresor exportieren',
      deleteVault: 'Tresor löschen',
      about: 'Über'
    },
    ja: {
      appName: 'パスワードマネージャー',
      tagline: 'プライベートパスワードボルト。',
      createVault: 'ボルトを作成',
      unlockVault: 'ボルトのロック解除',
      cannotRecover: 'マスターパスワードはボルトを保護します。回復することはできません。',
      neverShare: 'マスターパスワードを絶対に共有しないでください。',
      neverStoreInEntries: 'エントリにマスターパスワードを保存しないでください。',
      vault: 'ボルト',
      favorites: 'お気に入り',
      recent: '最近',
      security: 'セキュリティ',
      settings: '設定',
      lockNow: 'ロックする',
      searchPlaceholder: 'パスワードを検索...',
      addPassword: '+ パスワードを追加',
      theme: 'テーマ',
      language: '言語',
      autoLock: '自動ロック',
      clipboardAutoClear: 'クリップボードの自動消去',
      changeMasterPassword: 'マスターパスワードの変更',
      backupVault: 'バックアップ',
      importVault: 'インポート',
      exportVault: 'エクスポート',
      deleteVault: 'ボルトの削除',
      about: '情報'
    },
    zh: {
      appName: '密码管理器',
      tagline: '您的私密密码保险箱。',
      createVault: '创建保险箱',
      unlockVault: '解锁保险箱',
      cannotRecover: '主密码保护您的保险箱，我们无法为您找回。',
      neverShare: '切勿分享您的主密码。',
      neverStoreInEntries: '切勿将主密码存储在密码条目中。',
      vault: '保险箱',
      favorites: '收藏',
      recent: '最近',
      security: '安全',
      settings: '设置',
      lockNow: '立即锁定',
      searchPlaceholder: '搜索密码...',
      addPassword: '+ 添加密码',
      theme: '主题',
      language: '语言',
      autoLock: '自动锁定',
      clipboardAutoClear: '剪贴板自动清除',
      changeMasterPassword: '修改主密码',
      backupVault: '备份保险箱',
      importVault: '导入保险箱',
      exportVault: '导出保险箱',
      deleteVault: '删除保险箱',
      about: '关于'
    }
  };

  let current = 'en';

  function t(key) {
    return (STRINGS[current] && STRINGS[current][key]) || STRINGS.en[key] || key;
  }

  function setLocale(locale) {
    if (STRINGS[locale]) current = locale;
  }

  function getLocale() {
    return current;
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (translated) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          if (el.hasAttribute('placeholder')) el.placeholder = translated;
        } else {
          el.textContent = translated;
        }
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = t(key);
      if (translated) el.placeholder = translated;
    });
  }

  function setLocaleWithDOM(locale) {
    setLocale(locale);
    try { localStorage.setItem('pv-lang', locale); } catch(e) {}
    applyTranslations();
  }

  // Auto apply saved lang on boot
  try {
    const saved = localStorage.getItem('pv-lang');
    if (saved && STRINGS[saved]) {
      current = saved;
    }
  } catch(e) {}

  window.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    const langSelect = document.getElementById('setting-language');
    if (langSelect) {
      langSelect.value = current;
      langSelect.addEventListener('change', (e) => {
        setLocaleWithDOM(e.target.value);
      });
    }
  });

  global.I18N = { t, setLocale: setLocaleWithDOM, getLocale, locales: Object.keys(STRINGS), applyTranslations };
})(window);
