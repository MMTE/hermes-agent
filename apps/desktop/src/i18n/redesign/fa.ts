import type { RedesignOverlay } from './types'

// فارسی — wording overlay for the redesigned shell (Chats/Agents/Library/Routines wording).
// Base catalog falls back to English; this overlay carries the visible shell's Farsi.

export const faRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc:
      'این صندوق نتایجی را نشان می‌دهد که روتین‌های این ایجنت اینجا می‌فرستند. تنظیمات تحویل و اجراهای اخیر هر روتین را در روتین‌ها ببینید.',
    newResultsTitle: (count: number) => `${count.toLocaleString('fa-IR')} نتیجهٔ جدید روتین`
  },
  gatewayAutostart: {
    changeLater: 'می‌توانید این را هر زمان در تنظیمات ← سیستم ← راه‌اندازی تغییر دهید.'
  },
  sharedMetrics: {
    collectedReliability:
      'سلامت اپ: خرابی‌ها، سرعت شروع و پاسخ، به‌روزرسانی‌ها، اتصال‌های پیام‌رسانی، چند ماشین از هر نوع وصل کرده‌اید، چگونه وارد و راه‌اندازی می‌شوند و آیا اتصال کار می‌کند',
    collectedMilestones: 'راه‌اندازی: کدام گام‌ها تمام شد، اتصال فراهم‌کننده‌ها، چند مهارت، افزونه و روتین',
    sending:
      'اگر اشتراک بگذارید، Hermes روزی یک‌بار آمار را با یک شناسهٔ تصادفی برای این ایجنت به Nous می‌فرستد. به‌جز یک یادداشت یک‌باره‌ی نصب، آمارِ پیش از موافقت شما هرگز ارسال نمی‌شود. هر زمان در تنظیمات قابل تغییر است.',
    sendDesc:
      'فقط شمارنده‌ها، روزی یک‌بار با شناسهٔ تصادفی این ایجنت. هرگز پیام‌ها، فایل‌ها، مسیرها یا متن خطاهای شما.',
    consentBody:
      'Hermes می‌تواند بشمارد چگونه از آن استفاده می‌کنید: طول گفت‌وگو، کدام مدل‌ها و ابزارها اجرا می‌شوند و کجا چیزی شکست می‌خورد. هرگز پیام‌ها، فایل‌ها، مسیرها یا متن خطاهای شما را ثبت نمی‌کند.',
    collectedActivity: 'گفت‌وگوها: طول، نتیجه، نوع خطا، زمان فعال در روز'
  },
  appTour: {
    capabilities: {
      text: 'مهارت‌ها، ابزارها و افزونه‌هایی که ایجنت شما می‌تواند استفاده کند. از اینجا بیشتر اضافه کنید.'
    },
    messaging: {
      text: 'از تلگرام، اسلک، دیسکورد و بیشتر به ایجنت خود برسید.'
    },
    newSession: {
      text: 'هر گفت‌گوی جدید بافتار خودش را دارد. برای هر کار یکی بسازید.'
    }
  },
  firstRun: {
    intro: {
      greeting: 'سلام، من ایجنت شما هستم.'
    },
    guide: {
      upgradeRequired:
        'Hermes روی این ماشین برای راه‌اندازی بدون گفت‌وگو نیاز به به‌روزرسانی دارد. روی آن ماشین hermes update را اجرا کنید، Hermes را ری‌استارت کنید و دوباره تلاش کنید. گفت‌وگوهای شما دست‌نخورده می‌مانند.'
    }
  },
  connectors: {
    disclaimer: 'اتصال اختیاری است. فقط اپ‌هایی را مجاز کنید که می‌خواهید ایجنت استفاده کند.',
    namedAccount: (app: string, alias: string) => `ایجنت این حساب ${app} را ${alias} نامید.`,
    unavailable: 'اتصال‌ها برای این گفت‌وگو در دسترس نیستند.'
  },
  catalog: {
    toolsets: {
      mostUsedBlurb: 'مجموعه‌ابزارهایی که این ایجنت بیشترین استفاده را از آن‌ها دارد.',
      essentialsBlurb: 'ابزارهایی برای کارهای روزمرهٔ ایجنت.',
      themes: {
        recall: {
          blurb: 'آنچه ایجنت به یاد دارد و مهارت‌ها و تاریخچه‌ای که می‌تواند جست‌وجو کند.'
        },
        more: {
          blurb: 'هر چیز دیگری که این ایجنت می‌تواند روشن کند.'
        }
      }
    },
    installDescription: 'این مهارت در گفت‌وگوهای جدید در دسترس خواهد بود. فقط منابعی را که اعتماد دارید نصب کنید.',
    installHint: 'پیش از نصب، منبع را بازبینی کنید. تغییرها روی گفت‌وگوهای جدید اعمال می‌شوند.'
  },
  connectorsPage: {
    page: {
      noMatchBody: 'چیزی اینجا مطابقت ندارد. سرور MCP خودتان را اضافه کنید تا ابزارهای بیشتری به ایجنت بدهید.'
    },
    dialog: {
      disconnectBody:
        'این حساب را برای همهٔ ایجنت‌هایی که از همان حساب Nous استفاده می‌کنند قطع می‌کند، نه فقط این ایجنت را. هر زمان می‌توانید دوباره وصل شوید.',
      appSwitch: (name: string) => `ایجنت می‌تواند از ${name} استفاده کند`,
      nousLine: 'اپ‌های Nous از حساب شما پیروی می‌کنند، نه از ایجنت.',
      rulesSignIn: 'برای تغییر آنچه ایجنت اینجا مجاز است انجام دهد، وارد شوید.'
    },
    accounts: {
      removeBody:
        'این حساب متصل را برای همهٔ ایجنت‌هایی که از همان حساب Nous استفاده می‌کنند حذف می‌کند، نه فقط این ایجنت را. حساب‌های دیگرتان متصل می‌مانند.'
    },
    tools: {
      summaryTitle: (name: string) => `ایجنت با ${name} چه مجاز است انجام دهد`,
      summaryPreviewTitle: (name: string) => `ایجنت پس از اتصال می‌توانست با ${name} چه کند`,
      goneBody: 'ایجنت دیگر نمی‌تواند آن را صدا بزند. سطر تا حذفش نکنید می‌ماند تا چیزی ناپدید نشود.'
    }
  },
  common: {
    bots: 'ایجنت‌ها'
  },
  boot: {
    steps: {
      connectingGateway: 'در حال اتصال به ماشین',
      loadingSessions: 'در حال بارگیری گفت‌وگوهای اخیر'
    },
    failure: {
      remoteTitle: 'ورود به ماشین راه دور لازم است',
      remoteDescription:
        'نشست ماشین راه دور شما منقضی شده است. برای اتصال مجدد دوباره وارد شوید. هیچ‌چیز اینجا گفت‌وگوها یا تنظیمات شما را حذف نمی‌کند.',
      useLocalGateway: 'استفاده از ماشین محلی',
      gatewaySettings: 'تنظیمات ماشین',
      remoteSignInHint: signInLabel =>
        `از نشست مرورگر راه دور ذخیره‌شده خارج می‌شود، سپس ${signInLabel} باز می‌شود. برای رفتن به بک‌اند همراه، از این ماشین استفاده کنید.`,
      remoteFailureHint: 'نشانی ماشین و ورود را زیر تنظیمات ماشین بررسی کنید، یا به ماشین محلی سوئیچ کنید.',
      cloudDownDescription:
        'ایجنت ابری مدیریت‌شدهٔ Nous که به آن وصل هستید خطای سرور می‌دهد. از اینجا قابل ری‌استارت نیست — وضعیتش را بررسی کنید، به ماشین محلی سوئیچ کنید یا پشتیبانی بگیرید.',
      signedInMessage: 'در حال اتصال مجدد به ماشین راه دور…',
      signInToRemoteGateway: 'ورود به ماشین راه دور'
    }
  },
  notifications: {
    errors: {
      gatewayAuthFailed:
        'این Hermes دیگر ورود ذخیره‌شدهٔ شما را نمی‌پذیرد. ماشین‌ها را باز کنید و دوباره وارد شوید (یا توکن دسترسی جدیدی بچسبانید)، بعد دوباره تلاش کنید.'
    },
    actions: {
      openGateways: 'بازکردن ماشین‌ها'
    },
    voice: {
      liveDelegationFailed: 'درخواست را نتوانست به ایجنت بسپارد',
      couldNotStartSession: 'گفت‌وگوی صوتی شروع نشد',
      liveEnded: 'گفت‌وگوی صوتی زنده پایان یافت',
      liveEndedConnectionLost: 'گفت‌وگوی صوتی زنده اتصالش را از دست داد.',
      liveEndedClosed: 'گفت‌وگوی صوتی زنده توسط سرویس بسته شد.'
    },
    native: {
      inputBody: 'ایجنت منتظر پاسخ شماست.',
      turnDoneTitle: 'ایجنت تمام کرد'
    }
  },
  promptNotices: {
    sessionCommands: {
      busy: command =>
        `گفت‌وگو مشغول است — ایجنت هنوز در حال پاسخ است. اول پاسخ فعلی را متوقف کنید (دکمهٔ توقف، یا Ctrl+C در ترمینال)، بعد /${command} را اجرا کنید.`,
      busyCompressing: command => `گفت‌وگو مشغول است — یک /compress در حال اجراست؛ /${command} را پس از پایان آن اجرا کنید.`,
      titleSet: (title, queued) => `عنوان گفت‌وگو تنظیم شد: ${title}${queued ? ' (در صف تا گفت‌وگو شروع شود)' : ''}`,
      titleCleared: 'عنوان گفت‌وگو پاک شد.'
    },
    desktopCommands: {
      configFooter:
        'تنظیمات را در تنظیمات تغییر دهید، یا config.yaml را با `hermes config edit` روی ماشینی که Hermes را اجرا می‌کند ویرایش کنید.',
      historyHermes: 'ایجنت',
      saveLegacyRefused:
        'ذخیره نشد: Hermes روی این ماشین نمی‌تواند نسخهٔ حذف‌اطلاعات‌شده، نامدار یا غیر-JSON بسازد. Hermes را به‌روز کنید، یا /save را بدون گزینه اجرا کنید تا JSON خام روی آن ماشین نوشته شود.',
      savedOnHost: path => `روی ماشین اجراکنندهٔ Hermes ذخیره شد: ${path}`,
      exportRemote:
        '/export یک ایجنت را از ماشین اجراکنندهٔ Hermes بسته‌بندی می‌کند، که این رایانه نیست. روی آن ماشین `hermes profile export` را اجرا کنید.',
      importRemote:
        '/import یک ایجنت را روی ماشین اجراکنندهٔ Hermes نصب می‌کند، که این رایانه نیست. روی آن ماشین `hermes profile import <archive>` را اجرا کنید.',
      checkpointsDisabled: 'ایست‌های بازگشت برای این گفت‌وگو روشن نیستند (checkpoints.enabled را در config.yaml تنظیم کنید).',
      backupUsage: 'راهنما: /backup export [agent] | /backup import — /backup snapshot در ترمینال اجرا می‌شود'
    }
  },
  sendDiagnostics: {
    privacyNotice:
      'این یک بستهٔ اشکال‌زدایی را در فضای ذخیرهٔ داخلی Nous (نه یک paste عمومی) بارگذاری می‌کند. شامل اطلاعات سیستم (سیستم‌عامل، نسخه‌ها، فراهم‌کننده، کدام کلیدهای API پیکربندی شده‌اند — هرگز خود کلیدها) و لاگ‌های کامل ایجنت، سرویس Hermes و دسکتاپ (تا ۵۱۲ کیلوبایت هرکدام) است که به‌احتمال زیاد محتوای گفت‌وگو، خروجی ابزارها و مسیر فایل‌ها را در خود دارند. رازها پیش از بارگذاری حذف می‌شوند. بسته فقط برای کارکنان Nous و ناظران مجاز دیسکورد قابل مشاهده است و پس از ۱۴ روز خودکار حذف می‌شود.'
  },
  keybinds: {
    categories: {
      profiles: 'ایجنت‌ها',
      session: 'گفت‌وگو'
    },
    actions: {
      'nav.profiles': 'بازکردن ایجنت‌ها',
      'nav.cron': 'بازکردن روتین‌ها',
      'view.toggleProfileRail': 'نمایش/پنهان ریل ایجنت',
      'profile.default': 'رفتن به ایجنت پیش‌فرض',
      'profile.switch.1': 'رفتن به ایجنت ۱',
      'profile.switch.2': 'رفتن به ایجنت ۲',
      'profile.switch.3': 'رفتن به ایجنت ۳',
      'profile.switch.4': 'رفتن به ایجنت ۴',
      'profile.switch.5': 'رفتن به ایجنت ۵',
      'profile.switch.6': 'رفتن به ایجنت ۶',
      'profile.switch.7': 'رفتن به ایجنت ۷',
      'profile.switch.8': 'رفتن به ایجنت ۸',
      'profile.switch.9': 'رفتن به ایجنت ۹',
      'profile.switch.10': 'رفتن به ایجنت ۱۰',
      'profile.switch.11': 'رفتن به ایجنت ۱۱',
      'profile.switch.12': 'رفتن به ایجنت ۱۲',
      'profile.switch.13': 'رفتن به ایجنت ۱۳',
      'profile.switch.14': 'رفتن به ایجنت ۱۴',
      'profile.switch.15': 'رفتن به ایجنت ۱۵',
      'profile.switch.16': 'رفتن به ایجنت ۱۶',
      'profile.switch.17': 'رفتن به ایجنت ۱۷',
      'profile.switch.18': 'رفتن به ایجنت ۱۸',
      'profile.next': 'ایجنت بعدی',
      'profile.prev': 'ایجنت قبلی',
      'profile.toggleAll': 'نمای همهٔ ایجنت‌ها',
      'profile.create': 'ایجاد ایجنت',
      'agents.new': 'ایجنت جدید (صفحهٔ ایجنت‌ها)',
      'nav.artifacts': 'بازکردن کتابخانه',
      'session.new': 'گفت‌گوی جدید',
      'session.newTab': 'تب گفت‌گوی جدید',
      'session.next': 'گفت‌گوی بعدی',
      'session.prev': 'گفت‌گوی قبلی',
      'session.slot.1': 'رفتن به گفت‌گوی اخیر ۱',
      'session.slot.2': 'رفتن به گفت‌گوی اخیر ۲',
      'session.slot.3': 'رفتن به گفت‌گوی اخیر ۳',
      'session.slot.4': 'رفتن به گفت‌گوی اخیر ۴',
      'session.slot.5': 'رفتن به گفت‌گوی اخیر ۵',
      'session.slot.6': 'رفتن به گفت‌گوی اخیر ۶',
      'session.slot.7': 'رفتن به گفت‌گوی اخیر ۷',
      'session.slot.8': 'رفتن به گفت‌گوی اخیر ۸',
      'session.slot.9': 'رفتن به گفت‌گوی اخیر ۹',
      'session.focusSearch': 'جست‌وجوی گفت‌وگوها',
      'session.togglePin': 'سنجاق/بیرون‌کشیدن گفت‌گوی فعلی',
      'session.archive': 'آرشیو گفت‌گوی فعلی',
      'view.toggleSidebar': 'نوار کناری گفت‌وگوها',
      'view.cycleSidebarGrouping': 'تغییر گروه‌بندی گفت‌وگوها'
    }
  },
  settings: {
    subpages: {
      gatewayConnection: 'ماشین اصلی'
    },
    nav: {
      gateway: 'ماشین‌ها',
      sessions: 'گفت‌وگوها'
    },
    plugins: {
      installModal: {
        profileLabel: 'نصب برای ایجنت',
        desktopTargetFromPackage: 'در این اپ از بستهٔ بالا بارگذاری شده — برای همهٔ ایجنت‌ها یکسان'
      }
    },
    backup: {
      backupHelp:
        'یک فایل با همه‌چیز: همهٔ ایجنت‌ها، تنظیمات، حافظه، مهارت‌ها، روتین‌ها، تاریخچهٔ گفت‌وگو و کلیدها. خصوصی نگهش دارید.',
      replaces: ['حافظه', 'شخصیت', 'مهارت‌ها', 'گفت‌وگوها', 'روتین‌ها', 'تنظیمات', 'کلیدهای API و ورودها'],
      gatewayDown: agent =>
        `فایل‌ها رسیدند، اما ${agent} دوباره شروع نشد، پس بات‌ها و روتین‌هایش اجرا نمی‌شوند. از پورتال Hermes Cloud ری‌استارتش کنید، یا روی آن \`hermes gateway start\` را اجرا کنید.`,
      routinesPaused: (count, agent) =>
        `${count.toLocaleString('fa-IR')} روتین روی ${agent} متوقف منتقل شدند، پس هرکدام فقط اینجا اجرا می‌شوند. وقتی آماده بودید، در صفحهٔ روتین‌ها جابه‌جایشان کنید: اینجا متوقف، آنجا ادامه.`
    },
    vault: {
      otpHint:
        'کلید «setup» که سایت هنگام فعال‌سازی ورود دومرحله‌ای نشان می‌دهد. با ذخیره‌اش، ایجنت خودش کدها را تولید می‌کند.'
    },
    notifications: {
      kinds: {
        input: {
          description: 'ایجنت پرسشی کرد یا به رمز یا رازی نیاز دارد.'
        },
        inbox: {
          label: 'نتایج روتین',
          description: 'یک روتین تمام شد و نتیجه‌اش در صندوق است.'
        }
      }
    },
    searchPlaceholder: {
      gateway: 'اتصال ماشین…',
      sessions: 'جست‌وجوی گفت‌وگوهای آرشیوشده…'
    },
    appearance: {
      reactionsDesc: 'ایموجی‌های واکنش به سبک iMessage — به پیام‌ها واکنش بدهید و ایجنت هم به شما.',
      tipsDesc:
        'نکته‌های گاه‌به‌گاه از اپ و ایجنت شما. هر نکته یک‌بار ظاهر می‌شود. پس از ۳۰ روز اول شما خودکار خاموش می‌شود؛ می‌توانید دوباره روشنش کنید.',
      toursDesc:
        'بگذارید ایجنت هر گام را هنگام راهنمایی شما در اپ پررنگ کند. پس از ۳۰ روز اول خودکار خاموش می‌شود.',
      themeProfileNote: profile => `ذخیره‌شده برای ${profile} — هر ایجنت پوستهٔ خودش را دارد.`,
      pet: {
        intro:
          'یک نشان پویا از petdex بگیرید که روی اپ شناور می‌شود و به کار ایجنت واکنش نشان می‌دهد — هنگام اجرای ابزارها می‌دود، با موفقیت جشن می‌گیرد، با خطا قهر می‌کند.'
      },
      sessionDensityTitle: 'تراکم فهرست گفت‌وگوها',
      sessionDensityDesc: 'انتخاب کنید زیر عنوان گفت‌وگوها در نوار کناری چقدر بافتار دیده شود.'
    },
    uninstallSection: {
      options: {
        full: {
          description: 'حذف اپ، ایجنت و همهٔ داده‌های کاربر — پیکربندی، گفت‌وگوها، روتین‌ها، رازها، لاگ‌ها.'
        }
      }
    },
    memoryLayers: {
      noProviderDesc:
        'ایجنت فقط از لایهٔ داخلی زیر استفاده می‌کند. برای افزودن یکی، زیر تنظیمات ← حافظه و بافتار یک فراهم‌کنندهٔ بیرونی انتخاب کنید.',
      builtinDesc:
        '‏MEMORY.md و USER.md حافظهٔ خودِ ایجنت هستند، جدا از هر فراهم‌کنندهٔ بیرونی. هر دو به‌صورت پیش‌فرض در گفت‌وگوها بارگیری می‌شوند؛ کلیدهای حافظه و پروفایل کاربر در تنظیمات ← حافظه و بافتار هرکدام را خاموش می‌کنند. فراهم‌کننده به این لایه اضافه می‌کند؛ هرگز جایگزینش نمی‌شود.',
      selectedDesc: current => `هنوز فعال نیست: گفت‌وگوها تا ذخیره شدن این انتخاب از ${current} استفاده می‌کنند.`,
      providerDesc: name => `${name} یادآوری خودش را به هر گفت‌وگو، روی لایهٔ داخلی اضافه می‌کند.`
    },
    about: {
      channel: {
        backendTitle: 'کانال به‌روزرسانی ماشین',
        heldBody: v =>
          `این ساخت از انتشار ${v} جدیدتر است. گفت‌وگوهای شما از زمان اجرایی استفاده می‌کنند که ${v} نمی‌تواند بازش کند، پس Hermes روی این ساخت می‌ماند تا انتشار جدیدتری بیاید.`
      }
    },
    connections: {
      title: 'ماشین‌های ثبت‌شده',
      intro:
        'این دستگاه و هر ماشینی که Hermes را اجرا می‌کند و از راه remote، SSH یا اتصال ابری در دسترس است را مدیریت کنید.',
      stagedNote:
        'هر ماشین متصل می‌ماند. ایجنت‌ها، گفت‌وگوها، پیام‌رسانی و روتین‌ها با ماشین خودشان می‌مانند و گفت‌وگوها می‌توانند همه را هم‌زمان نشان دهند.',
      launchModeTitle: 'در شروع، برگشت به گفت‌وگوها روی آخرین ماشین استفاده‌شده',
      launchModeDesc: 'وقتی خاموش است، گفت‌وگوها روی ماشین اصلی باز می‌شوند.',
      searchPlaceholder: 'جست‌وجوی ماشین‌ها…',
      noSearchResults: 'ماشینی با جست‌وجوی شما مطابقت ندارد.',
      addConnection: 'افزودن ماشین',
      kindRemote: 'ماشین راه دور',
      kindRemoteDesc: 'ماشینی که Hermes را اجرا می‌کند و از راه HTTP(S) در دسترس است — شبکهٔ محلی، Tailscale یا اینترنت.',
      urlTitle: 'نشانی ماشین',
      headersTitle: 'سرصفحه‌های اتصال اضافه',
      headersDesc:
        'با هر درخواست HTTP و WebSocket به این ماشین فرستاده می‌شوند — برای پروکسی‌های دسترسی مانند Cloudflare Access (CF-Access-Client-Id / CF-Access-Client-Secret). مقادیر رمزنگاری‌شده ذخیره می‌شوند. سرصفحه‌هایی که Hermes خودش مدیریت می‌کند (Authorization، Cookie، Host…) نادیده گرفته می‌شوند.',
      duplicateUrl: (label: string) => `اتصالی به این نشانی ماشین از قبل وجود دارد («${label}»).`
    },
    managedUpdates: {
      intro:
        'به‌روزرسانی نصب‌های SSH مدیریت‌شدهٔ دسکتاپ به‌صورت تراکنشی: گفت‌وگوهای در حال اجرا تمام می‌شوند، چک‌اوت راه دور به‌روز می‌شود و هر ایجنت با رسیدی همبسته بازگردانده می‌شود.',
      progress: 'در حال پایان دادن به گفت‌وگوهای در حال اجرا، به‌روزرسانی نصب راه دور و بازگرداندن ایجنت‌ها…',
      scopesRestored: (profiles: string) => `ایجنت‌های بازگردانده‌شده: ${profiles}`,
      scopeNotRestored: (profile: string, error: string) => `ایجنت «${profile}» بازگردانده نشد: ${error}`
    },
    gateway: {
      loading: 'در حال بارگیری تنظیمات ماشین…',
      unavailableTitle: 'تنظیمات ماشین در دسترس نیست',
      webappHostDesc:
        'وب‌اپ همیشه روی ماشینی اجرا می‌شود که آن را سرو می‌دهد. اتصال‌های ذخیره‌شدهٔ زیر فهرست همین ماشین‌اند و با اپ دسکتاپ Hermes مشترک‌اند؛ ماشین‌های دیگر از طریق همین ماشین دسترسی می‌شوند.',
      webappOauthPaste: {
        description:
          'اگر تب ورود روی نشانی ended که بارگذاری نشد (این مرورگر روی ماشین اجراکنندهٔ Hermes نیست)، آن نشانی را اینجا بچسبانید.'
      },
      webAccess: {
        pendingOn: 'ذخیره شد. وب‌اپ پس از ری‌استارت Hermes در دسترس خواهد بود.',
        pendingOff: 'خاموش شد. وب‌اپ تا ری‌استارت Hermes در دسترس می‌ماند.',
        unavailableDetail: reason => `‏Hermes نتوانست وب‌اپ را شروع کند: ${reason}`,
        restartBusy: 'ذخیره شد. گفت‌وگویی در حال اجراست، پس Hermes ری‌استارت نشد. پس از پایانش «ری‌استارت Hermes» را بزنید.',
        restartFailed: 'ذخیره شد، اما Hermes نتوانست ری‌استارت کند. «ری‌استارت Hermes» را برای تلاش دوباره بزنید.',
        restartFailedBecause: reason => `‏Hermes نتوانست ری‌استارت کند: ${reason}`,
        startTimedOut: '‏Hermes وب‌اپ را در ۹۰ ثانیه شروع نکرد.',
        stopTimedOut: '‏Hermes وب‌اپ را در ۹۰ ثانیه متوقف نکرد.',
        startStages: {
          restarting: 'در حال ری‌استارت Hermes برای شروع وب‌اپ.'
        },
        restartGateway: 'ری‌استارت Hermes',
        multiAccount: providers =>
          `ورود از طریق ${providers} می‌تواند بیش از یک حساب را وارد کند. هر کسی که وارد شود شما تلقی می‌شود، با همان گفت‌وگوها، حافظه، ایجنت‌ها و ترمینال. به هر شخص ایجنت یا نصب Hermes خودش را بدهید.`
      },
      title: 'اتصال ماشین',
      intro:
        'پیش‌فرض محلی است. وقتی این اپ باید Hermes را جای دیگری اجرا کند از remote استفاده کنید. ماشینی وصل کنید تا ایجنت‌هایش را ببینید.',
      localTitle: 'ماشین محلی',
      localDesc: '‏Hermes در حال اجرا روی همین رایانه.',
      cloudDesc: 'برایتان میزبانی شده. چیزی برای نصب نیست.',
      remoteDesc: '‏Hermes روی سروری که خودتان اجرا می‌کنید.',
      sshDesc: 'اتصال به ماشینی از راه SSH.',
      remoteTitle: 'ماشین راه دور',
      remoteAuthHint: 'ماشین‌های میزبانی‌شده از OAuth یا نام کاربری و رمز استفاده می‌کنند؛ خودمیزبان‌ها ممکن است توکن نشست بگیرند.',
      probing: 'در حال بررسی روش احراز هویت این ماشین…',
      authSignedInPassword:
        'این ماشین از نام کاربری و رمز استفاده می‌کند. وارد شده‌اید؛ نشست خودکار تازه می‌شود.',
      authSignedInOauth: 'این ماشین از OAuth استفاده می‌کند. وارد شده‌اید؛ نشست خودکار تازه می‌شود.',
      authNeedsPassword: 'این ماشین از نام کاربری و رمز استفاده می‌کند. برای مجاز کردن این اپ دسکتاپ وارد شوید.',
      authNeedsOauth: provider => `این ماشین از OAuth استفاده می‌کند. برای مجاز کردن این اپ دسکتاپ با ${provider} وارد شوید.`,
      plainTextConfirmTitle: 'توکن دسترسی به‌صورت متن ساده ذخیره شود؟',
      keychainEncryptionDesc:
        'پیش‌فرض خاموش. وقتی روشن است، توکن‌های دسترسی و اطلاعات ورود با زنجیرکلید سیستم شما رمزنگاری می‌شوند (Keychain Access، GNOME Keyring یا Windows DPAPI) — ممکن است سیستم اجازه یا رمز بخواهد. وقتی خاموش است، به‌صورت فایل‌های متنی ساده فقط خواندنی برای حساب کاربری شما ذخیره می‌شوند.',
      diagnosticsDesc: '‏desktop.log را در مدیریت فایل نشان می‌دهد — مفید وقتی Hermes شروع نمی‌شود.',
      incompleteTitle: 'راه‌اندازی ماشین راه دور ناتمام',
      restartingTitle: 'اتصال ماشین در حال ری‌استارت',
      savedTitle: 'تنظیمات ماشین ذخیره شد',
      reachableTitle: 'ماشین راه دور در دسترس',
      signedOutMessage: 'نشست ماشین راه دور پاک شد.',
      failedLoad: 'بارگیری تنظیمات ماشین ناموفق بود',
      testFailed: 'آزمایش ماشین راه دور ناموفق بود',
      applyFailed: 'اعمال تنظیمات ماشین ممکن نشد',
      saveFailed: 'ذخیرهٔ تنظیمات ماشین ممکن نشد',
      webappHostTitle: 'ماشین Hermes'
    },
    profileScope: {
      editsProfile: profile => `تغییرهای این صفحه روی ایجنت «${profile}» اعمال می‌شوند.`
    },
    model: {
      tasks: {
        profile_describer: {
          label: 'توصیف‌گر ایجنت',
          hint: 'توصیف‌های خودکار ایجنت'
        },
        title_generation: {
          hint: 'عنوان گفت‌وگوها'
        }
      },
      subagents: {
        routing: {
          modes: {
            profile_routes: {
              label: 'مسیرهای ایجنت',
              description: 'زیرایجنت‌ها به‌عنوان یکی از ایجنت‌های شما اجرا می‌شوند، با مدل، مهارت‌ها و کلیدهای آن.'
            }
          },
          pluginMissing: 'مسیرهای مدل و مسیرهای ایجنت از افزونهٔ واگذاری پیشرفته می‌آیند.',
          pluginDisabled: 'واگذاری پیشرفته نصب است اما برای این ایجنت خاموش است.',
          blockedDisabled: 'زیرایجنت‌ها تا روشن شدن واگذاری پیشرفته برای این ایجنت شروع نمی‌شوند.',
          profileRoutesTitle: 'ایجنت‌هایی که زیرایجنت‌ها می‌توانند به‌صورت آن‌ها اجرا شوند',
          profileRoutesHint: 'هر ایجنت انتخاب‌شده مدل، مهارت‌ها، دستورالعمل‌ها و کلیدهای خودش را می‌آورد.',
          profileEmpty: 'هنوز ایجنت دیگری نیست. از ریل ایجنت یکی بسازید.',
          profileMissing: name => `${name} (ایجنت دیگر وجود ندارد)`,
          inactiveProfiles: profile =>
            `مسیرهای ایجنت انتخاب می‌کنند هر زیرایجنت به‌صورت کدام ایجنت اجرا شود. زیرایجنت‌های بدون انتخاب به‌صورت «${profile}» اجرا می‌شوند.`,
          inactiveProfilesNoDefault:
            'مسیرهای ایجنت انتخاب می‌کنند هر زیرایجنت به‌صورت کدام ایجنت اجرا شود. زیرایجنت‌های بدون انتخاب از مدل ایجنت اصلی استفاده می‌کنند.'
        }
      },
      appliesDesc: 'روی گفت‌وگوهای جدید اعمال می‌شود. با انتخابگر مدل در جعبهٔ پیام، مدل گفت‌گوی فعال را درجا عوض کنید.',
      mainAppliedMessage: model => `گفت‌وگوهای جدید از ${model} استفاده می‌کنند.`
    },
    billing: {
      errors: {
        remoteSpendingReconnect: who => `${who} برای مجاز دوباره این دستگاه، از تنظیمات ← ماشین‌ها دوباره وصل شوید.`,
        sessionRevoked: {
          message: 'نشست شما خارج شد. از تنظیمات ← ماشین‌ها دوباره وارد شوید.'
        },
        transport: {
          message: 'درخواست پرداخت پیش از رسیدن به Hermes شکست خورد.'
        }
      }
    },
    toolsets: {
      browserRealProfile: {
        prompt: {
          body: 'بگذارید ایجنت با تصویر لحظه‌ای پروفایل مرورگر پیش‌فرض شما وب را بگردد، تا سایت‌ها از قبل واردشده باز شوند — هم برای ایجنت هم در تب مرورگر درون‌اپ.'
        },
        description:
          'ورودها و کوکی‌های مرورگر پیش‌فرض شما را به یک تصویر لحظه‌ای مدیریت‌شده کپی می‌کند که ایجنت با آن می‌گردد و تب مرورگر درون‌اپ را هم با آن‌ها وارد می‌کند. پروفایل زندهٔ شما هرگز مستقیم باز نمی‌شود. روی گفت‌وگوهای جدید اعمال می‌شود.',
        enabledMessage: 'گفت‌وگوهای جدید با تصویر لحظه‌ای پروفایل مرورگر پیش‌فرض شما می‌گردند.',
        disabledMessage:
          'تصویر لحظه‌ای پروفایل حذف و مرورگر درون‌اپ از آن خارج می‌شود؛ گفت‌وگوهای جدید مرورگری تمیز دارند.'
      },
      modelSelectedMessage: model => `${model} روی گفت‌وگوهای جدید اعمال می‌شود.`,
      terminalBackend: {
        selectedMessage: backend => `فرمان‌های ترمینال حالا از طریق ${backend} اجرا می‌شوند. روی گفت‌وگوهای جدید اعمال می‌شود.`,
        needsSetupConfirmDescription: detail =>
          `${detail} گفت‌وگوهایی که پس از این تغییر شروع شوند تا پایان راه‌اندازی، ابزار ترمینال یا فایل ندارند.`,
        needsSetupConfirmDescriptionGeneric:
          'این بک‌اند هنوز راه‌اندازی نشده. گفت‌وگوهایی که پس از این تغییر شروع شوند تا پایان راه‌اندازی، ابزار ترمینال یا فایل ندارند.',
        switchedToLocal: 'فرمان‌های ترمینال حالا محلی اجرا می‌شوند. روی گفت‌وگوهای جدید اعمال می‌شود.'
      }
    },
    fieldDescriptions: {
      'display.personality': 'سبک پیش‌فرض دستیار برای گفت‌وگوهای جدید.',
      'memory.memoryEnabled': 'خاطرات ماندگاری ذخیره کن که به گفت‌وگوهای آینده کمک کند.'
    },
    sessions: {
      loading: 'در حال بارگیری گفت‌وگوهای آرشیوشده…',
      archivedTitle: 'گفت‌وگوهای آرشیوشده',
      defaultDirDesc:
        'گفت‌وگوهای جدید در این پوشه شروع می‌شوند مگر اینکه دیگری را انتخاب کنید. خالی بگذارید تا پوشهٔ خانهٔ شما به‌کار رود.',
      failedLoad: 'بارگیری گفت‌وگوهای آرشیوشده ممکن نشد'
    },
    localModels: {
      sideloadAlreadyPresent: 'قبلاً دانلود شده.'
    }
  },
  skills: {
    plugins: {
      agentBlurb:
        'به ایجنت انتخاب‌شده ابزار، هوک و فراهم‌کننده اضافه کنید. تغییرها پس از ری‌استارت Hermes اعمال می‌شوند.',
      halfDesktopHint: 'این اپ، برای همهٔ ایجنت‌ها یکسان',
      halfAgentIn: (profile: string) => `ایجنت: ${profile}`,
      defaultProfile: 'ایجنت پیش‌فرض',
      installAgentHereNoOrigin:
        'نیمهٔ ایجنت برای این ایجنت نصب نیست و این بسته دستی کپی شده (بدون مدخل کاتالوگ یا git remote)، پس از اینجا نصب نمی‌شود. پوشه‌اش را در پوشهٔ ایجنت کپی کنید یا از Git دوباره نصبش کنید.',
      empty: 'افزونه‌ای برای این ایجنت نصب نیست.',
      alreadyInstalled: (name: string) => `${name} از قبل برای این ایجنت نصب است.`,
      updated: (name: string) => `${name} به پین فعلی کاتالوگ به‌روزرسانی شد. برای اعمال، Hermes را ری‌استارت کنید.`,
      autoUpdateTip: hours =>
        `به‌روزرسانی افزونه‌ها هنگام بررسی Hermes خودکار اعمال شود (هر ${hours} ساعت). کد به‌روزشده در گفت‌وگوهای جدید بارگیری می‌شود.`,
      uninstallConfirmBody: (name: string, profile: string) =>
        `این کار فایل‌های افزونه را از ایجنت ${profile} حذف می‌کند. هر نیمهٔ دسکتاپی که همراهش بود با آن حذف می‌شود. هر زمان از کاتالوگ یا Git دوباره نصبش کنید.`,
      uninstalled: (name: string) => `${name} حذف شد. برای تخلیه، Hermes را ری‌استارت کنید.`,
      settingsForm: {
        secretStoredAs: (env: string) =>
          `در .env ایجنت به‌صورت ${env} ذخیره می‌شود، هرگز در config.yaml؛ خالی بگذارید تا مقدار فعلی بماند.`
      }
    },
    remotePluginHint:
      'این ایجنت را روی ماشینش باز کنید تا افزونه‌هایش را مدیریت کنید. نصب افزونه از ماشین متصل استفاده می‌کند.',
    openAgentSettings: 'تنظیمات ایجنت',
    appliesToNewSessions: name => `${name} روی گفت‌وگوهای جدید اعمال می‌شود.`,
    bulkUpdated: count => `${count.toLocaleString('fa-IR')} مورد برای گفت‌وگوهای جدید به‌روزرسانی شد.`,
    changesApplyNewSessions: 'تغییرها روی گفت‌وگوهای جدید اعمال می‌شوند.',
    openToolLibrary: 'مرور کاتالوگ ابزار'
  },
  starmap: {
    emptyDesc: 'همان‌طور که ایجنت شما برای کارتان مهارت و خاطره می‌سازد، اینجا ظاهر می‌شوند.'
  },
  gatewayGroupOpen: {
    lookupFailed: 'این گروه روی ماشین پیدا نشد. دوباره تلاش کنید.'
  },
  commandCenter: {
    sectionEntries: {
      system: {
        detail: 'وضعیت ماشین، لاگ‌ها و عیب‌یابی'
      },
      sessions: {
        title: 'پنل گفت‌وگوها',
        detail: 'جست‌وجو، سنجاق و مدیریت گفت‌وگوها'
      }
    },
    gatewayRunning: 'پیام‌رسانی در حال اجراست',
    gatewayStopped: 'پیام‌رسانی متوقف است',
    restartGateway: 'ری‌استارت Hermes',
    gatewayRestartFailed: 'ری‌استارت Hermes ناموفق بود.',
    sharedGatewayRestartTitle: 'ری‌استارت Hermes برای همهٔ ایجنت‌ها؟',
    sharedGatewayRestartDescription: bots => `همهٔ ایجنت‌های این دستگاه دوباره وصل می‌شوند: ${bots}`,
    sharedGatewayRestarted: count => `‏Hermes ری‌استارت شد (${count.toLocaleString('fa-IR')} ایجنت)`,
    searchPlaceholder: 'جست‌وجوی گفت‌وگوها، نماها و عملیات‌ها',
    goToSession: 'رفتن به گفت‌وگو',
    newSessionInProject: project => `گفت‌گوی جدید در ${project}`,
    sections: {
      sessions: 'گفت‌وگوها'
    },
    nav: {
      newChat: {
        title: 'گفت‌گوی جدید',
        detail: 'شروع یک گفت‌گوی تازه'
      },
      artifacts: {
        title: 'کتابخانه'
      }
    },
    providerSessions: 'گفت‌وگوها',
    pinSession: 'سنجاق گفت‌وگو',
    unpinSession: 'بیرون‌کشیدن گفت‌وگو',
    exportSession: 'خروجی گفت‌وگو',
    deleteSession: 'حذف گفت‌وگو',
    noSessions: 'هنوز گفت‌وگویی نیست.',
    hermesActiveSessions: (version, count) => `‏Hermes ${version} · گفت‌وگوهای فعال ${count.toLocaleString('fa-IR')}`,
    statSessions: 'گفت‌وگوها',
    maintenance: {
      backupDesc: 'زیپ پیکربندی، خاطرات، مهارت‌ها و گفت‌وگوها',
      resetUser: 'بازنشانی پروفایل کاربر'
    }
  },
  messaging: {
    states: {
      gateway_stopped: 'پیام‌رسانی متوقف است'
    },
    hintPendingRestart: 'برای اعمال این تغییر، Hermes را از نوار وضعیت ری‌استارت کنید.',
    sharedListenerUrl: 'در دسترس در',
    hintGatewayStopped: 'برای اتصال، Hermes را از نوار وضعیت شروع کنید.',
    gatewayStopped: 'پیام‌رسانی متوقف است',
    restartToApply: 'این تغییر پس از ری‌استارت Hermes اعمال می‌شود.',
    restartToReconnect: 'اطلاعات جدید پس از ری‌استارت Hermes اعمال می‌شوند.',
    appliedLive: 'بدون ری‌استارت Hermes اعمال شد.',
    connectingLive: 'در حال اتصال با اطلاعات جدید.',
    restartNeeded: 'ذخیره شد. برای اعمال تنظیمات پیام‌رسانی، Hermes را ری‌استارت کنید.',
    relayLink: {
      managedNote: (platform: string) =>
        `گیت‌وی تیمی پیام‌رسانی را در این استقرار حمل می‌کند، پس Hermes اتصال مستقیم ${platform} را در هر شروع خاموش می‌کند. برای اجرای در کنار رله، GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true را در محیط سرویس Hermes تنظیم کنید (اتصال مستقیم مانع کوچک‌شدن نمونه به صفر می‌شود و می‌تواند پیام‌ها را دوبار تحویل دهد).`
    },
    telegramQr: {
      savedRestarting: 'تلگرام ذخیره شد؛ در حال ری‌استارت Hermes…',
      savedRestartFailed: detail => `تلگرام ذخیره شد؛ Hermes نتوانست ری‌استارت شود${detail}`
    },
    fieldCopy: {
      DISCORD_HOME_CHANNEL: {
        help: 'کانالی که بات پیام‌های پیش‌دارک (نتایج روتین، یادآورها) را در آن می‌فرستد.'
      },
      QQBOT_HOME_CHANNEL: {
        help: 'کانال یا گروه پیش‌فرض برای نتایج روتین.'
      }
    }
  },
  webhooks: {
    disabledBody:
      'وب‌هوک‌ها مستقل از کانال‌های گفت‌وگو کار می‌کنند. برای پذیرش رخدادهای HTTP ورودی اینجا فعالشان کنید؛ کانال‌های گفت‌وگو فقط وقتی لازم‌اند که یک اشتراک به تلگرام، دیسکورد، اسلک یا کانال دیگری تحویل بدهد.',
    restarting: 'در حال ری‌استارت Hermes…',
    restartNeeded: 'وب‌هوک‌ها فعال‌اند. برای شروع دریافت رخدادها Hermes را ری‌استارت کنید.',
    restartGateway: 'ری‌استارت Hermes',
    restartFailed: (detail: string) => `‏Hermes نتوانست ری‌استارت شود${detail}`,
    enabledRestarting: 'وب‌هوک‌ها فعال شدند؛ در حال ری‌استارت Hermes…'
  },
  profiles: {
    close: 'بستن ایجنت‌ها',
    title: 'ایجنت‌ها',
    count: count => `${count.toLocaleString('fa-IR')} ایجنت`,
    search: 'جست‌وجوی ایجنت‌ها…',
    loading: 'در حال بارگیری ایجنت‌ها…',
    newProfile: 'ایجنت جدید',
    importProfile: 'درون‌ریزی ایجنت…',
    exportProfile: 'خروجی ایجنت…',
    imported: 'ایجنت درون‌ریزی شد',
    exported: 'از ایجنت خروجی گرفته شد',
    failedImport: 'درون‌ریزی ایجنت ناموفق بود',
    failedExport: 'خروجی ایجنت ناموفق بود',
    exportNeedsHost: name =>
      `مرورگر نمی‌تواند بستهٔ ایجنت را ذخیره کند. روی ماشین اجراکنندهٔ Hermes اجرا کنید: hermes profile export ${name}`,
    allProfiles: 'همهٔ ایجنت‌ها',
    showAllProfiles: 'نمایش همهٔ ایجنت‌ها',
    manageProfiles: 'مدیریت ایجنت‌ها…',
    connectGateway: 'مدیریت ماشین‌ها…',
    fleet: {
      allOnGateway: 'همهٔ ایجنت‌های روی این ماشین',
      gateway: gateway => `ایجنت‌های روی ${gateway}`,
      localDevice: 'این دستگاه (بک‌اند محلی — اگر نبود Hermes را نصب می‌کند، وگرنه گفت‌گوی تازه می‌بازد)',
      installDeviceDesc:
        'این کار Hermes را به‌صورت محلی نصب می‌کند، سپس روی این رایانه گفت‌گوی تازه‌ای می‌بازد. تا تأیید نکنید چیزی نصب نمی‌شود.'
    },
    remoteOverride: {
      description: 'گفت‌وگوهای این ایجنت به‌جای این رایانه، روی Hermes راه دوری که انتخاب می‌کنید اجرا می‌شوند.',
      collisionWarning: (label: string) =>
        `ماشینی با نام «${label}» از قبل در تنظیمات هست. این اتصال ایجنت جداست و آن را تغییر نمی‌دهد.`,
      confirmTitle: 'این ایجنت به ماشین راه دور وصل شود؟',
      savedTitle: 'ایجنت وصل شد',
      menuItem: 'اتصال به ماشین راه دور…',
      title: profile => `اتصال ${profile} به ماشین راه دور`,
      confirmNote: (profile, host) =>
        `گفت‌وگوهای جدید ${profile} روی ${host} اجرا می‌شوند. آن رایانه فرمان‌ها را همان‌جا اجرا و فایل‌ها را همان‌جا می‌خواند، نه روی این یکی. فقط به ماشینی اعتماد دارید وصل شوید.`,
      authFailedTitle: 'ماشین راه دور توکن ذخیره‌شده را رد کرد'
    },
    defaultProfile: 'ایجنت پیش‌فرض',
    defaultDescription: 'وقتی Hermes باز می‌شود و برای گفت‌وگوهای جدید. گفت‌وگوهای موجود با ایجنت خودشان می‌مانند.',
    failedSetDefault: 'تنظیم ایجنت پیش‌فرض ممکن نشد',
    noProfiles: 'هنوز ایجنتی نیست.',
    selectPrompt: 'برای دیدن جزئیات، یک ایجنت انتخاب کنید.',
    refresh: 'بازخوانی ایجنت‌ها',
    refreshing: 'در حال بازخوانی ایجنت‌ها',
    soulDesc: 'دستورالعمل‌هایی که رفتار این ایجنت را هدایت می‌کنند.',
    soulMissing:
      'این ایجنت هنوز SOUL.md ندارد. دستورالعمل‌ها را زیر بنویسید و ذخیره کنید تا ساخته شود. پیش‌تنظیم‌های شخصیت در config.yaml جداگانه مدیریت می‌شوند.',
    soulPlaceholder: mode => `دستورالعمل‌های این ایجنت.\nخالی بگذارید تا پیش‌فرض ${mode} بماند.`,
    deleteTitle: 'ایجنت حذف شود؟',
    createDesc: 'هر ایجنت دستورالعمل‌ها، تنظیمات، مهارت‌ها و گفت‌وگوهای خودش را دارد.',
    cloneFromDesc: 'تنظیمات، مهارت‌ها و دستورالعمل‌های SOUL.md را از ایجنت انتخاب‌شده کپی می‌کند.',
    cloneFromDefaultDesc: 'کپی تنظیمات، مهارت‌ها و دستورالعمل‌های SOUL.md از ایجنت پیش‌فرض شما.',
    createAction: 'ایجاد ایجنت',
    renameTitle: 'تغییر نام ایجنت',
    renameDescPrefix: 'تغییر نام، پوشهٔ ایجنت و هر اسکریپت پوششی را به‌روز می‌کند در ',
    displayNameDesc: 'نام نمایشی که در سراسر اپ دیده می‌شود. شناسهٔ داخلی «default» می‌ماند.',
    created: 'ایجنت ایجاد شد',
    renamed: 'نام ایجنت تغییر کرد',
    deleted: 'ایجنت حذف شد',
    failedLoad: 'بارگیری ایجنت‌ها ناموفق بود',
    failedDelete: 'حذف ایجنت ناموفق بود',
    failedCreate: 'ایجاد ایجنت ناموفق بود',
    failedRename: 'تغییر نام ایجنت ناموفق بود',
    status: {
      unread: count => (count === 1 ? '۱ گفت‌وگوی ناخوانده' : `${count.toLocaleString('fa-IR')} گفت‌وگوی ناخوانده`),
      needsInput: count => (count === 1 ? '۱ گفت‌وگو پاسخ می‌خواهد' : `${count.toLocaleString('fa-IR')} گفت‌وگو پاسخ می‌خواهند`),
      working: count => (count === 1 ? '۱ گفت‌وگو در حال اجرا' : `${count.toLocaleString('fa-IR')} گفت‌وگو در حال اجرا`)
    }
  },
  cron: {
    close: 'بستن روتین‌ها',
    title: 'روتین‌ها',
    count: count => `${count.toLocaleString('fa-IR')} روتین`,
    search: 'جست‌وجوی روتین‌ها…',
    loading: 'در حال بارگیری روتین‌ها…',
    editJob: 'ویرایش روتین',
    newCron: 'روتین جدید',
    emptyDescNew:
      'یک پرامپت را خودکار در زمان‌های انتخابی شما اجرا کن و نتایج را به مقصد دلخواهتان بفرست.',
    emptyTitleNew: 'هنوز روتینی نیست',
    actionsTitle: 'عملیات‌های روتین',
    resume: 'ادامهٔ روتین',
    pause: 'توقف موقت روتین',
    edit: 'ویرایش روتین',
    deleteTitle: 'روتین حذف شود؟',
    deleteDescSuffix: ' برای همیشه. اجرای دیگری شروع نمی‌شود.',
    resumed: 'روتین ادامه یافت',
    paused: 'روتین متوقف شد',
    triggered: 'روتین اجرا شد',
    deleted: 'روتین حذف شد',
    created: 'روتین ایجاد شد',
    updated: 'روتین به‌روزرسانی شد',
    failedLoad: 'بارگیری روتین‌ها ناموفق بود',
    failedUpdate: 'به‌روزرسانی روتین ناموفق بود',
    failedTrigger: 'اجرای روتین ناموفق بود',
    failedDelete: 'حذف روتین ناموفق بود',
    failedSave: 'ذخیرهٔ روتین ناموفق بود',
    editTitle: 'ویرایش روتین',
    createTitle: 'روتین جدید',
    createDesc:
      'یک پرامپت را خودکار بر پایهٔ زمان‌بندی اجرا کن. از دستور cron یا عبارتی طبیعی مثل «هر ۱۵ دقیقه» استفاده کنید.',
    scriptOnlyEditHint: 'این روتین یک اسکریپت اجرا می‌کند، نه پرامپت هوش مصنوعی. شناسهٔ روتین:',
    createAction: 'ایجاد روتین',
    tabs: {
      jobs: 'روتین‌ها'
    },
    blueprints: {
      dialogDesc: 'جزئیات را پر کنید و زمان اجرایش را تنظیم کنید.',
      scheduled: 'روتین از نقشهٔ آماده ساخته شد'
    }
  },
  sidebar: {
    filter: {
      profile: 'ایجنت'
    },
    gatewayGroups: {
      grouping: 'ماشین و ایجنت',
      aliasHint: 'فقط نام نمایشی؛ نام ماشین و ایجنت بدون تغییر می‌مانند.'
    },
    hidePinnedDetails: 'پنهان‌کردن ایجنت و ماشین',
    showPinnedDetails: 'نمایش ایجنت و ماشین',
    profileRail: 'ریل ایجنت',
    nav: {
      cron: 'روتین‌ها',
      'new-session': 'گفت‌گوی جدید',
      artifacts: 'کتابخانه'
    },
    cronJobs: 'روتین‌ها',
    storageCorrupt: {
      action: 'برای این ایجنت Hermes را ببندید، بعد فایل را بدون تغییر بازرسی کنید یا یک تصویر لحظه‌ای برگردانید:',
      title: 'پایگاه دادهٔ گفت‌وگو آسیب دیده است',
      body: profiles =>
        `‏Hermes نمی‌تواند همهٔ تاریخچهٔ گفت‌وگو را برای ${profiles} بخواند. گفت‌وگوهای غایب از این فهرست حذف نشده‌اند؛ فایلی که در آن ذخیره‌اند آسیب دیده است.`
    },
    projects: {
      createdInPreviousContext:
        'پروژه روی اتصال یا ایجنت قبلی ساخته شده. به آن برگردید تا پیدایش کنید؛ IDEA.md نوشته نشد.',
      showAllSessions: 'نمایش همهٔ گفت‌وگوها',
      moveFailed: 'جابه‌جایی گفت‌وگو ممکن نشد',
      toggle: (label, open) => `${open ? 'نمایش' : 'پنهان‌کردن'} گفت‌وگوهای ${label}`,
      showAllCount: count => `نمایش همهٔ ${count.toLocaleString('fa-IR')} گفت‌وگو`
    },
    row: {
      ownedByProfile: profile => `ایجنت: ${profile}`,
      copyIdFailed: 'کپی شناسهٔ گفت‌وگو ممکن نشد',
      sessionActions: 'عملیات‌های گفت‌وگو',
      sessionRunning: 'گفت‌وگو در حال اجرا',
      renameTitle: 'تغییر نام گفت‌وگو',
      untitledPlaceholder: 'گفت‌وگوی بدون عنوان',
      deleteTitle: 'گفت‌وگو حذف شود؟',
      deleted: 'گفت‌وگو حذف شد'
    },
    searchAria: 'جست‌وجوی گفت‌وگوها',
    searchPlaceholder: 'جست‌وجوی گفت‌وگوها…',
    noMatch: query => `گفت‌وگویی با «${query}» مطابقت ندارد.`,
    sessions: 'گفت‌وگوها',
    groupAriaGrouped: 'نمایش گفت‌وگوها به‌صورت فهرست واحد',
    groupAriaUngrouped: 'گروه‌بندی گفت‌وگوها بر پایهٔ فضای کاری',
    showSessions: 'نمایش گفت‌وگوها',
    groupTitleGrouped: 'از گروه‌بندی درآوردن گفت‌وگوها',
    projectEmpty: 'هنوز گفت‌وگویی نیست',
    projectLoadFailed: 'بارگیری گفت‌وگوها ممکن نشد',
    noSessions: 'هنوز گفت‌وگویی نیست',
    noFilterMatches: 'گفت‌وگویی با این فیلترها مطابقت ندارد',
    newSessionIn: label => `گفت‌گوی جدید در ${label}`
  },
  composer: {
    portalPlaceholders: [
      agent => `هرچه می‌خواهی از ${agent} بپرس`,
      agent => `کاری به ${agent} بسپار`,
      agent => `با ${agent} روتینی بساز`
    ],
    voiceEngineChained: 'تبدیل گفتار به متن + صدای ایجنت',
    voiceEngineLive: '‏GPT-Live (دوجهتهٔ کامل، به ایجنت واگذار می‌شود)',
    voiceEngineGeminiLive: '‏Gemini Live (دوجهتهٔ کامل، به ایجنت واگذار می‌شود)',
    voiceEngineGrokLive: '‏Grok Voice (دوجهتهٔ کامل، به ایجنت واگذار می‌شود)',
    voiceEngineElevenLabsLive: '‏ElevenLabs Realtime (دوجهتهٔ کامل، به ایجنت واگذار می‌شود)',
    commandDescs: {
      '/export': 'خروجی یک ایجنت (تنظیمات، مهارت‌ها، پوسته) به بستهٔ قابل هم‌رسانی',
      '/import': 'درون‌ریزی بستهٔ ایجنت به‌عنوان ایجنت جدید',
      '/goal': 'هدفی پایدار که ایجنت تا رسیدن به آن در نوبت‌ها رویش کار می‌کند',
      '/profile': 'تعویض ایجنت فعال',
      '/platform': 'توقف موقت، ادامه یا فهرست یک اتصال پیام‌رسانیِ خطادار',
      '/clear': 'شروع یک گفت‌گوی جدید',
      '/resume': 'ادامهٔ گفت‌وگوی ذخیره‌شده',
      '/topic': 'فعال‌سازی یا بازرسی گفت‌وگوهای تاپیک DM تلگرام',
      '/title': 'تغییر نام گفت‌گوی فعلی',
      '/handoff': 'سپردن این گفت‌وگو به یک سکوی پیام‌رسانی',
      '/bg': 'اجرای یک پرامپت در گفت‌وگوی پس‌زمینه‌ای جدا',
      '/heartbeat': 'پرامپت تکرارشونده‌ای که هنگام بیکاری به این گفت‌وگو برمی‌گردد',
      '/loop': 'اجرای دوبارهٔ یک پرامپت با فاصلهٔ تکرار در این گفت‌وگو',
      '/status': 'نمایش وضعیت فعلی گفت‌وگو',
      '/model': 'تعویض مدل این گفت‌وگو'
    },
    attachUrlDesc: 'ایجنت صفحه را می‌آورد و به‌عنوان بافتار این نوبت می‌گنجاند.',
    queueLostDiscardTip:
      '‏Hermes میانهٔ نوبت ری‌استارت شد و نمی‌تواند این را تمام کند. دورش بیندازید تا نوبت‌های در پشتش اجرا شوند.',
    newSessionPlaceholders: [
      'چه چیزی می‌سازیم؟',
      'کاری به ایجنت بسپار',
      'چه چیزی در ذهن داری؟',
      'آنچه لازم داری را توصیف کن',
      'از کجا شروع کنیم؟',
      'هرچه می‌خواهی بپرس',
      'با یک هدف شروع کن'
    ],
    queueDroppedBody:
      'این مدخل صف پس‌زمینه حذف شد چون گفت‌وگویش پس از تلاش‌های مکرر نتوانست از سر گرفته شود. چیز دیگری از صف تأثیر نگرفت.',
    browseAllSessions: 'مرور همهٔ گفت‌وگوها…',
    sessionControls: 'کنترل‌های گفت‌وگو'
  },
  statusStack: {
    coding: {
      agentShip: 'از ایجنت بخواه PR باز کند'
    },
    control: {
      waitSession: target => `در انتظار گفت‌وگو ${target}`,
      loopDeferredNotice: 'یک هدف فعال در حال حاضر گفت‌وگو را کنترل می‌کند.',
      continuationBusy: 'هدف از سر گرفته شد — گفت‌وگو مشغول است؛ برای ادامه، پاسخ فعلی را متوقف کنید (دکمهٔ توقف یا Esc)',
      controlUnavailable: msg => `کنترل‌های گفت‌وگو در دسترس نیستند: ${msg}`
    }
  },
  install: {
    setupChoiceDesc:
      'این اپ را به ماشینی که از قبل Hermes را اجرا می‌کند وصل کنید، یا Hermes را به‌صورت محلی روی همین رایانه نصب کنید.',
    setupChoiceDescLocal: '‏Hermes را روی همین رایانه نصب کنید، یا به ماشینی که از قبل Hermes را اجرا می‌کند وصل شوید.',
    remoteSetupDesc: 'نشانی ماشین خود را وارد کنید. Hermes Desktop تشخیص می‌دهد توکن می‌خواهد یا ورود مرورگری.',
    remoteUrlTitle: 'نشانی ماشین',
    remoteUrlDesc: 'نشانی پایهٔ Hermes روی ماشین را بدهید؛ در حالت راه دور همراه https://.',
    probing: 'در حال تشخیص احراز هویت ماشین…',
    authNeedsOauth: provider => `پیش از آزمایش این ماشین با ${provider} وارد شوید.`,
    enterUrlFirst: 'ابتدا نشانی ماشین را وارد کنید.',
    tokenDesc: 'توکن نشست را از فایل .env هرمس روی ماشین راه دور بچسبانید.',
    incompleteSignInTest: 'پیش از آزمایش این ماشین که OAuth می‌گیرد، وارد شوید.',
    incompleteTokenTest: 'پیش از آزمایش این ماشین، توکن نشست را وارد کنید.',
    connectExistingDesc: 'از ماشین راه دور با توکن نشست یا ورود مرورگری استفاده کنید. نصب محلی شروع نمی‌شود.',
    remoteUrlPlaceholder: 'https://hermes.example.com'
  },
  onboarding: {
    headerTitle: 'ایجنت خود را راه بیندازیم'
  },
  shell: {
    gatewayMenu: {
      gateway: 'ماشین',
      reconnectGateway: 'اتصال مجدد ماشین',
      machineSettings: 'ماشین‌ها',
      restartTitle: 'ری‌استارت Hermes روی این ماشین؟',
      switchToMachine: 'رفتن به این ماشین',
      restartBody: 'نوبت‌های در حال اجرا روی این ماشین متوقف می‌شوند. چند ثانیه بعد برمی‌گردد و خودش وصل می‌شود.'
    },
    approvalMode: {
      perProfile: 'بر پایهٔ ایجنت',
      perProfileDescription: 'حالت‌های تأیید برای هر ایجنت جدا تنظیم می‌شوند. برای تغییر، یک ایجنت را باز کنید.'
    },
    statusbar: {
      gateway: 'ماشین',
      gatewayTitle: 'ماشین',
      cron: 'روتین‌ها',
      openCron: 'بازکردن روتین‌ها',
      toggleSessionTimer: 'زمان‌سنج گفت‌وگو',
      cacheHitRateTitle: 'نرخ برخورد کش پرامپت در این گفت‌وگو — توکن‌های کش‌شده ارزان‌ترند، پس بیشتر بهتر'
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: 'ماشین حذف شد',
    terminalGatewayRemovedBody: 'ماشینی که این ترمینال رویش اجرا می‌شد حذف شد، پس بازنمی‌شود. این تب را ببندید.',
    terminalGatewayNoShellBody: 'این ماشین دسترسی پوسته ندارد، پس این ترمینال بازنمی‌شود. این تب را ببندید.',
    terminalGatewayTooOldBody:
      'Hermes این ماشین برای ترمینال‌های راه دور خیلی قدیمی است. Hermes آن‌جا را به‌روز کنید، بعد ترمینال جدیدی باز کنید.',
    terminalGatewayUnresolvedBody:
      'دسکتاپ ماشین‌های ذخیره‌شده‌اش را بارگیری نکرد، پس این ترمینال هنوز باز نمی‌شود. با بارگیری آن‌ها باز می‌شود.'
  },
  preview: {
    saveScopeChanged: 'برای ذخیرهٔ این پیش‌نویس، به اتصال و ایجنت اصلی برگردید.',
    web: {
      restarting: 'ایجنت در حال ری‌استارت سرور است…',
      askRestart: 'از ایجنت بخواه سرور را ری‌استارت کند',
      lookingRestart: taskId => `ایجنت دنبال سرور پیش‌نمایشی برای ری‌استارت می‌گردد (${taskId})`,
      restartingMessage: 'ایجنت در پس‌زمینه کار می‌کند. پیشرفت را در کنسول پیش‌نمایش ببینید.',
      blankPageBody: 'بالای صفحه نشانی‌ای بنویسید تا وب گرد شود، یا از ایجنت بخواهید صفحه‌ای باز کند.',
      finishedRestarting: message => `ایجنت ری‌استارت سرور پیش‌نمایش را تمام کرد${message ? `: ${message}` : ''}`,
      restartFailedMessage: 'ایجنت نتوانست سرور را ری‌استارت کند.',
      stillWorking:
        'ایجنت هنوز کار می‌کند، اما هنوز نتیجهٔ ری‌استارت نرسیده. ممکن است فرمان سرور در پیش‌زمینه در حال اجرا باشد.'
    }
  },
  interfaceMode: {
    hint: 'تغییر می‌دهد چه دیده می‌شود، نه اینکه ایجنت چه می‌تواند بکند.',
    simple: {
      description: 'برای گفت‌وگو با ایجنت شما. نوار کناری و گفت‌وگو؛ بدون ترمینال، فایل یا پنل‌های تفاوت.'
    }
  },
  assistant: {
    thread: {
      loadingResponse: 'ایجنت در حال بارگیری پاسخ است',
      errorLayers: {
        generic: 'ایجنت نتوانست این پاسخ را تمام کند',
        runtime: 'ایجنت به مشکلی برخورد'
      },
      errorLayerBodies: {
        generic: 'هنگام پاسخ‌دادن ایجنت چیزی خراب شد. دوباره تلاش کنید، یا اگر تکرار شد جزئیات را کپی کنید.'
      },
      errorCodes: {
        no_reply: {
          body: 'ایجنت این نوبت را تمام کرد، اما پاسخی به این پنجره نرسید. برای ارسال دوباره، دوباره تلاش کنید.'
        },
        loop_error: {
          title: 'ایجنت نتوانست این گام را تمام کند'
        },
        SESSION_OWNER_BUSY: {
          title: 'ایجنت در این گفت‌وگو مشغول است'
        },
        cron_session_read_only: {
          title: 'این گفت‌وگو متعلق به یک روتین است',
          body: 'این گفت‌وگو فقط روتینش را اجرا می‌کند. پیام شما اجرا نشد. برای ارسال، گفت‌گوی جدیدی شروع کنید.'
        },
        SESSION_OWNER_UNCONFIRMED: {
          body: 'Hermes پیام شما را به‌موقع تأیید نکرد. اگر در صف بود، پس از پایان یا رفع نوبت قبلی اجرا می‌شود. پیش از ارسال دوباره، گفت‌وگو را بررسی کنید.'
        },
        launch_credentials_unavailable: {
          body: 'این گفت‌وگو با کلید API‌ای شروع شد که از آن زمان تغییر کرده یا حذف شده، پس پیام شما ارسال نشد. یک گفت‌گوی باز هرگز خودسرانه به کلید دیگری نمی‌رود. برای استفاده از کلید فعلی، گفت‌گوی جدیدی شروع کنید.'
        }
      },
      errorToastTitle: 'ایجنت نتوانست پاسخ را تمام کند',
      loadingSession: 'در حال بارگیری گفت‌وگو',
      errorStartNewSession: 'شروع گفت‌گوی جدید'
    },
    approval: {
      access: {
        alwaysDescription: 'پوشه به سندباکس این ایجنت اضافه می‌شود. Hermes در هیچ گفت‌وگویی دوباره برایش نمی‌پرسد.'
      },
      network: {
        alwaysDescription: 'سایت به سایت‌های مجاز این ایجنت اضافه می‌شود. Hermes در هیچ گفت‌وگویی دوباره برایش نمی‌پرسد.'
      },
      timedOutSystemLine:
        'زمان تأیید تمام شد — فرمان اجرا نشد. از ایجنت بخواهید دوباره تلاش کند، یا سقف را در تنظیمات ← امنیت ← زمان تأیید بالا ببرید.',
      alwaysDescription: pattern =>
        `این، الگوی «${pattern}» را به فهرست مجاز دائمی شما می‌افزاید (~/.hermes/config.yaml). ایجنت برای فرمان‌هایی مثل این دوباره نمی‌پرسد — نه در این گفت‌وگو و نه در هیچ گفت‌وگوی آینده.`,
      allowSession: 'برای این گفت‌وگو مجاز'
    },
    themePicker: {
      basicDetail: 'برای گفت‌وگو با ایجنت شما.'
    },
    catalogInstall: {
      targetProfile: profile => `برای ایجنت ${profile} شما نصب می‌شود`
    },
    tool: {
      titles: {
        cronjob: {
          done: 'روتین',
          pending: 'در حال راه‌اندازی روتین',
          pendingAction: 'در حال راه‌اندازی'
        },
        session_search_recall: {
          done: 'تاریخچهٔ گفت‌وگو جست‌وجو شد',
          pending: 'در حال جست‌وجوی تاریخچهٔ گفت‌وگو'
        }
      }
    },
    mcpSetup: {
      reloadFailed: 'سرور ذخیره شد، اما بارگیری مجدد ابزارهای MCP ناموفق بود — در گفت‌وگوی بعدی بارگیری می‌شوند'
    }
  },
  prompts: {
    sudoInstallDesc:
      'ایجنت برای نصب بسته‌های صفحهٔ ایجنت (TigerVNC + Xfce) روی ماشینش به رمز sudo شما نیاز دارد. فقط به آن ماشین فرستاده می‌شود.',
    secretDesc: 'ایجنت برای ادامه به یک اعتبارنامه نیاز دارد.',
    vaultSaveDesc: origin =>
      `ایجنت به صفحهٔ ورودی در ${origin} رسید و ورودی برایش ندارد. یک‌بار اینجا واردش کنید؛ روی همین ماشین رمزنگاری می‌شود و بدون آنکه مدل رمز را ببیند در صفحه پر می‌شود.`,
    vaultCodeDesc: site =>
      `${site} کد یک‌باره می‌خواهد (پیامک، ایمیل یا اپ احرازکننده). اینجا واردش کنید و ایجنت در صفحه تایپش می‌کند؛ مدل هرگز نمی‌بیندش.`,
    vaultCodeFootnote:
      'نکته: کلید احرازکننده را با این ورود در تنظیمات ← رمزها و ورودها ذخیره کنید تا ایجنت کدها را برایتان وارد کند.',
    sudoDesc:
      'پیش از وارد کردن رمز sudo، فرمان را بازبینی کنید. رمز شما به ایجنتِ اجراکننده فرستاده و برای این گفت‌وگو کش می‌شود.'
  },
  desktop: {
    profileStatus: current =>
      `ایجنت: ${current}. با /profile <name> یا انتخابگر «گفت‌گوی جدید» گفت‌وگویی با ایجنت دیگری شروع کنید.`,
    unknownProfile: 'ایجنت ناشناس',
    noProfileNamed: (target, available) => `ایجنتی با نام «${target}» نیست. موجود: ${available}`,
    newChatsProfile: name => `گفت‌وگوهای جدید از ایجنت ${name} استفاده می‌کنند.`,
    setProfileFailed: 'تنظیم ایجنت ناموفق بود',
    resumeStrandedBody:
      'اتصال به این گفت‌وگو شکست خورد و تلاش‌های خودکار رها شد. بررسی کنید Hermes روی ماشین در حال اجراست، بعد دوباره تلاش کنید.',
    poolSlotTimeoutBody:
      'ایجنت‌های در حال اجرا از سقف این رایانه بیشترند. سقف را در تنظیمات ← پیشرفته بالا ببرید، یا تا پایان یکی منتظر بمانید و دوباره تلاش کنید.',
    sessionUnavailable: 'گفت‌وگو در دسترس نیست',
    createSessionFailed: 'ساخت گفت‌گوی جدید ممکن نشد',
    yoloSystem: active => `‏YOLO برای این گفت‌وگو ${active ? 'روشن' : 'خاموش'}`,
    resumeStrandedTitle: 'این گفت‌وگو بارگیری نشد',
    sessionBusy: 'گفت‌وگو مشغول است',
    cwdStagedMessage: 'برای اعمال تغییرهای cwd روی این گفت‌گوی فعال، بک‌اند دسکتاپ را ری‌استارت کنید.',
    sessionExported: 'از گفت‌وگو خروجی گرفته شد',
    sessionExportFailed: 'خروجی گفت‌وگو ممکن نشد',
    sessionOpenFailed: 'این گفت‌وگو باز نشد'
  },
  tips: {
    items: {
      skills: {
        text: 'مهارت‌ها پوشه‌هایی از دستورالعمل‌اند که ایجنت وقتی کار لازم داشته باشد بارگیری‌شان می‌کند.'
      },
      messaging: {
        title: 'ایجنت شما دور از میز شما'
      },
      artifacts: {
        title: 'هرچه ایجنت شما ساخته',
        text: 'تصیرها، فایل‌ها و پیوندها از هر گفت‌وگو، در کتابخانهٔ شما جمع می‌شوند.'
      },
      cron: {
        text: 'روتین‌ها یک پرامپت را ساعتی، شبانه یا با عبارت cron اجرا می‌کنند.'
      },
      profiles: {
        title: 'ایجنت‌ها جدا هستند',
        text: 'هر ایجنت دستورالعمل‌ها، تنظیمات، حافظه و گفت‌وگوهای خودش را دارد.'
      },
      'command-palette': {
        text: 'گفت‌وگوها، تنظیمات، مهارت‌ها و فرمان‌ها همه به پالت پاسخ می‌دهند.'
      }
    }
  },
  sessionImport: {
    action: 'درون‌ریزی گفت‌وگو',
    search: 'جست‌وجوی گفت‌وگوهای بارگیری‌شده',
    scanError: 'یافتن گفت‌وگوها ممکن نشد',
    emptyHelp: 'گفت‌وگوهای Claude Code و Codex روی این ماشین اینجا ظاهر می‌شوند.',
    searchHelp: 'عنوان یا پوشهٔ دیگری را امتحان کنید، یا گفت‌وگوهای بیشتری بارگیری کنید.',
    more: 'بارگیری گفت‌وگوهای بیشتر',
    chooseHelp: 'یک گفت‌وگو را انتخاب کنید تا تاریخچه‌اش را پیش از آوردن به Hermes بخوانید.'
  },
  titlebar: {
    searchTitle: 'جست‌وجوی گفت‌وگوها، نماها و عملیات‌ها',
    unreadSessions: count => (count === 1 ? '۱ گفت‌وگوی ناخوانده' : `${count.toLocaleString('fa-IR')} گفت‌وگوی ناخوانده`)
  },
  skillDeepLink: {
    installDescription: 'این مهارت در گفت‌وگوهای جدید در دسترس خواهد بود. فقط منابعی را که اعتماد دارید نصب کنید.'
  },
  artifacts: {
    search: 'جست‌وجوی کتابخانه…',
    refresh: 'بازخوانی کتابخانه',
    refreshing: 'در حال بازخوانی کتابخانه',
    indexing: 'در حال نمایه‌گذاری خروجی‌های اخیر گفت‌وگوها',
    noArtifactsTitle: 'هنوز چیزی در کتابخانه نیست',
    noArtifactsDesc: 'تصویرها و خروجی‌های فایلی که گفت‌وگوها بسازند اینجا ظاهر می‌شوند.',
    failedLoad: 'بارگیری کتابخانه ناموفق بود',
    colSession: 'گفت‌وگو'
  },
  artifactPreview: {
    missingTitle: 'مورد در دسترس نیست',
    missingBody: 'این مورد دیگر در کتابخانه نیست.'
  },
  updates: {
    applyStatus: {
      noReturn: 'بک‌اند برنگشت. به‌روزرسانی ممکن است کامل نشده باشد — ماشین اجراکنندهٔ Hermes را بررسی کنید.'
    }
  },
  freeTier: {
    busyBody: wait =>
      `‏Hermes نتوانست ورود شما را تمام کند چون سرویس Nous مشغول است. پس از ${wait} دوباره تلاش کنید. گفت‌وگوی شما همین‌جا منتظر است.`,
    unreachableBody:
      'Hermes برای تمام کردن ورود شما به سرویس Nous نرسید. اتصال اینترنتتان را بررسی و دوباره تلاش کنید. گفت‌وگوی شما همین‌جا منتظر است.',
    setupFailed: {
      locked: 'این گفت‌وگو بدون ورود ادامه نمی‌یابد. برای ادامه وارد شوید یا حساب رایگان Nous بسازید.'
    }
  },
  zones: {
    closeRunningBody:
      'این گفت‌وگو هنوز مشغول کار است (یا منتظر ورودی شما). بستن تب آن را پنهان می‌کند — گفت‌وگو پیشرفتش را نگه می‌دارد و از نوار کناری بازگشت‌پذیر است.',
    newSessionTab: 'تب گفت‌گوی جدید'
  }
}
