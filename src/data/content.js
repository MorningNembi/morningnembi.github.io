export const content = {
  kr: {
    hero: {
      greeting: "안녕하세요, 저는",
      name: "이정택",
      ending: "입니다.",
      subtitle: "AI Engineer & Researcher",
      description: "데이터를 토대로 AI 경험 향상을 위해 노력하는 AI 엔지니어입니다.\n새로운 기술을 지켜보기보다 먼저 만들어보며 검증하는 것을 좋아합니다.",
      email: "cvb1060@naver.com",
      github: "https://github.com/MorningNembi"
    },
    about: {
      experience: [
        {
          title: 'AI Agent 개발 인턴',
          company: '제논 (Genon)',
          period: '2026.06 ~ 현재',
          description: [
            '**통합 금융 앱 AI Agent 구축**',
            '금융 도메인 MCP 서버 개발 및 Agent 도구 연동',
            '고신뢰 환경에서의 오동작·리스크 통제 구조 설계'
          ],
          tags: ['AI Agent', 'MCP', 'LLM', '금융']
        },
        {
          title: 'AI Synergy Planning 팀 인턴',
          company: 'NAVER Cloud',
          period: '2025.09 ~ 2026.02',
          description: [
            '**HyperCLOVA X 기반 CLOVA Studio 내부 AX 솔루션 기획 및 PoC 데모 개발**',
            'CLOVA Studio 공식 Cookbook 집필 — MCP 실전 쿡북 4부, 조회수 8k+ (시리즈 합산 1만+, 2026.05 기준)',
            '경쟁사 AI 플랫폼(WatsonX·Bedrock 등) 비교 분석, Skills·DeepAgent 등 최신 기술 검토 후 사내 기술 자산화'
          ],
          tags: ['HyperCLOVA X', 'CLOVA Studio', 'MCP', 'AX 기획']
        },
        {
          title: '생성형 AI 2기 수료',
          company: '카카오테크 부트캠프',
          period: '2025.01 ~ 2025.08',
          description: [
            '**위치 기반 공동구매 서비스 (뭉치면 산다) AI 개발**',
            'URL 기반 공고글 자동 생성과 Multi-Agent 자연어 챗봇 개발',
            '**문서 기반 문제 생성 서비스 (TestPrep AI)** RAG 파이프라인 구축, 해커톤 본선 진출'
          ],
          tags: ['LangGraph', 'RAG', 'Multi-Agent', 'FastAPI']
        },
        {
          title: '연구 보조 계약직',
          company: '한국환경연구원 (KEI)',
          period: '2024.08 ~ 2024.09 등 (2개월 × 5회, 총 10개월)',
          description: [
            '물국토연구본부 환경계획연구실 — 지표면 온도(LST), 수목 탄소 흡수·배출, 식생 지수 관련 연구 보조',
            'QGIS·GeoPandas·Rasterio 기반 공간 데이터 처리, 머신러닝 모델 학습을 통한 예측 연구 보조'
          ],
          tags: ['GIS', 'Remote Sensing', 'ML', 'Python']
        }
      ],
      education: [
        {
          title: '서울시립대학교',
          degree: '공간정보공학과 학사',
          period: '2019.03 ~ 2025.08',
          description: [
            '학점 3.50/4.5 (전공 3.76/4.5)',
            '공간데이터베이스 연구실 학부연구생 (2022.12 ~ 2024.12)'
          ]
        }
      ],
      certs: [
        {
          title: '정보처리기사',
          issuer: '한국산업인력공단',
          date: '2026.06.12'
        },
        {
          title: '빅데이터분석기사',
          issuer: '한국데이터산업진흥원',
          date: '2024.07.12'
        },
        {
          title: 'SQLD',
          issuer: '한국데이터산업진흥원',
          date: '2023.12.15'
        },
        {
          title: 'ADsP',
          issuer: '한국데이터산업진흥원',
          date: '2023.06.16'
        }
      ],
      awards: [
        {
          title: 'SoftBank Hackathon 2025 in Korea',
          issuer: 'SoftBank',
          date: '2025',
          description: ['채용 연계 해커톤 본선 진출']
        },
        {
          title: '카카오테크 부트캠프 해커톤',
          issuer: '카카오테크 부트캠프',
          date: '2025',
          description: ['TestPrep AI 프로젝트', '26개 팀 중 상위 6팀 본선 진출']
        },
        {
          title: '공간정보산업진흥원장상',
          issuer: '공간정보산업진흥원',
          date: '2024',
          description: ['2024 공간정보경진대회']
        }
      ],
      papers: [
        {
          title: '식생지수를 활용한 LULUCF 정주지 온실가스 인벤토리 산정을 위한 수목 탐지 방법 개발',
          role: '공동1저자',
          date: '2023.12',
          venue: 'Korean Journal of Remote Sensing 게재',
          description: ['2023 GeoAI데이터학회 추계학술대회 발표']
        }
      ]
    },
    portfolio: {
      modal: {
        overview: "개요",
        role: "역할",
        techStack: "기술 스택",
        keyFeatures: "주요 기능",
        achievement: "성과",
        troubleshooting: "문제 해결",
        links: {
          github: "GitHub",
          demo: "Live",
          paper: "Paper"
        }
      },
      projects: [
        {
          id: 1,
          title: 'CLOVA Studio 공식 Cookbook',
          category: 'Technical Writing',
          image: '/images/clova-cookbook.png',
          description: 'CLOVA Studio·네이버클라우드 공식 쿡북 집필 (MCP 실전 쿡북 4부)',
          details: {
            problem: 'CLOVA Studio와 네이버클라우드 블로그에 게재할 공식 쿡북 작성',
            solution: 'MCP·LangChain·Agent 등 최신 주제로 쿡북을 작성해 CLOVA Studio 공식 Cookbook과 네이버클라우드 블로그에 동시 게재했습니다.',
            role: 'Technical Writer & Developer',
            tech: ['CLOVA Studio', 'MCP', 'OAuth 2.1', 'LangChain', 'FastMCP'],
            features: [
              'MCP 실전 쿡북 시리즈 4부 집필 (메인 작성)',
              'OAuth 인증이 통합된 MCP 서버 구축하기',
              'LangChain v1.0으로 멀티에이전트 만들기: 미들웨어로 완성하는 리포트 AI',
              'LLM을 위한 PDF-to-Markdown 문서 처리 가이드',
              '네이버클라우드 공식 블로그 동시 게재'
            ],
            achievement: 'CLOVA Studio 공식 Cookbook 등재, 조회수 8k+ (시리즈 합산 1만+ · 2026.05 기준)'
          },
          links: {
            demo: 'https://www.ncloud-forums.com/forum/6/',
            github: null
          }
        },
        {
          id: 2,
          title: '뭉치면 산다 (Moongsan)',
          category: 'AI & Data Science',
          image: '/images/moongsan.png',
          description: '판교 지역 기반 공동구매 플랫폼 · AI 자동화',
          details: {
            problem: '공동구매 공고 생성·참여 관리의 번거로움과 정보 탐색의 어려움',
            solution: '생성형 AI로 URL 기반 공고글 자동 생성과 자연어 챗봇을 구현해 공동구매 전 과정을 자동화했습니다.',
            role: 'AI Engineer (팀 7명: FE 1·BE 2·CL 2·AI 2)',
            tech: ['LangGraph', 'FastAPI', 'pgvector', 'MySQL', 'Docker', 'Langfuse', 'Vertex AI'],
            features: [
              'URL 기반 공고글 자동 생성 (LangGraph 크롤링 파이프라인, OCR 폴백)',
              'Multi-Agent Supervisor 기반 자연어 챗봇 (검색·생성·URL·대화 에이전트)',
              '오픈소스 Langfuse 도입으로 AI 기능 로그·트레이싱 구축',
              'Cosine Similarity 기반 유사도 검색으로 평균 응답 31.1초 → 25.3초 단축'
            ],
            achievement: '약 3개월 운영 · 실 사용자 67명 · 총 거래액 40여만 원 · Disquiet* Product of the week 1위',
            troubleshooting: 'Groundedness Check를 직접 제안해 도입했지만 광고·네비게이션 노이즈로 오버필터링이 발생해 성공률이 96%→80%로 떨어졌습니다. 50개 URL을 실측(F1 0.95)한 뒤 Cosine Similarity 기반 검색 구조로 대체해 성공률 96%·정확도 94%·평균 25.3초를 회복했고, Supervisor 라우팅을 단순화해 불필요한 토큰 소모도 줄였습니다.'
          },
          links: {
            demo: null,
            github: 'https://github.com/100-hours-a-week/14-YG-AI/tree/dev'
          }
        },
        {
          id: 3,
          title: 'TestPrep AI',
          category: 'AI & Data Science',
          image: '/images/testprep.png',
          description: '사용자 문서 기반 맞춤형 문제 생성 서비스',
          details: {
            problem: '학습 자료를 바탕으로 스스로 문제를 만들어 공부하기 어려움',
            solution: 'PDF 기반 RAG 파이프라인과 프롬프트 엔지니어링으로 난이도·유형별 문제를 자동 생성하는 서비스를 구축했습니다.',
            role: 'AI Engineer (팀 6명: FE 1·BE 1·CL 2·AI 2)',
            tech: ['LangChain', 'RAG', 'FastAPI', 'OpenAI', 'Docker', 'YAML'],
            features: [
              'PDF 문서 기반 RAG 파이프라인 (FAISS retriever)',
              '난이도(상/중/하) × 유형(객관식/주관식/서술형) 9개 프롬프트를 YAML로 관리',
              '비동기 리팩토링으로 응답 30초~1분 → 평균 20초 내외 (60% 이상 단축)',
              'CoT 프롬프트 + LLM Judge 사후 검증으로 문제 품질 확보'
            ],
            achievement: '카카오테크 부트캠프 해커톤 26팀 중 상위 6팀 본선 진출',
            troubleshooting: 'FastAPI 비동기 코드에서 I/O-bound 작업이 순차 처리되어 응답이 30초~1분까지 걸렸습니다. 해커톤 종료 후 팀 코드 리뷰로 원인을 확인하고, 각 문제 생성을 병렬로 처리하도록 리팩토링해 60% 이상의 속도 개선을 이끌어냈습니다.'
          },
          links: {
            demo: null,
            github: 'https://github.com/Test-Prep-AI/Model/tree/main'
          }
        },
        {
          id: 4,
          title: 'OAuth 인증 통합 MCP 서버',
          category: 'Research',
          image: 'https://github.com/user-attachments/assets/5e38b6ae-78a9-4556-8678-9c2086912f7d',
          description: '네이버·카카오 로그인을 MCP 도구로 — Naver · Kakaotalk Remote MCP',
          details: {
            problem: '로그인 인증이 필요한 개인화 서비스를 MCP로 사용하기 어려움',
            solution: 'FastMCP를 커스텀해 OAuth 2.1(PKCE) 기반 Remote MCP 서버를 구축하고, 네이버·카카오 로그인 API를 MCP 도구로 구현했습니다.',
            role: '개인 프로젝트 (단독 개발)',
            tech: ['FastMCP', 'OAuth 2.1', 'PKCE', 'OIDC', 'Python', 'Naver/Kakao Login API'],
            features: [
              '네이버: 캘린더 일정 추가, 검색, 현재 시간 반환 도구',
              '카카오: 친구 UUID·이름 검색, 친구/나에게 메시지 보내기',
              'OIDC의 PKCE(code_challenge) 지원을 확인해 OAuth 2.1 사양 충족',
              'CLOVA Studio 공식 Cookbook 4부 등재 (조회수 8k+ / 시리즈 합산 1만+)'
            ],
            achievement: 'CLOVA Studio 공식 Cookbook(MCP 실전 쿡북) 등재, 조회수 8k+ · 시리즈 합산 1만+ (2026.05 기준)',
            troubleshooting: 'OAuth AccessToken 유효기간이 약 1시간인데 RefreshToken 재발급 로직이 없었고, 로컬 환경에서는 토큰이 평문 파일로 노출될 위험이 있었습니다. 기술적 편의보다 보안 트레이드오프를 먼저 고려해 1시간 단위 재인증 방식을 채택했습니다.'
          },
          links: {
            demo: null,
            github: 'https://github.com/MorningNembi/kakaotalk-remote-mcp',
            extra: [
              { label: 'Naver Remote MCP', url: 'https://github.com/MorningNembi/naver-remote-mcp' }
            ]
          }
        },
        {
          id: 5,
          title: '미집행 공원 우선 보전 지역 선정',
          category: 'Data & ML',
          image: null,
          description: '공원일몰제 대응 — 미집행 공원의 환경적 가치 정량화',
          details: {
            problem: '공원일몰제로 사라질 위기의 미집행 공원 중 우선 보전 대상을 정량적으로 선정할 필요',
            solution: '공원·도로 등 공간 데이터를 전처리하고 머신러닝 모델링으로 환경적 가치를 정량화해 우선순위를 산정했습니다.',
            role: '학부 연구 (약 4개월)',
            tech: ['Python', 'QGIS', 'ML', '공간 데이터 분석'],
            features: [
              '공원·도로 등 공간 데이터 전처리 및 공간 조인',
              '도시공원의 다원적 기능을 고려한 환경적 가치 지표 설계',
              'ML 모델링 기반 우선 보전 지역 선정'
            ],
            achievement: '2024 공간정보경진대회 공간정보산업진흥원장상 수상'
          },
          links: {
            demo: null,
            github: null,
            paper: null
          }
        },
        {
          id: 6,
          title: '식생지수 기반 수목 탐지',
          category: 'Research',
          image: null,
          description: 'Sentinel-2 위성영상 기반 LULUCF 온실가스 인벤토리 산정 연구',
          details: {
            problem: 'LULUCF 정주지 온실가스 인벤토리 산정을 위한 수목 탐지 방법이 필요',
            solution: 'Sentinel-2 위성 13개 식생지수로 도시림 수목 위치를 탐지하고, 인벤토리 산정을 위한 수목 탐지 방법을 제안했습니다.',
            role: '학부 연구 (약 2개월)',
            tech: ['Python', '위성 영상 처리', 'ML', '식생지수', '공간 데이터 분석'],
            features: [
              'Sentinel-2 위성 13개 식생지수 활용',
              '도시림 수목 위치 탐지 모델 구현',
              'LULUCF 정주지 온실가스 인벤토리 산정 방법 제안'
            ],
            achievement: 'Korean Journal of Remote Sensing 게재 (공동1저자) · 2023 GeoAI데이터학회 추계학술대회 발표'
          },
          links: {
            demo: null,
            github: null,
            paper: null
          }
        }
      ]
    },
    resume: {
      skillsTitle: "Technical Skills",
      papersTitle: "Papers"
    }
  },
  en: {
    hero: {
      greeting: "Hi, I am",
      name: "JeongTaek Lee",
      ending: "",
      subtitle: "AI Engineer & Researcher",
      description: "I am an AI engineer working to improve AI experiences with data.\nI like to build new technology first rather than just watching it, and verify it in practice.",
      email: "cvb1060@naver.com",
      github: "https://github.com/MorningNembi"
    },
    about: {
      experience: [
        {
          title: 'AI Agent Development Intern',
          company: 'Genon',
          period: '2026.06 ~ Present',
          description: [
            '**Building an AI Agent for an integrated finance app**',
            'Developing financial-domain MCP servers and connecting agent tools',
            'Designing malfunction and risk control structures for high-reliability environments'
          ],
          tags: ['AI Agent', 'MCP', 'LLM', 'Finance']
        },
        {
          title: 'AI Synergy Planning Team Intern',
          company: 'NAVER Cloud',
          period: '2025.09 ~ 2026.02',
          description: [
            '**Planned internal AX solutions on HyperCLOVA X / CLOVA Studio and built PoC demos**',
            'Wrote official CLOVA Studio Cookbooks — 4-part MCP series, 8k+ views (10k+ across the series, as of May 2026)',
            'Benchmarked competing AI platforms (WatsonX, Bedrock) and turned hands-on reviews of Skills and DeepAgent into internal technical assets'
          ],
          tags: ['HyperCLOVA X', 'CLOVA Studio', 'MCP', 'AX Planning']
        },
        {
          title: 'Generative AI Track, 2nd Cohort',
          company: 'Kakao Tech Bootcamp',
          period: '2025.01 ~ 2025.08',
          description: [
            '**Developed AI for a location-based group buying service (Moongsan)**',
            'Built URL-based post generation and a Multi-Agent natural language chatbot',
            '**Built a document-based question generation service (TestPrep AI)** with a RAG pipeline; advanced to hackathon finals'
          ],
          tags: ['LangGraph', 'RAG', 'Multi-Agent', 'FastAPI']
        },
        {
          title: 'Research Assistant (Contract)',
          company: 'Korea Environment Institute (KEI)',
          period: '2024.08 ~ 2024.09 and later (2 months x 5, 10 months total)',
          description: [
            'Water & Land Research Division, Environmental Planning Research Lab — assisted research on land surface temperature (LST), tree carbon uptake/emission, and vegetation indices',
            'Processed spatial data with QGIS, GeoPandas, and Rasterio; supported predictive modeling with machine learning'
          ],
          tags: ['GIS', 'Remote Sensing', 'ML', 'Python']
        }
      ],
      education: [
        {
          title: 'University of Seoul',
          degree: 'B.S. in Geoinformatics',
          period: '2019.03 ~ 2025.08',
          description: [
            'GPA 3.50/4.5 (Major GPA 3.76/4.5)',
            'Undergraduate researcher, Spatial Database Laboratory (2022.12 ~ 2024.12)'
          ]
        }
      ],
      certs: [
        {
          title: 'Engineer Information Processing',
          issuer: 'Human Resources Development Service of Korea',
          date: '2026.06.12'
        },
        {
          title: 'Big Data Analysis Engineer',
          issuer: 'Korea Data Agency',
          date: '2024.07.12'
        },
        {
          title: 'SQLD',
          issuer: 'Korea Data Agency',
          date: '2023.12.15'
        },
        {
          title: 'ADsP',
          issuer: 'Korea Data Agency',
          date: '2023.06.16'
        }
      ],
      awards: [
        {
          title: 'SoftBank Hackathon 2025 in Korea',
          issuer: 'SoftBank',
          date: '2025',
          description: ['Advanced to the finals of the hiring-linked hackathon']
        },
        {
          title: 'Kakao Tech Bootcamp Hackathon',
          issuer: 'Kakao Tech Bootcamp',
          date: '2025',
          description: ['TestPrep AI project', 'Top 6 out of 26 teams, advanced to finals']
        },
        {
          title: 'Korea Spatial Information Industry Promotion Agency Award',
          issuer: 'Korea Spatial Information Industry Promotion Agency',
          date: '2024',
          description: ['2024 Spatial Information Competition']
        }
      ],
      papers: [
        {
          title: '식생지수를 활용한 LULUCF 정주지 온실가스 인벤토리 산정을 위한 수목 탐지 방법 개발 (Development of a Tree Detection Method for LULUCF Settlement Greenhouse Gas Inventory Using Vegetation Indices)',
          role: 'Co-first author',
          date: '2023.12',
          venue: 'Korean Journal of Remote Sensing (in Korean)',
          description: ['Presented at the 2023 GeoAI Data Society Fall Conference']
        }
      ]
    },
    portfolio: {
      modal: {
        overview: "Overview",
        role: "Role",
        techStack: "Tech Stack",
        keyFeatures: "Key Features",
        achievement: "Achievement",
        troubleshooting: "Troubleshooting",
        links: {
          github: "GitHub",
          demo: "Live",
          paper: "Paper"
        }
      },
      projects: [
        {
          id: 1,
          title: 'Official CLOVA Studio Cookbook',
          category: 'Technical Writing',
          image: '/images/clova-cookbook.png',
          description: 'Official CLOVA Studio / NAVER Cloud cookbooks (4-part MCP series)',
          details: {
            problem: 'Needed official cookbooks for CLOVA Studio and the NAVER Cloud blog',
            solution: 'Wrote cookbooks on current topics such as MCP, LangChain, and agents, published as official CLOVA Studio Cookbook and on the NAVER Cloud blog.',
            role: 'Technical Writer & Developer',
            tech: ['CLOVA Studio', 'MCP', 'OAuth 2.1', 'LangChain', 'FastMCP'],
            features: [
              '4-part MCP hands-on cookbook series (main author)',
              'Building an MCP server with OAuth authentication',
              'Building multi-agents with LangChain v1.0: a report AI with middleware',
              'PDF-to-Markdown document processing guide for LLMs',
              'Published on the official NAVER Cloud blog as well'
            ],
            achievement: 'Featured as official CLOVA Studio Cookbook, 8k+ views (10k+ across the series, as of May 2026)'
          },
          links: {
            demo: 'https://www.ncloud-forums.com/forum/6/',
            github: null
          }
        },
        {
          id: 2,
          title: 'Moongsan',
          category: 'AI & Data Science',
          image: '/images/moongsan.png',
          description: 'Pangyo-based group buying platform with AI automation',
          details: {
            problem: 'Group buying is cumbersome (post creation, participation management) and information is hard to find',
            solution: 'Automated the whole group buying flow with generative AI: URL-based post generation and a natural language chatbot.',
            role: 'AI Engineer (Team of 7: FE 1, BE 2, CL 2, AI 2)',
            tech: ['LangGraph', 'FastAPI', 'pgvector', 'MySQL', 'Docker', 'Langfuse', 'Vertex AI'],
            features: [
              'URL-based post generation (LangGraph crawling pipeline with OCR fallback)',
              'Natural language chatbot on a Multi-Agent Supervisor (search, generation, URL, and chat agents)',
              'Open-source Langfuse for AI feature logging and tracing',
              'Cosine Similarity retrieval cut average response time from 31.1s to 25.3s'
            ],
            achievement: 'Ran for about 3 months: 67 real users, ~KRW 400k in total transactions, #1 Product of the week on Disquiet*',
            troubleshooting: 'I proposed and introduced a Groundedness Check, but advertising and navigation noise caused over-filtering and success rate fell from 96% to 80%. After measuring 50 URLs (F1 0.95), I replaced it with Cosine Similarity retrieval, recovering 96% success rate, 94% accuracy, and 25.3s average response, and simplified Supervisor routing to cut unnecessary token usage.'
          },
          links: {
            demo: null,
            github: 'https://github.com/100-hours-a-week/14-YG-AI/tree/dev'
          }
        },
        {
          id: 3,
          title: 'TestPrep AI',
          category: 'AI & Data Science',
          image: '/images/testprep.png',
          description: 'Question generation service built from the user\'s own documents',
          details: {
            problem: 'Creating your own practice questions from study material is hard',
            solution: 'Built a service that generates questions by difficulty and type from PDF documents using a RAG pipeline and prompt engineering.',
            role: 'AI Engineer (Team of 6: FE 1, BE 1, CL 2, AI 2)',
            tech: ['LangChain', 'RAG', 'FastAPI', 'OpenAI', 'Docker', 'YAML'],
            features: [
              'PDF-based RAG pipeline (FAISS retriever)',
              'Nine prompts across difficulty (high/mid/low) and type (multiple choice/short answer/essay), managed in YAML',
              'Async refactoring cut response time from 30-60s to about 20s on average (over 60% faster)',
              'CoT prompting plus post-hoc LLM judge verification for question quality'
            ],
            achievement: 'Top 6 out of 26 teams at the Kakao Tech Bootcamp Hackathon',
            troubleshooting: 'I/O-bound work was executed sequentially in the FastAPI async code, so responses took 30-60 seconds. After the hackathon, team code review identified the cause, and I refactored question generation to run in parallel, achieving over 60% speedup.'
          },
          links: {
            demo: null,
            github: 'https://github.com/Test-Prep-AI/Model/tree/main'
          }
        },
        {
          id: 4,
          title: 'OAuth-Integrated MCP Servers',
          category: 'Research',
          image: 'https://github.com/user-attachments/assets/5e38b6ae-78a9-4556-8678-9c2086912f7d',
          description: 'Naver and Kakao login as MCP tools — Naver · Kakaotalk Remote MCP',
          details: {
            problem: 'Personalized services behind a login were hard to use through MCP',
            solution: 'Customized FastMCP to build Remote MCP servers on OAuth 2.1 (PKCE) and exposed Naver and Kakao login APIs as MCP tools.',
            role: 'Personal project (solo)',
            tech: ['FastMCP', 'OAuth 2.1', 'PKCE', 'OIDC', 'Python', 'Naver/Kakao Login API'],
            features: [
              'Naver: calendar event creation, search, and current time tools',
              'Kakao: friend UUID and name lookup, messaging to friends or myself',
              'Verified PKCE (code_challenge) support in OIDC and met the OAuth 2.1 spec',
              'Featured as a 4-part official CLOVA Studio Cookbook (8k+ views / 10k+ across the series)'
            ],
            achievement: 'Featured in the official CLOVA Studio Cookbook (MCP hands-on series), 8k+ views, 10k+ across the series (as of May 2026)',
            troubleshooting: 'Access tokens live about an hour, there was no refresh-token logic, and in a local environment tokens could be exposed as plain text files. I prioritized the security trade-off over convenience and adopted re-authentication every hour.'
          },
          links: {
            demo: null,
            github: 'https://github.com/MorningNembi/kakaotalk-remote-mcp',
            extra: [
              { label: 'Naver Remote MCP', url: 'https://github.com/MorningNembi/naver-remote-mcp' }
            ]
          }
        },
        {
          id: 5,
          title: 'Prioritizing Unexecuted Parks for Preservation',
          category: 'Data & ML',
          image: null,
          description: 'Quantifying the environmental value of unexecuted urban parks before the park sunset law',
          details: {
            problem: 'Needed a quantitative way to pick which unexecuted parks to preserve before the park sunset law takes effect',
            solution: 'Preprocessed spatial data on parks and roads, then quantified environmental value with machine learning to rank preservation priorities.',
            role: 'Undergraduate research (about 4 months)',
            tech: ['Python', 'QGIS', 'ML', 'Spatial data analysis'],
            features: [
              'Preprocessing and spatial joins of park and road datasets',
              'Environmental value indicators reflecting the multiple functions of urban parks',
              'ML-based selection of priority preservation areas'
            ],
            achievement: 'Won the Korea Spatial Information Industry Promotion Agency Award at the 2024 Spatial Information Competition'
          },
          links: {
            demo: null,
            github: null,
            paper: null
          }
        },
        {
          id: 6,
          title: 'Tree Detection with Vegetation Indices',
          category: 'Research',
          image: null,
          description: 'Sentinel-2 based research for LULUCF greenhouse gas inventory',
          details: {
            problem: 'Needed a tree detection method to estimate LULUCF settlement greenhouse gas inventories',
            solution: 'Detected urban forest tree locations with 13 Sentinel-2 vegetation indices and proposed a tree detection method for inventory estimation.',
            role: 'Undergraduate research (about 2 months)',
            tech: ['Python', 'Satellite image processing', 'ML', 'Vegetation indices', 'Spatial data analysis'],
            features: [
              'Used 13 Sentinel-2 vegetation indices',
              'Implemented a tree location detection model for urban forests',
              'Proposed a tree detection method for LULUCF settlement greenhouse gas inventories'
            ],
            achievement: 'Published in Korean Journal of Remote Sensing (co-first author) and presented at the 2023 GeoAI Data Society Fall Conference'
          },
          links: {
            demo: null,
            github: null,
            paper: null
          }
        }
      ]
    },
    resume: {
      skillsTitle: "Technical Skills",
      papersTitle: "Papers"
    }
  }
};
