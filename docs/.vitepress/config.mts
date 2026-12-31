import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/eu5-economy-automation/',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/eu5-economy-automation/thumbnail.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Alegreya:wght@500;700&family=Source+Sans+3:wght@400;600;700&display=swap' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&family=Noto+Serif+JP:wght@400;600;700&display=swap' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&family=Noto+Serif+KR:wght@400;600;700&display=swap' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&family=Noto+Serif+SC:wght@400;600;700&display=swap' }],
  ],
  themeConfig: {
    logo: '/thumbnail.png',
    aside: false,
    search: {
      provider: 'local',
      options: {
        locales: {
        "pt-BR": {
                "translations": {
                        "button": {
                                "buttonText": "Pesquisar",
                                "buttonAriaLabel": "Pesquisar"
                        },
                        "modal": {
                                "displayDetails": "Mostrar detalhes",
                                "resetButtonTitle": "Limpar pesquisa",
                                "backButtonTitle": "Fechar pesquisa",
                                "noResultsText": "Nenhum resultado para",
                                "footer": {
                                        "selectText": "selecionar",
                                        "selectKeyAriaLabel": "enter",
                                        "navigateText": "navegar",
                                        "navigateUpKeyAriaLabel": "seta para cima",
                                        "navigateDownKeyAriaLabel": "seta para baixo",
                                        "closeText": "fechar",
                                        "closeKeyAriaLabel": "escape"
                                }
                        }
                }
        },
        "fr": {
                "translations": {
                        "button": {
                                "buttonText": "Rechercher",
                                "buttonAriaLabel": "Rechercher"
                        },
                        "modal": {
                                "displayDetails": "Afficher les détails",
                                "resetButtonTitle": "Réinitialiser la recherche",
                                "backButtonTitle": "Fermer la recherche",
                                "noResultsText": "Aucun résultat pour",
                                "footer": {
                                        "selectText": "sélectionner",
                                        "selectKeyAriaLabel": "entrée",
                                        "navigateText": "naviguer",
                                        "navigateUpKeyAriaLabel": "flèche haut",
                                        "navigateDownKeyAriaLabel": "flèche bas",
                                        "closeText": "fermer",
                                        "closeKeyAriaLabel": "échap"
                                }
                        }
                }
        },
        "de": {
                "translations": {
                        "button": {
                                "buttonText": "Suchen",
                                "buttonAriaLabel": "Suchen"
                        },
                        "modal": {
                                "displayDetails": "Details anzeigen",
                                "resetButtonTitle": "Suche zurücksetzen",
                                "backButtonTitle": "Suche schließen",
                                "noResultsText": "Keine Ergebnisse für",
                                "footer": {
                                        "selectText": "auswählen",
                                        "selectKeyAriaLabel": "Eingabe",
                                        "navigateText": "navigieren",
                                        "navigateUpKeyAriaLabel": "Pfeil hoch",
                                        "navigateDownKeyAriaLabel": "Pfeil runter",
                                        "closeText": "schließen",
                                        "closeKeyAriaLabel": "Escape"
                                }
                        }
                }
        },
        "ja": {
                "translations": {
                        "button": {
                                "buttonText": "検索",
                                "buttonAriaLabel": "検索"
                        },
                        "modal": {
                                "displayDetails": "詳細を表示",
                                "resetButtonTitle": "検索をクリア",
                                "backButtonTitle": "検索を閉じる",
                                "noResultsText": "一致する結果がありません：",
                                "footer": {
                                        "selectText": "選択",
                                        "selectKeyAriaLabel": "Enter",
                                        "navigateText": "移動",
                                        "navigateUpKeyAriaLabel": "上矢印",
                                        "navigateDownKeyAriaLabel": "下矢印",
                                        "closeText": "閉じる",
                                        "closeKeyAriaLabel": "Escape"
                                }
                        }
                }
        },
        "ko": {
                "translations": {
                        "button": {
                                "buttonText": "검색",
                                "buttonAriaLabel": "검색"
                        },
                        "modal": {
                                "displayDetails": "세부 정보 보기",
                                "resetButtonTitle": "검색 초기화",
                                "backButtonTitle": "검색 닫기",
                                "noResultsText": "결과 없음:",
                                "footer": {
                                        "selectText": "선택",
                                        "selectKeyAriaLabel": "Enter",
                                        "navigateText": "이동",
                                        "navigateUpKeyAriaLabel": "위쪽 화살표",
                                        "navigateDownKeyAriaLabel": "아래쪽 화살표",
                                        "closeText": "닫기",
                                        "closeKeyAriaLabel": "Escape"
                                }
                        }
                }
        },
        "pl": {
                "translations": {
                        "button": {
                                "buttonText": "Szukaj",
                                "buttonAriaLabel": "Szukaj"
                        },
                        "modal": {
                                "displayDetails": "Pokaż szczegóły",
                                "resetButtonTitle": "Wyczyść wyszukiwanie",
                                "backButtonTitle": "Zamknij wyszukiwanie",
                                "noResultsText": "Brak wyników dla",
                                "footer": {
                                        "selectText": "wybierz",
                                        "selectKeyAriaLabel": "enter",
                                        "navigateText": "nawiguj",
                                        "navigateUpKeyAriaLabel": "strzałka w górę",
                                        "navigateDownKeyAriaLabel": "strzałka w dół",
                                        "closeText": "zamknij",
                                        "closeKeyAriaLabel": "escape"
                                }
                        }
                }
        },
        "ru": {
                "translations": {
                        "button": {
                                "buttonText": "Поиск",
                                "buttonAriaLabel": "Поиск"
                        },
                        "modal": {
                                "displayDetails": "Показать подробности",
                                "resetButtonTitle": "Сбросить поиск",
                                "backButtonTitle": "Закрыть поиск",
                                "noResultsText": "Нет результатов для",
                                "footer": {
                                        "selectText": "выбрать",
                                        "selectKeyAriaLabel": "Enter",
                                        "navigateText": "переход",
                                        "navigateUpKeyAriaLabel": "стрелка вверх",
                                        "navigateDownKeyAriaLabel": "стрелка вниз",
                                        "closeText": "закрыть",
                                        "closeKeyAriaLabel": "Escape"
                                }
                        }
                }
        },
        "zh-CN": {
                "translations": {
                        "button": {
                                "buttonText": "搜索",
                                "buttonAriaLabel": "搜索"
                        },
                        "modal": {
                                "displayDetails": "显示详细信息",
                                "resetButtonTitle": "清除查询条件",
                                "backButtonTitle": "关闭搜索",
                                "noResultsText": "无法找到相关结果：",
                                "footer": {
                                        "selectText": "选择",
                                        "selectKeyAriaLabel": "Enter",
                                        "navigateText": "切换",
                                        "navigateUpKeyAriaLabel": "上箭头",
                                        "navigateDownKeyAriaLabel": "下箭头",
                                        "closeText": "关闭",
                                        "closeKeyAriaLabel": "Escape"
                                }
                        }
                }
        },
        "es": {
                "translations": {
                        "button": {
                                "buttonText": "Buscar",
                                "buttonAriaLabel": "Buscar"
                        },
                        "modal": {
                                "displayDetails": "Mostrar detalles",
                                "resetButtonTitle": "Restablecer búsqueda",
                                "backButtonTitle": "Cerrar búsqueda",
                                "noResultsText": "Sin resultados para",
                                "footer": {
                                        "selectText": "seleccionar",
                                        "selectKeyAriaLabel": "enter",
                                        "navigateText": "navegar",
                                        "navigateUpKeyAriaLabel": "flecha arriba",
                                        "navigateDownKeyAriaLabel": "flecha abajo",
                                        "closeText": "cerrar",
                                        "closeKeyAriaLabel": "escape"
                                }
                        }
                }
        },
        "tr": {
                "translations": {
                        "button": {
                                "buttonText": "Ara",
                                "buttonAriaLabel": "Ara"
                        },
                        "modal": {
                                "displayDetails": "Ayrıntıları göster",
                                "resetButtonTitle": "Aramayı sıfırla",
                                "backButtonTitle": "Aramayı kapat",
                                "noResultsText": "Sonuç bulunamadı:",
                                "footer": {
                                        "selectText": "seç",
                                        "selectKeyAriaLabel": "enter",
                                        "navigateText": "gezin",
                                        "navigateUpKeyAriaLabel": "yukarı ok",
                                        "navigateDownKeyAriaLabel": "aşağı ok",
                                        "closeText": "kapat",
                                        "closeKeyAriaLabel": "escape"
                                }
                        }
                }
        }
},
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lencon14/eu5-economy-automation' },
    ],
  },
  locales: {
  "root": {
    "label": "English",
    "lang": "en-US",
    "title": "Economy Automation",
    "description": "EU5's economy is too big to run by hand, and too important to hand over blindly. Economy Automation lets you choose what to delegate — construction, production methods, trade, finances, the Cabinet, and Maritime Presence — with your own spending limits and exclusions. Everything else stays yours, and switching the mod off restores the game's automation it turned off.",
    "themeConfig": {
      "nav": [
        {
          "text": "Overview",
          "link": "/guide/getting-started"
        },
        {
          "text": "Specification",
          "link": "/guide/overview-and-pm"
        },
        {
          "text": "Settings",
          "link": "/guide/settings"
        },
        {
          "text": "Reference",
          "link": "/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Guide",
          "items": [
            {
              "text": "Getting Started",
              "link": "/guide/getting-started"
            },
            {
              "text": "Settings Window & Lists",
              "link": "/guide/settings"
            }
          ]
        },
        {
          "text": "Specification",
          "items": [
            {
              "text": "When It Runs & Production Methods",
              "link": "/guide/overview-and-pm"
            },
            {
              "text": "Buildings, New Construction & RGOs",
              "link": "/guide/construction"
            },
            {
              "text": "Control, Markets, Places & Urban Rights",
              "link": "/guide/territory"
            },
            {
              "text": "Money Rules, Trade & Operations",
              "link": "/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Optional Systems",
          "items": [
            {
              "text": "Cabinet",
              "link": "/guide/cabinet"
            },
            {
              "text": "Maritime Presence",
              "link": "/guide/navy"
            },
            {
              "text": "Research",
              "link": "/guide/research"
            }
          ]
        },
        {
          "text": "Technical Reference",
          "items": [
            {
              "text": "Exact Conditions & Formulas",
              "link": "/reference/conditions-and-formulas"
            },
            {
              "text": "Diagnostics & Troubleshooting",
              "link": "/reference/troubleshooting"
            },
            {
              "text": "Compatibility & API (v6)",
              "link": "/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "On this page"
      },
      "docFooter": {
        "prev": "Previous page",
        "next": "Next page"
      }
    }
  },
  "pt-BR": {
    "label": "Brazilian Portuguese (Português)",
    "lang": "pt-BR",
    "title": "Automatização da Economia",
    "description": "A economia de EU5 é grande demais para administrar à mão e importante demais para entregar às cegas. Com a “Automatização da Economia”, você escolhe o que delegar — construção, métodos de produção, comércio, finanças, Conselho de Ministros e Presença Marítima — com seus próprios limites de gastos e exclusões. Todo o resto continua seu, e desligar o mod devolve as automações do jogo que ele desligou.",
    "themeConfig": {
      "nav": [
        {
          "text": "Visão geral",
          "link": "/pt-BR/guide/getting-started"
        },
        {
          "text": "Especificação",
          "link": "/pt-BR/guide/overview-and-pm"
        },
        {
          "text": "Configurações",
          "link": "/pt-BR/guide/settings"
        },
        {
          "text": "Referência",
          "link": "/pt-BR/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Guia",
          "items": [
            {
              "text": "Primeiros passos",
              "link": "/pt-BR/guide/getting-started"
            },
            {
              "text": "Janela de Configurações e Listas",
              "link": "/pt-BR/guide/settings"
            }
          ]
        },
        {
          "text": "Especificação",
          "items": [
            {
              "text": "Execução e Métodos de Produção",
              "link": "/pt-BR/guide/overview-and-pm"
            },
            {
              "text": "Edificações, Construção e O.C.R.",
              "link": "/pt-BR/guide/construction"
            },
            {
              "text": "Controle, Mercados, Locais e Direitos",
              "link": "/pt-BR/guide/territory"
            },
            {
              "text": "Regras de Dinheiro, Comércio e Operações",
              "link": "/pt-BR/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Sistemas opcionais",
          "items": [
            {
              "text": "Conselho de Ministros",
              "link": "/pt-BR/guide/cabinet"
            },
            {
              "text": "Presença Marítima",
              "link": "/pt-BR/guide/navy"
            },
            {
              "text": "Pesquisa",
              "link": "/pt-BR/guide/research"
            }
          ]
        },
        {
          "text": "Referência Técnica",
          "items": [
            {
              "text": "Condições e Fórmulas Exatas",
              "link": "/pt-BR/reference/conditions-and-formulas"
            },
            {
              "text": "Diagnóstico e Soluções",
              "link": "/pt-BR/reference/troubleshooting"
            },
            {
              "text": "Compatibilidade e API (v6)",
              "link": "/pt-BR/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "Nesta página"
      },
      "docFooter": {
        "prev": "Página anterior",
        "next": "Próxima página"
      }
    }
  },
  "fr": {
    "label": "French (Français)",
    "lang": "fr-FR",
    "title": "Automatisation de l'économie",
    "description": "L'économie d'EU5 est trop vaste pour la gérer à la main, trop importante pour la confier à l'aveugle. « Automatisation de l'économie » vous laisse choisir quoi déléguer — construction, techniques de production, commerce, finances, Conseil et Présence maritime — avec vos propres limites de dépense et exclusions. Le reste est à vous ; désactivé, le mod rétablit les automatisations du jeu qu'il avait coupées.",
    "themeConfig": {
      "nav": [
        {
          "text": "Aperçu",
          "link": "/fr/guide/getting-started"
        },
        {
          "text": "Spécification",
          "link": "/fr/guide/overview-and-pm"
        },
        {
          "text": "Paramètres",
          "link": "/fr/guide/settings"
        },
        {
          "text": "Référence",
          "link": "/fr/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Guide",
          "items": [
            {
              "text": "Premiers pas",
              "link": "/fr/guide/getting-started"
            },
            {
              "text": "Fenêtre des paramètres & Listes",
              "link": "/fr/guide/settings"
            }
          ]
        },
        {
          "text": "Spécification",
          "items": [
            {
              "text": "Fonctionnement & Techniques",
              "link": "/fr/guide/overview-and-pm"
            },
            {
              "text": "Bâtiments, Construction & O.C.R.",
              "link": "/fr/guide/construction"
            },
            {
              "text": "Contrôle, Marchés, Lieux & Droits urbains",
              "link": "/fr/guide/territory"
            },
            {
              "text": "Budget, Commerce & Opérations",
              "link": "/fr/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Systèmes optionnels",
          "items": [
            {
              "text": "Conseil",
              "link": "/fr/guide/cabinet"
            },
            {
              "text": "Présence maritime",
              "link": "/fr/guide/navy"
            },
            {
              "text": "Recherche",
              "link": "/fr/guide/research"
            }
          ]
        },
        {
          "text": "Référence technique",
          "items": [
            {
              "text": "Conditions exactes et formules",
              "link": "/fr/reference/conditions-and-formulas"
            },
            {
              "text": "Diagnostics et dépannage",
              "link": "/fr/reference/troubleshooting"
            },
            {
              "text": "Compatibilité et API (v6)",
              "link": "/fr/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "Sur cette page"
      },
      "docFooter": {
        "prev": "Page précédente",
        "next": "Page suivante"
      }
    }
  },
  "de": {
    "label": "German (Deutsch)",
    "lang": "de-DE",
    "title": "Wirtschafts-Automatisierung",
    "description": "Die Wirtschaft von EU5 ist zu groß für Handarbeit und zu wichtig, um sie blind abzugeben. Mit „Wirtschafts-Automatisierung“ wählen Sie, was Sie abgeben — Bau, Produktionsmethoden, Handel, Finanzen, Kabinett und Marinepräsenz — mit eigenen Ausgabegrenzen und Ausnahmen. Der Rest bleibt bei Ihnen; abgeschaltet stellt der Mod die von ihm deaktivierten Spielautomatisierungen wieder her.",
    "themeConfig": {
      "nav": [
        {
          "text": "Übersicht",
          "link": "/de/guide/getting-started"
        },
        {
          "text": "Spezifikation",
          "link": "/de/guide/overview-and-pm"
        },
        {
          "text": "Einstellungen",
          "link": "/de/guide/settings"
        },
        {
          "text": "Referenz",
          "link": "/de/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Anleitung",
          "items": [
            {
              "text": "Erste Schritte",
              "link": "/de/guide/getting-started"
            },
            {
              "text": "Einstellungsfenster & Listen",
              "link": "/de/guide/settings"
            }
          ]
        },
        {
          "text": "Spezifikation",
          "items": [
            {
              "text": "Ablauf & Produktionsmethoden",
              "link": "/de/guide/overview-and-pm"
            },
            {
              "text": "Gebäude, Neubau & RG",
              "link": "/de/guide/construction"
            },
            {
              "text": "Kontrolle, Märkte, Orte & Stadtrechte",
              "link": "/de/guide/territory"
            },
            {
              "text": "Geldregeln, Handel & Finanzen",
              "link": "/de/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Optionale Systeme",
          "items": [
            {
              "text": "Kabinett",
              "link": "/de/guide/cabinet"
            },
            {
              "text": "Marinepräsenz",
              "link": "/de/guide/navy"
            },
            {
              "text": "Forschung",
              "link": "/de/guide/research"
            }
          ]
        },
        {
          "text": "Technische Referenz",
          "items": [
            {
              "text": "Genaue Bedingungen & Formeln",
              "link": "/de/reference/conditions-and-formulas"
            },
            {
              "text": "Diagnose & Fehlerbehebung",
              "link": "/de/reference/troubleshooting"
            },
            {
              "text": "Kompatibilität & API (v6)",
              "link": "/de/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "Auf dieser Seite"
      },
      "docFooter": {
        "prev": "Vorherige Seite",
        "next": "Nächste Seite"
      }
    }
  },
  "ja": {
    "label": "Japanese (日本語)",
    "lang": "ja-JP",
    "title": "経済の自動化",
    "description": "EU5 の経済は、手で回すには大きすぎ、何も考えずに任せるには大事すぎます。この MOD では、建設・生産方法・交易・収支・内閣・海洋プレゼンスから任せたい範囲を選び、予算や除外先も自分で決められます。残りはあなたのもの。MOD を切れば、引き継いだゲームの自動化は元に戻ります。",
    "themeConfig": {
      "nav": [
        {
          "text": "概要",
          "link": "/ja/guide/getting-started"
        },
        {
          "text": "仕様",
          "link": "/ja/guide/overview-and-pm"
        },
        {
          "text": "設定",
          "link": "/ja/guide/settings"
        },
        {
          "text": "技術リファレンス",
          "link": "/ja/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "ガイド",
          "items": [
            {
              "text": "はじめに",
              "link": "/ja/guide/getting-started"
            },
            {
              "text": "設定ウィンドウと一覧",
              "link": "/ja/guide/settings"
            }
          ]
        },
        {
          "text": "仕様",
          "items": [
            {
              "text": "動作と生産方法",
              "link": "/ja/guide/overview-and-pm"
            },
            {
              "text": "建造物・新築・RGO・追加建設",
              "link": "/ja/guide/construction"
            },
            {
              "text": "支配度・市場・場所・都市特権",
              "link": "/ja/guide/territory"
            },
            {
              "text": "お金のルール・交易・収支",
              "link": "/ja/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "任意の機能",
          "items": [
            {
              "text": "内閣",
              "link": "/ja/guide/cabinet"
            },
            {
              "text": "海洋プレゼンス",
              "link": "/ja/guide/navy"
            },
            {
              "text": "研究",
              "link": "/ja/guide/research"
            }
          ]
        },
        {
          "text": "技術リファレンス",
          "items": [
            {
              "text": "正確な条件と計算式",
              "link": "/ja/reference/conditions-and-formulas"
            },
            {
              "text": "診断・トラブルシューティング",
              "link": "/ja/reference/troubleshooting"
            },
            {
              "text": "互換性と API (v6)",
              "link": "/ja/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "このページの目次"
      },
      "docFooter": {
        "prev": "前のページ",
        "next": "次のページ"
      }
    }
  },
  "ko": {
    "label": "Korean (한국어)",
    "lang": "ko-KR",
    "title": "경제 자동화",
    "description": "EU5의 경제는 일일이 손으로 다루기엔 너무 크고, 아무렇게나 맡기기엔 너무 중요합니다. “경제 자동화”에서는 건설·생산 방식·교역·재정·내각·해상 장악력 중 맡길 범위를 직접 고르고, 예산과 제외 대상도 직접 정할 수 있습니다. 나머지는 모두 당신의 몫이며, 모드를 끄면 모드가 꺼둔 게임 자동화가 다시 돌아옵니다.",
    "themeConfig": {
      "nav": [
        {
          "text": "개요",
          "link": "/ko/guide/getting-started"
        },
        {
          "text": "사양",
          "link": "/ko/guide/overview-and-pm"
        },
        {
          "text": "설정",
          "link": "/ko/guide/settings"
        },
        {
          "text": "기술 사양",
          "link": "/ko/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "가이드",
          "items": [
            {
              "text": "시작하기",
              "link": "/ko/guide/getting-started"
            },
            {
              "text": "설정 창과 목록",
              "link": "/ko/guide/settings"
            }
          ]
        },
        {
          "text": "사양",
          "items": [
            {
              "text": "작동 방식과 생산 방식",
              "link": "/ko/guide/overview-and-pm"
            },
            {
              "text": "건물, 신축 및 R.G.O.",
              "link": "/ko/guide/construction"
            },
            {
              "text": "지배, 시장, 지점 및 도시권",
              "link": "/ko/guide/territory"
            },
            {
              "text": "자금 규칙, 교역 및 운영",
              "link": "/ko/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "선택 기능",
          "items": [
            {
              "text": "내각",
              "link": "/ko/guide/cabinet"
            },
            {
              "text": "해상 장악력",
              "link": "/ko/guide/navy"
            },
            {
              "text": "연구",
              "link": "/ko/guide/research"
            }
          ]
        },
        {
          "text": "기술 참고 문서",
          "items": [
            {
              "text": "세부 조건 및 공식",
              "link": "/ko/reference/conditions-and-formulas"
            },
            {
              "text": "진단 및 문제 해결",
              "link": "/ko/reference/troubleshooting"
            },
            {
              "text": "호환성 및 API (v6)",
              "link": "/ko/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "이 페이지 목차"
      },
      "docFooter": {
        "prev": "이전 페이지",
        "next": "다음 페이지"
      }
    }
  },
  "pl": {
    "label": "Polish (Polski)",
    "lang": "pl-PL",
    "title": "Automatyzacja gospodarki",
    "description": "Gospodarka EU5 jest zbyt wielka, by prowadzić ją ręcznie, i zbyt ważna, by oddać ją w ciemno. Mod „Automatyzacja gospodarki” pozwala wybrać, co mu powierzysz — budowę, metody produkcji, handel, finanse, gabinet i obecność morską — z własnymi limitami wydatków i wykluczeniami. Wszystko inne zostaje w twoich rękach, a wyłączenie moda przywraca automatyzacje gry, które wyłączył.",
    "themeConfig": {
      "nav": [
        {
          "text": "Przegląd",
          "link": "/pl/guide/getting-started"
        },
        {
          "text": "Specyfikacja",
          "link": "/pl/guide/overview-and-pm"
        },
        {
          "text": "Ustawienia",
          "link": "/pl/guide/settings"
        },
        {
          "text": "Dokumentacja",
          "link": "/pl/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Przewodnik",
          "items": [
            {
              "text": "Pierwsze kroki",
              "link": "/pl/guide/getting-started"
            },
            {
              "text": "Okno ustawień i listy",
              "link": "/pl/guide/settings"
            }
          ]
        },
        {
          "text": "Specyfikacja",
          "items": [
            {
              "text": "Działanie i metody produkcji",
              "link": "/pl/guide/overview-and-pm"
            },
            {
              "text": "Budowle, budowa i Surowce",
              "link": "/pl/guide/construction"
            },
            {
              "text": "Kontrola, rynki, lokacje i prawa",
              "link": "/pl/guide/territory"
            },
            {
              "text": "Zasady finansów, handel i operacje",
              "link": "/pl/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Opcjonalne systemy",
          "items": [
            {
              "text": "Gabinet",
              "link": "/pl/guide/cabinet"
            },
            {
              "text": "Obecność morska",
              "link": "/pl/guide/navy"
            },
            {
              "text": "Badania",
              "link": "/pl/guide/research"
            }
          ]
        },
        {
          "text": "Dokumentacja techniczna",
          "items": [
            {
              "text": "Dokładne warunki i wzory",
              "link": "/pl/reference/conditions-and-formulas"
            },
            {
              "text": "Diagnostyka i problemy",
              "link": "/pl/reference/troubleshooting"
            },
            {
              "text": "Zgodność i API (v6)",
              "link": "/pl/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "Na tej stronie"
      },
      "docFooter": {
        "prev": "Poprzednia strona",
        "next": "Następna strona"
      }
    }
  },
  "ru": {
    "label": "Russian (Русский)",
    "lang": "ru-RU",
    "title": "Автоматизация экономики",
    "description": "Экономику EU5 не потянуть вручную и нельзя отдать вслепую. Выбирайте, что поручить: стройку, методы, торговлю, финансы, совет и флот — с лимитами и исключениями. Выключенный мод возвращает выключенную им автоматизацию.",
    "themeConfig": {
      "nav": [
        {
          "text": "Обзор",
          "link": "/ru/guide/getting-started"
        },
        {
          "text": "Спецификация",
          "link": "/ru/guide/overview-and-pm"
        },
        {
          "text": "Настройки",
          "link": "/ru/guide/settings"
        },
        {
          "text": "Справочник",
          "link": "/ru/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Руководство",
          "items": [
            {
              "text": "Начало работы",
              "link": "/ru/guide/getting-started"
            },
            {
              "text": "Окно настроек и списки",
              "link": "/ru/guide/settings"
            }
          ]
        },
        {
          "text": "Спецификация",
          "items": [
            {
              "text": "Работа мода и методы производства",
              "link": "/ru/guide/overview-and-pm"
            },
            {
              "text": "Сооружения, стройка и добыча",
              "link": "/ru/guide/construction"
            },
            {
              "text": "Контроль, рынки, районы и права",
              "link": "/ru/guide/territory"
            },
            {
              "text": "Деньги, торговля и финансы",
              "link": "/ru/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Дополнительно",
          "items": [
            {
              "text": "Совет",
              "link": "/ru/guide/cabinet"
            },
            {
              "text": "Морское присутствие",
              "link": "/ru/guide/navy"
            },
            {
              "text": "Исследование",
              "link": "/ru/guide/research"
            }
          ]
        },
        {
          "text": "Технический справочник",
          "items": [
            {
              "text": "Условия и формулы",
              "link": "/ru/reference/conditions-and-formulas"
            },
            {
              "text": "Диагностика и проблемы",
              "link": "/ru/reference/troubleshooting"
            },
            {
              "text": "Совместимость и API (v6)",
              "link": "/ru/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "На этой странице"
      },
      "docFooter": {
        "prev": "Предыдущая",
        "next": "Следующая"
      }
    }
  },
  "zh-CN": {
    "label": "Simplified Chinese (简体中文)",
    "lang": "zh-CN",
    "title": "经济自动操作",
    "description": "EU5的经济太庞大，无法全靠手动打理；又太重要，不能盲目交出去。“经济自动操作”让你自己选择委托范围——建设、生产方式、贸易、财政、内阁与海上存在——并自行设定支出上限与排除项。其余一切仍归你掌控；关闭本模组后，它关闭的游戏自动化会恢复开启。",
    "themeConfig": {
      "nav": [
        {
          "text": "总览",
          "link": "/zh-CN/guide/getting-started"
        },
        {
          "text": "规格说明",
          "link": "/zh-CN/guide/overview-and-pm"
        },
        {
          "text": "设置",
          "link": "/zh-CN/guide/settings"
        },
        {
          "text": "技术参考",
          "link": "/zh-CN/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "指南",
          "items": [
            {
              "text": "快速上手",
              "link": "/zh-CN/guide/getting-started"
            },
            {
              "text": "设置窗口与列表",
              "link": "/zh-CN/guide/settings"
            }
          ]
        },
        {
          "text": "规格说明",
          "items": [
            {
              "text": "运行方式与生产方式",
              "link": "/zh-CN/guide/overview-and-pm"
            },
            {
              "text": "建筑、新建与原产",
              "link": "/zh-CN/guide/construction"
            },
            {
              "text": "控制力、市场、地点与城镇特权",
              "link": "/zh-CN/guide/territory"
            },
            {
              "text": "资金规则、贸易与收支",
              "link": "/zh-CN/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "可选系统",
          "items": [
            {
              "text": "内阁",
              "link": "/zh-CN/guide/cabinet"
            },
            {
              "text": "海上存在",
              "link": "/zh-CN/guide/navy"
            },
            {
              "text": "研究",
              "link": "/zh-CN/guide/research"
            }
          ]
        },
        {
          "text": "技术参考",
          "items": [
            {
              "text": "精确条件与公式",
              "link": "/zh-CN/reference/conditions-and-formulas"
            },
            {
              "text": "诊断与排查",
              "link": "/zh-CN/reference/troubleshooting"
            },
            {
              "text": "兼容性与 API（v6）",
              "link": "/zh-CN/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "本页目录"
      },
      "docFooter": {
        "prev": "上一页",
        "next": "下一页"
      }
    }
  },
  "es": {
    "label": "Spanish (Español)",
    "lang": "es-ES",
    "title": "Automatización de la economía",
    "description": "La economía de EU5 es demasiado grande para llevarla a mano y demasiado importante para cederla a ciegas. Con «Automatización de la economía» eliges qué delegar — construcción, métodos de producción, comercio, finanzas, Gabinete y Presencia marítima — con tus propios límites de gasto y exclusiones. Lo demás sigue siendo tuyo, y al desactivar el mod vuelven las automatizaciones del juego que apagó.",
    "themeConfig": {
      "nav": [
        {
          "text": "Resumen",
          "link": "/es/guide/getting-started"
        },
        {
          "text": "Especificación",
          "link": "/es/guide/overview-and-pm"
        },
        {
          "text": "Ajustes",
          "link": "/es/guide/settings"
        },
        {
          "text": "Referencia",
          "link": "/es/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Guía",
          "items": [
            {
              "text": "Primeros pasos",
              "link": "/es/guide/getting-started"
            },
            {
              "text": "Ventana de ajustes y Listas",
              "link": "/es/guide/settings"
            }
          ]
        },
        {
          "text": "Especificación",
          "items": [
            {
              "text": "Funcionamiento y Métodos",
              "link": "/es/guide/overview-and-pm"
            },
            {
              "text": "Edificios, Construcción y ORR",
              "link": "/es/guide/construction"
            },
            {
              "text": "Control, Mercados, Ubicaciones y Derechos",
              "link": "/es/guide/territory"
            },
            {
              "text": "Reglas de dinero, Comercio y Finanzas",
              "link": "/es/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "Sistemas opcionales",
          "items": [
            {
              "text": "Gabinete",
              "link": "/es/guide/cabinet"
            },
            {
              "text": "Presencia marítima",
              "link": "/es/guide/navy"
            },
            {
              "text": "Investigación",
              "link": "/es/guide/research"
            }
          ]
        },
        {
          "text": "Referencia técnica",
          "items": [
            {
              "text": "Condiciones y fórmulas exactas",
              "link": "/es/reference/conditions-and-formulas"
            },
            {
              "text": "Diagnóstico y solución",
              "link": "/es/reference/troubleshooting"
            },
            {
              "text": "Compatibilidad y API (v6)",
              "link": "/es/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "En esta página"
      },
      "docFooter": {
        "prev": "Página anterior",
        "next": "Página siguiente"
      }
    }
  },
  "tr": {
    "label": "Turkish (Türkçe)",
    "lang": "tr-TR",
    "title": "Ekonomi Otomatikleştirme",
    "description": "EU5'in ekonomisi elle yönetilemeyecek kadar büyük, körü körüne devredilemeyecek kadar önemli. “Ekonomi Otomatikleştirme” ile neyi devredeceğinizi siz seçersiniz — inşaat, üretim yöntemleri, ticaret, maliye, Kabine ve Denizlerdeki Varlık — kendi harcama sınırlarınız ve hariç tuttuklarınızla. Geri kalan her şey sizde kalır ve modu kapattığınızda kapattığı oyun otomasyonları geri açılır.",
    "themeConfig": {
      "nav": [
        {
          "text": "Genel Bakış",
          "link": "/tr/guide/getting-started"
        },
        {
          "text": "Spesifikasyon",
          "link": "/tr/guide/overview-and-pm"
        },
        {
          "text": "Ayarlar",
          "link": "/tr/guide/settings"
        },
        {
          "text": "Referans",
          "link": "/tr/reference/conditions-and-formulas"
        },
        {
          "text": "Steam Workshop",
          "link": "https://steamcommunity.com/sharedfiles/filedetails/?id=3850941163"
        }
      ],
      "sidebar": [
        {
          "text": "Rehber",
          "items": [
            {
              "text": "Başlangıç",
              "link": "/tr/guide/getting-started"
            },
            {
              "text": "Ayarlar Penceresi ve Listeler",
              "link": "/tr/guide/settings"
            }
          ]
        },
        {
          "text": "Spesifikasyon",
          "items": [
            {
              "text": "Çalışma ve Üretim Yöntemleri",
              "link": "/tr/guide/overview-and-pm"
            },
            {
              "text": "Yapılar, Yeni İnşa ve K.T.O.",
              "link": "/tr/guide/construction"
            },
            {
              "text": "Kontrol, Pazarlar, İller ve Haklar",
              "link": "/tr/guide/territory"
            },
            {
              "text": "Para Kuralları, Ticaret ve İşlemler",
              "link": "/tr/guide/economy-and-trade"
            }
          ]
        },
        {
          "text": "İsteğe bağlı sistemler",
          "items": [
            {
              "text": "Kabine",
              "link": "/tr/guide/cabinet"
            },
            {
              "text": "Denizlerdeki Varlık",
              "link": "/tr/guide/navy"
            },
            {
              "text": "Araştırma",
              "link": "/tr/guide/research"
            }
          ]
        },
        {
          "text": "Teknik Referans",
          "items": [
            {
              "text": "Kesin Koşullar ve Formüller",
              "link": "/tr/reference/conditions-and-formulas"
            },
            {
              "text": "Tanılama ve Sorun Giderme",
              "link": "/tr/reference/troubleshooting"
            },
            {
              "text": "Uyumluluk ve API (v6)",
              "link": "/tr/reference/api-and-compatibility"
            }
          ]
        }
      ],
      "outline": {
        "level": [
          2,
          3
        ],
        "label": "Bu sayfada"
      },
      "docFooter": {
        "prev": "Önceki sayfa",
        "next": "Sonraki sayfa"
      }
    }
  }
},
})
