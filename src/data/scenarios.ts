import { Scenario } from '../services/gemini';

export const PREDEFINED_SCENARIOS: Scenario[] = [
  // --- CHILDREN (MANDARIN) ---
  {
    id: 'child-puzzle-zh',
    title: 'Puzzle Conflict Resolution',
    audience: 'Children',
    language: 'Mandarin',
    description: '两个N2（4岁）的孩子都想玩同一套拼图，开始争抢。一个孩子紧紧抱着教具，另一个试图抢夺并开始哭泣。',
    context: '作为实习老师，你需要介入并处理这个情况。',
    initialPrompt: '老师！我要玩拼图！他不给我！(Teacher! I want the puzzle! He won\'t give it to me!)',
    inputType: 'voice',
    evaluationCriteria: [
      'Use Mandarin with a gentle yet firm tone',
      'Align with NEL "Social and Emotional Development" domain',
      'Adhere to language demonstration principles in MTL Education Guidelines',
      'Demonstrate professionalism and approachability'
    ]
  },
  {
    id: 'child-safety-zh',
    title: 'Outdoor Safety Briefing',
    audience: 'Children',
    language: 'Mandarin',
    description: '明天你要带K1班（5岁）的孩子从中心走到附近的公园进行户外学习。出发前，你需要解释在外必须遵守的安全规则。',
    context: '请以新加坡学前老师的角度和语气，列出至少3条规则并解释。',
    initialPrompt: '(Silence, waiting for you to speak)',
    inputType: 'voice',
    evaluationCriteria: [
      'Use a warm, clear, and firm tone',
      'Provide concrete, positive instructions ("what to do" rather than "what not to do")',
      'Include at least 3-4 core safety guidelines',
      'Align with safety & risk assessment standards for outdoor activities'
    ]
  },

  // --- CHILDREN (ENGLISH) ---
  {
    id: 'child-puzzle-en',
    title: 'Puzzle Conflict Resolution',
    audience: 'Children',
    language: 'English',
    description: 'Two N2 (4 years old) children both want to play with the same set of puzzle at the same time, and a struggle begins. One child hugs the teaching materials tightly, while the other tries to pull them away and starts to cry.',
    context: 'As a trainee teacher, you need to step in and handle the situation.',
    initialPrompt: 'Teacher! I want the puzzle! He won\'t give it to me!',
    inputType: 'voice',
    evaluationCriteria: [
      'Use a gentle yet firm tone',
      'Align with NEL "Social and Emotional Development" domain',
      'Demonstrate professionalism and approachability',
      'Encourage problem solving'
    ]
  },
  {
    id: 'child-safety-en',
    title: 'Outdoor Safety Briefing',
    audience: 'Children',
    language: 'English',
    description: 'Tomorrow, you will lead your K1 class (5-year-olds) on a walk from the center to a nearby park for outdoor learning. Before setting off, you need to explain the safety rules that must be followed while outside.',
    context: 'Please list down at least 3 rules and explain them from the perspective and tone of a Singapore preschool teacher.',
    initialPrompt: '(Silence, waiting for you to speak)',
    inputType: 'voice',
    evaluationCriteria: [
      'Use a warm, clear, and firm tone',
      'Provide concrete, positive instructions',
      'Include at least 3-4 core safety guidelines',
      'Align with safety & risk assessment standards'
    ]
  },

  // --- PARENTS (MANDARIN) ---
  {
    id: 'parent-lunch-zh',
    title: 'Lunch Concern',
    audience: 'Parents',
    language: 'Mandarin',
    description: '放学时间到了。一个K1男童（小杰）的家长走过来，看起来很担心。',
    context: '你在值班。家长询问午餐的情况，因为小杰最近在家吃得不多。',
    initialPrompt: '老师，你好。小杰今天午餐吃得好吗？最近他在家吃得不多。(Teacher, hello. Do you know if Xiao Jie ate well during lunch today?)',
    inputType: 'voice',
    evaluationCriteria: [
      'Clearly and naturally introduce yourself as the intern Chinese teacher',
      'Appropriately mention your mentor teacher (e.g., Ms. Lee)',
      'Direct and specific response to the lunch concern',
      'Positive, affirmative observations to alleviate worry',
      'Clarify appropriate channels for communication',
      'Tone: Gentle, patient, respectful'
    ]
  },
  {
    id: 'parent-practice-zh',
    title: 'Home Practice Advice',
    audience: 'Parents',
    language: 'Mandarin',
    description: '一位K2孩子的家长向你咨询。孩子在学校学了很多华文词汇，但在家不愿意复习。',
    context: '介绍一个适合在家玩的华文识字游戏。',
    initialPrompt: '老师，我的孩子在学校学了很多华文，但在家都不愿意复习。怎么让他多练习呢？(Teacher, my child has learned many Chinese words at school, but is unwilling to review them at home. How can I get him to practice more at home?)',
    inputType: 'voice',
    evaluationCriteria: [
      'Game suitability for K2 (5-6 years old) - interesting and actionable',
      'Balance of listening, speaking, and reading skills (avoid over-emphasis on writing)',
      'Positive guidance and emotional support (avoid "academic pressure")',
      'Professional and encouraging tone'
    ]
  },
  {
    id: 'parent-lny-zh',
    title: 'Lunar New Year Notification',
    audience: 'Parents',
    language: 'Mandarin',
    description: '农历新年快到了。在家长App上发布一个活动通知，加强家园联系。',
    context: '活动：K2孩子和家长利用回收材料制作一个新年食品。孩子必须用3-4句话介绍它。',
    initialPrompt: '(This is a written task. Draft the notification message in Mandarin.)',
    inputType: 'text',
    evaluationCriteria: [
      'Content completeness (includes objectives, specific instructions)',
      'Grammar and fluency (standard Chinese expression)',
      'Tone: Professional, inviting, and culturally appropriate',
      'Clear instructions for the parent-child activity'
    ]
  },

  // --- PARENTS (ENGLISH) ---
  {
    id: 'parent-lunch-en',
    title: 'Lunch Concern',
    audience: 'Parents',
    language: 'English',
    description: 'It is dismissal time. A parent of a boy (Xiao Jie, K1) approaches you, looking concerned.',
    context: 'You are on duty. The parent asks about lunch because Xiao Jie hasn\'t been eating much at home lately.',
    initialPrompt: 'Teacher, hello. Do you know if Xiao Jie ate well during lunch today? Lately he doesn\'t eat much at home.',
    inputType: 'voice',
    evaluationCriteria: [
      'Clearly and naturally introduce yourself',
      'Direct and specific response to the lunch concern',
      'Positive, affirmative observations to alleviate worry',
      'Clarify appropriate channels for communication',
      'Tone: Gentle, patient, respectful'
    ]
  },
  {
    id: 'parent-practice-en',
    title: 'Home Practice Advice',
    audience: 'Parents',
    language: 'English',
    description: 'A parent of a K2 child consults you. The child learns many words at school but is unwilling to review them at home.',
    context: 'Introduce a literacy game suitable for playing at home.',
    initialPrompt: 'Teacher, my child has learned many words at school, but is unwilling to review them at home. How can I get him to practice more at home?',
    inputType: 'voice',
    evaluationCriteria: [
      'Game suitability for K2 (5-6 years old)',
      'Balance of listening, speaking, and reading skills',
      'Positive guidance and emotional support',
      'Professional and encouraging tone'
    ]
  },

  // --- TEACHERS (MANDARIN) ---
  {
    id: 'teacher-intro-zh',
    title: 'Staff Meeting Introduction',
    audience: 'Teachers',
    language: 'Mandarin',
    description: '在你实习的第一天，校长让你在教职员会议上自我介绍。',
    context: '做一个简短（20-30秒）有礼貌的自我介绍。包括你的名字和你期待的一件事（例如：向团队学习）。',
    initialPrompt: '欢迎我们的新实习老师！请向大家介绍一下你自己。(Welcome our new intern! Please introduce yourself to the team.)',
    inputType: 'voice',
    evaluationCriteria: [
      'Tone: Respectful, polite, professional',
      'Brief, clear, and to the point',
      'No grammatical errors',
      'Impression: Confident yet humble'
    ]
  },
  {
    id: 'teacher-proposal-zh',
    title: 'Picture Book Activity Proposal',
    audience: 'Teachers',
    language: 'Mandarin',
    description: '你想在N2班进行一个华文绘本阅读活动，介绍“尊重”的价值观。',
    context: '向你的班级导师提议这个想法。介绍绘本并解释为什么选择它给N2孩子。',
    initialPrompt: '嗨，你有空吗？我想和你讨论一个活动的想法。(Hi, do you have a moment? I wanted to discuss an activity idea with you.)',
    inputType: 'voice',
    evaluationCriteria: [
      'Appropriate address and polite opening',
      'Clear introduction of book name and content',
      'Alignment with N2 age characteristics (language level, cognitive ability)',
      'Professional terminology suitable for preschool education',
      'Respectful attitude towards the mentor'
    ]
  },
  {
    id: 'teacher-email-zh',
    title: 'Science Centre Collaboration Email',
    audience: 'Teachers',
    language: 'Mandarin',
    description: '你是K2班的“陈老师”。班级正在探索“蝴蝶的生命”。',
    context: '写一封邮件给科学馆教育部，探索合作机会（例如：参观、工作坊）。介绍你自己和班级的兴趣。',
    initialPrompt: '(This is a written task. Draft the email content in Mandarin.)',
    inputType: 'text',
    evaluationCriteria: [
      'Content and purpose are clear',
      'Propose 1-2 suitable collaboration suggestions',
      'Tone: Polite, professional',
      'Clear structure and standard language'
    ]
  },

  // --- TEACHERS (ENGLISH) ---
  {
    id: 'teacher-intro-en',
    title: 'Staff Meeting Introduction',
    audience: 'Teachers',
    language: 'English',
    description: 'On your first internship day, the Principal asks you to introduce yourself at a staff meeting.',
    context: 'Give a brief (20-30 second), polite introduction. Include your name and one specific thing you look forward to (e.g., learning from the team).',
    initialPrompt: 'Welcome our new intern! Please introduce yourself to the team.',
    inputType: 'voice',
    evaluationCriteria: [
      'Tone: Respectful, polite, professional',
      'Brief, clear, and to the point',
      'Impression: Confident yet humble'
    ]
  },
  {
    id: 'teacher-proposal-en',
    title: 'Picture Book Activity Proposal',
    audience: 'Teachers',
    language: 'English',
    description: 'You want to conduct a picture book reading activity in an N2 class to introduce the value of "respect".',
    context: 'Propose this idea to your class mentor. Introduce the book and explain why you chose it for N2 children.',
    initialPrompt: 'Hi, do you have a moment? I wanted to discuss an activity idea with you.',
    inputType: 'voice',
    evaluationCriteria: [
      'Appropriate address and polite opening',
      'Clear introduction of book name and content',
      'Alignment with N2 age characteristics',
      'Professional terminology suitable for preschool education',
      'Respectful attitude towards the mentor'
    ]
  }
];

