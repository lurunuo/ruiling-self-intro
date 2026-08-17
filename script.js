// 个人技术作品集 - 交互脚本

(function() {
  'use strict';

  // ===== Cloud 配置 =====
  // 从平台生成的 client.ts 获取 Supabase URL 和项目 ID
  var supabaseUrl = '';
  var projectUrlId = '';

  // 尝试动态加载 client.ts
  try {
    if (typeof window !== 'undefined' && window.MEOO_CONFIG) {
      supabaseUrl = window.MEOO_CONFIG.meoo_app_access_url || window.location.origin + '/sb-api';
    } else {
      supabaseUrl = window.location.origin + '/sb-api';
    }
    // projectUrlId 需要从环境变量或配置中获取，这里使用默认值
    projectUrlId = window.MEOO_CONFIG?.oneday_app_id || '';
  } catch (e) {
    supabaseUrl = window.location.origin + '/sb-api';
  }

  // ===== DOM 元素 =====
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navMobile = document.getElementById('navMobile');
  const backToTop = document.getElementById('backToTop');

  // ===== 导航栏滚动效果 =====
  function handleScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ===== 移动端菜单切换 =====
  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navMobile.classList.toggle('active');
    });

    // 点击导航链接后关闭菜单
    const mobileLinks = navMobile.querySelectorAll('a');
    mobileLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navMobile.classList.remove('active');
      });
    });
  }

  // ===== 平滑滚动 =====
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== 回到顶部 =====
  if (backToTop) {
    backToTop.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ===== 滚动动画 =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 观察需要动画的元素
  document.querySelectorAll('.section-header, .project-card, .article-card, .tech-category, .case-study').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  // 添加动画类样式
  const style = document.createElement('style');
  style.textContent = `
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  // ===== 技能卡片动画 =====
  const skillObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-card, .tech-item').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    skillObserver.observe(el);
  });

  // ===== 项目卡片动画 =====
  const projectObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 150);
        projectObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.project-card').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    projectObserver.observe(el);
  });

  // ===== 案例研究卡片动画 =====
  const caseStudyObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 150);
        caseStudyObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.case-study').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    caseStudyObserver.observe(el);
  });

  // ===== 文章卡片动画 =====
  const articleObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        articleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.article-card').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    articleObserver.observe(el);
  });

  // ===== 时间线动画 =====
  const timelineObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.timeline-item').forEach(function(item, index) {
          setTimeout(function() {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
          }, index * 200);
        });
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const timeline = document.querySelector('.timeline');
  if (timeline) {
    timeline.querySelectorAll('.timeline-item').forEach(function(item) {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-20px)';
      item.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    });
    timelineObserver.observe(timeline);
  }

  // ===== 导航高亮 =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .nav-link-mobile');

  function highlightNav() {
    const scrollPos = window.scrollY + header.offsetHeight + 100;
    
    sections.forEach(function(section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(function(link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ===== 图片懒加载 =====
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function(img) {
      imageObserver.observe(img);
    });
  }

  // ===== 性能优化：防抖函数 =====
  function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
      const context = this;
      const args = arguments;
      const later = function() {
        timeout = null;
        func.apply(context, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // 使用防抖优化滚动事件
  const debouncedScroll = debounce(function() {
    // 可以在这里添加其他滚动相关的逻辑
  }, 100);

  window.addEventListener('scroll', debouncedScroll, { passive: true });

  // ===== 视频/GIF 模态弹窗 =====
  const videoModal = document.getElementById('videoModal');
  const videoModalBackdrop = document.getElementById('videoModalBackdrop');
  const videoModalClose = document.getElementById('videoModalClose');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalBody = document.getElementById('videoModalBody');
  let currentMedia = null; // 统一变量名，可存 video 或 img

  // 打开媒体模态（支持 MP4 视频和 GIF 动图）
  function openVideoModal(src, title) {
    if (!videoModal) return;

    // 设置标题
    videoModalTitle.textContent = title || '项目视频';

    // 清空旧内容
    videoModalBody.innerHTML = '';

    // 检测媒体类型：GIF 用 img，MP4 用 video
    var isGif = src.toLowerCase().endsWith('.gif');

    if (isGif) {
      // 创建 img 元素用于 GIF
      var img = document.createElement('img');
      img.src = src;
      img.alt = title || '项目动图';

      // 加载完成后根据自然宽高比判断横屏/竖屏
      img.onload = function() {
        var ratio = img.naturalWidth / img.naturalHeight;
        if (ratio > 1.2) {
          img.classList.add('video-landscape');
        } else if (ratio < 0.8) {
          img.classList.add('video-portrait');
        }
      };

      // 加载失败提示
      img.onerror = function() {
        videoModalBody.innerHTML =
          '<div style="color:#fff;text-align:center;padding:3rem 1rem;">' +
          '<p style="font-size:1rem;margin-bottom:0.5rem;">动图加载失败</p>' +
          '<p style="font-size:0.75rem;color:rgba(255,255,255,0.5);">请确认 videos 目录下存在对应的 GIF 文件</p>' +
          '</div>';
      };

      videoModalBody.appendChild(img);
      currentMedia = img;
    } else {
      // 创建 video 元素用于 MP4
      var video = document.createElement('video');
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';

      // 加载元数据后根据宽高比判断横屏/竖屏
      video.addEventListener('loadedmetadata', function() {
        var ratio = video.videoWidth / video.videoHeight;
        if (ratio > 1.2) {
          video.classList.add('video-landscape');
        } else if (ratio < 0.8) {
          video.classList.add('video-portrait');
        }
      });

      // 视频加载失败提示
      video.addEventListener('error', function() {
        videoModalBody.innerHTML =
          '<div style="color:#fff;text-align:center;padding:3rem 1rem;">' +
          '<p style="font-size:1rem;margin-bottom:0.5rem;">视频加载失败</p>' +
          '<p style="font-size:0.75rem;color:rgba(255,255,255,0.5);">请确认 videos 目录下存在对应的 MP4 文件</p>' +
          '</div>';
      });

      videoModalBody.appendChild(video);
      currentMedia = video;
    }

    // 显示模态
    videoModal.classList.add('active');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // 关闭媒体模态
  function closeVideoModal() {
    if (!videoModal) return;

    videoModal.classList.remove('active');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // 清理当前媒体资源
    if (currentMedia) {
      if (currentMedia.tagName === 'VIDEO') {
        currentMedia.pause();
        currentMedia.src = '';
        currentMedia.load();
      }
      currentMedia = null;
    }

    // 延迟清空 DOM
    setTimeout(function() {
      if (videoModalBody && !videoModal.classList.contains('active')) {
        videoModalBody.innerHTML = '';
      }
    }, 300);
  }

  // 绑定媒体入口点击（同时支持 data-video 和 data-gif）
  document.querySelectorAll('.video-trigger').forEach(function(trigger) {
    trigger.addEventListener('click', function(e) {
      // 避免图片拖拽行为干扰
      e.preventDefault();
      // 优先读取 data-gif，其次 data-video
      var src = this.getAttribute('data-gif') || this.getAttribute('data-video');
      var title = this.getAttribute('data-title') || '项目视频';
      if (src) {
        openVideoModal(src, title);
      }
    });

    // 键盘 Enter/Space 触发（无障碍）
    trigger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  // 关闭按钮
  if (videoModalClose) {
    videoModalClose.addEventListener('click', closeVideoModal);
  }

  // 点击背景关闭
  if (videoModalBackdrop) {
    videoModalBackdrop.addEventListener('click', closeVideoModal);
  }

  // ESC 键关闭
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
      closeVideoModal();
    }
  });

  // ===== 初始化 =====
  document.addEventListener('DOMContentLoaded', function() {
    // 触发一次滚动处理，确保初始状态正确
    handleScroll();
    highlightNav();
  });

})();
