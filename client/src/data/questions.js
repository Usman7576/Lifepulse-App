export const questions = [
  // SOCIAL
  { id: 's1', category: 'Social', text: 'How many meaningful conversations do you have per week?', type: 'slider', min: 0, max: 30, step: 1, unit: 'conversations' },
  { id: 's2', category: 'Social', text: 'Rate your social comfort in large groups.', type: 'emoji-scale', options: ['😰', '😟', '😐', '🙂', '🤩'], labels: ['Very Uncomfortable', 'Uncomfortable', 'Neutral', 'Comfortable', 'Excited'] },
  { id: 's3', category: 'Social', text: 'Do you prefer group activities or solo activities?', type: 'mcq', options: ['Always Group', 'Mostly Group', 'Balanced', 'Mostly Solo', 'Always Solo'] },
  { id: 's4', category: 'Social', text: 'Select your preferred online presence boundary (Work vs Personal).', type: 'range', min: 0, max: 100, labels: ['Completely Separate', 'Fully Mixed'] },
  { id: 's5', category: 'Social', text: 'Which environment fosters the most trust for you?', type: 'image-choice', options: [
      { label: 'Work/Office', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=400&q=80' },
      { label: 'Local Community', img: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=400&q=80' },
      { label: 'Family Gatherings', img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=400&q=80' },
      { label: 'Online Forums', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 's6', category: 'Social', text: 'How often do you volunteer in your community per year?', type: 'slider', min: 0, max: 50, step: 1, unit: 'times' },
  { id: 's7', category: 'Social', text: 'How resilient are you to peer pressure?', type: 'emoji-scale', options: ['🍃', '🌿', '🌳', '🧱', '💎'], labels: ['Easily swayed', 'Often swayed', 'Balanced', 'Resistant', 'Unyielding'] },
  { id: 's8', category: 'Social', text: 'Rate your comfort taking leadership roles in a social setting.', type: 'slider', min: 1, max: 10, step: 1, unit: '/10' },
  { id: 's9', category: 'Social', text: 'How deeply do you feel connected to your closest friends?', type: 'mcq', options: ['Very Superficial', 'Somewhat Superficial', 'Neutral', 'Deeply Connected', 'Inseparable'] },
  { id: 's10', category: 'Social', text: 'What is your comfortable duration for socializing before needing a break?', type: 'range', min: 1, max: 24, labels: ['1 Hour', '24 Hours'] },

  // EDUCATIONAL
  { id: 'e1', category: 'Educational', text: 'How many hours do you spend studying/learning per day?', type: 'slider', min: 0, max: 16, step: 0.5, unit: 'hours' },
  { id: 'e2', category: 'Educational', text: 'Which learning style suits you best?', type: 'image-choice', options: [
      { label: 'Visual', img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80' },
      { label: 'Auditory', img: 'https://images.unsplash.com/photo-1516280440502-620448106297?auto=format&fit=crop&w=400&q=80' },
      { label: 'Hands-on', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80' },
      { label: 'Reading/Writing', img: 'https://images.unsplash.com/photo-1455390582262-044cdead2708?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 'e3', category: 'Educational', text: 'Do you prefer self-study or classroom environments?', type: 'mcq', options: ['100% Self-study', 'Mostly Self-study', 'Hybrid', 'Mostly Classroom', '100% Classroom'] },
  { id: 'e4', category: 'Educational', text: 'How many books do you read per year?', type: 'slider', min: 0, max: 100, step: 1, unit: 'books' },
  { id: 'e5', category: 'Educational', text: 'What is your comfortable academic stress level before it becomes counter-productive?', type: 'range', min: 0, max: 10, labels: ['No Stress', 'Extremely High Stress'] },
  { id: 'e6', category: 'Educational', text: 'How curious are you to explore entirely new subjects outside your discipline?', type: 'emoji-scale', options: ['🥱', '😐', '🤔', '🧐', '🤯'], labels: ['Not at all', 'Slightly', 'Neutral', 'Very Curious', 'Obsessed'] },
  { id: 'e7', category: 'Educational', text: 'How frequently do you engage in long-form reading (articles/papers) per week?', type: 'slider', min: 0, max: 40, step: 1, unit: 'times' },
  { id: 'e8', category: 'Educational', text: 'How clear is your career path or educational journey right now?', type: 'mcq', options: ['Completely Lost', 'Somewhat Unsure', 'Exploring Options', 'Mostly Clear', 'Crystal Clear'] },
  { id: 'e9', category: 'Educational', text: 'How many online courses do you try to complete per year?', type: 'slider', min: 0, max: 20, step: 1, unit: 'courses' },
  { id: 'e10', category: 'Educational', text: 'How accessible are mentors to you currently?', type: 'range', min: 0, max: 5, labels: ['None Available', 'Highly Accessible'] },

  // EMOTIONAL
  { id: 'em1', category: 'Emotional', text: 'Rate your overall emotional well-being this month.', type: 'emoji-scale', options: ['😭', '😔', '😐', '😊', '🥰'], labels: ['Very Low', 'Low', 'Neutral', 'Good', 'Excellent'] },
  { id: 'em2', category: 'Emotional', text: 'How many times do you experience severe stress triggers per week?', type: 'slider', min: 0, max: 50, step: 1, unit: 'triggers' },
  { id: 'em3', category: 'Emotional', text: 'On a scale, how well can you regulate your emotions when triggered?', type: 'range', min: 1, max: 10, labels: ['Lose Control', 'Total Mastery'] },
  { id: 'em4', category: 'Emotional', text: 'How do you feel about seeking therapy or mental health support?', type: 'emoji-scale', options: ['🙅', '😬', '🤔', '👍', '🙌'], labels: ['Never', 'Hesitant', 'Open to it', 'Supportive', 'Advocate'] },
  { id: 'em5', category: 'Emotional', text: 'Rate the quality of your sleep on average.', type: 'slider', min: 1, max: 10, step: 1, unit: '/10 Quality' },
  { id: 'em6', category: 'Emotional', text: 'Do you keep a journal or diary for emotional expression?', type: 'mcq', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Every day'] },
  { id: 'em7', category: 'Emotional', text: 'How often do you feel overwhelmed by your emotions?', type: 'emoji-scale', options: ['🌊', '🌧️', '⛅', '☀️', '🌈'], labels: ['Constantly', 'Frequently', 'Sometimes', 'Rarely', 'Almost Never'] },
  { id: 'em8', category: 'Emotional', text: 'How frequently do you feel lonely in a typical month?', type: 'range', min: 0, max: 30, labels: ['Never', 'Every Day'] },
  { id: 'em9', category: 'Emotional', text: 'What is your baseline level of optimism for the future?', type: 'slider', min: 0, max: 100, step: 1, unit: '%' },
  { id: 'em10', category: 'Emotional', text: 'Which environment helps you emotionally reset best?', type: 'image-choice', options: [
      { label: 'Bedroom/Home', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80' },
      { label: 'Nature Walk', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80' },
      { label: 'Gym/Exercise', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80' },
      { label: 'Art/Music Room', img: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=400&q=80' }
  ]},

  // CULTURAL
  { id: 'c1', category: 'Cultural', text: 'Which architectural/cultural environment makes you feel most at peace?', type: 'image-choice', options: [
      { label: 'Modern City', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=400&q=80' },
      { label: 'Historic Village', img: 'https://images.unsplash.com/photo-1520637102912-2df6bb2aec6d?auto=format&fit=crop&w=400&q=80' },
      { label: 'Coastal Town', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' },
      { label: 'Mountain Retreat', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 'c2', category: 'Cultural', text: 'How important is preserving your native cultural traditions to you?', type: 'mcq', options: ['Not Important', 'Slightly Important', 'Neutral', 'Very Important', 'Crucial'] },
  { id: 'c3', category: 'Cultural', text: 'How often do you participate in cultural or religious festivals per year?', type: 'slider', min: 0, max: 20, step: 1, unit: 'events' },
  { id: 'c4', category: 'Cultural', text: 'Which type of art resonates with your cultural identity?', type: 'image-choice', options: [
      { label: 'Classical/Traditional', img: 'https://images.unsplash.com/photo-1563823293817-7e61ab93665a?auto=format&fit=crop&w=400&q=80' },
      { label: 'Contemporary/Abstract', img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=400&q=80' },
      { label: 'Street Art', img: 'https://images.unsplash.com/photo-1499803270242-467f73115822?auto=format&fit=crop&w=400&q=80' },
      { label: 'Folk/Indigenous', img: 'https://images.unsplash.com/photo-1582200236081-3091016d9cd5?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 'c5', category: 'Cultural', text: 'Where do you stand on the balance between Traditional vs Modern values?', type: 'range', min: 0, max: 100, labels: ['100% Traditional', '100% Modern'] },
  { id: 'c6', category: 'Cultural', text: 'How comfortable are you in a highly diverse, multi-lingual environment?', type: 'emoji-scale', options: ['😖', '😕', '😐', '🙂', '🥰'], labels: ['Very Uncomfortable', 'Somewhat', 'Neutral', 'Comfortable', 'Love It'] },
  { id: 'c7', category: 'Cultural', text: 'Which global cuisine do you consume most often outside your native food?', type: 'image-choice', options: [
      { label: 'Asian', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80' },
      { label: 'Mediterranean', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80' },
      { label: 'Latin American', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80' },
      { label: 'Western/Fast Food', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 'c8', category: 'Cultural', text: 'How diverse is your current media consumption (movies, music from other countries)?', type: 'slider', min: 1, max: 10, step: 1, unit: '/10' },
  { id: 'c9', category: 'Cultural', text: 'Do you believe global travel is essential for personal growth?', type: 'mcq', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
  { id: 'c10', category: 'Cultural', text: 'How much do spiritual or religious beliefs influence your daily decisions?', type: 'range', min: 0, max: 10, labels: ['Not at all', 'Completely'] },

  // DIGITAL / TECH
  { id: 'd1', category: 'Digital/Tech', text: 'How many hours of non-work screen time do you average daily?', type: 'slider', min: 0, max: 16, step: 0.5, unit: 'hours' },
  { id: 'd2', category: 'Digital/Tech', text: 'What is your ideal work environment?', type: 'range', min: 0, max: 100, labels: ['100% In-Person', '100% Remote'] },
  { id: 'd3', category: 'Digital/Tech', text: 'How does social media generally make you feel?', type: 'emoji-scale', options: ['😫', '😔', '😐', '😊', '🤩'], labels: ['Drained', 'Inadequate', 'Indifferent', 'Connected', 'Inspired'] },
  { id: 'd4', category: 'Digital/Tech', text: 'How many times do you check your phone within an hour?', type: 'slider', min: 0, max: 60, step: 1, unit: 'times' },
  { id: 'd5', category: 'Digital/Tech', text: 'How frequently do you attempt a "digital detox"?', type: 'mcq', options: ['Never', 'Rarely', 'A few times a year', 'Monthly', 'Weekly'] },
  { id: 'd6', category: 'Digital/Tech', text: 'How aware and concerned are you about your online privacy?', type: 'slider', min: 1, max: 10, step: 1, unit: '/10' },
  { id: 'd7', category: 'Digital/Tech', text: 'Which piece of technology feels most indispensable to your lifestyle?', type: 'image-choice', options: [
      { label: 'Smartphone', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80' },
      { label: 'Laptop/PC', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400&q=80' },
      { label: 'Smartwatch', img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=400&q=80' },
      { label: 'Gaming Console', img: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 'd8', category: 'Digital/Tech', text: 'How comfortable are you with AI integrations in daily life?', type: 'range', min: 0, max: 10, labels: ['Terrified', 'Embracing Fully'] },
  { id: 'd9', category: 'Digital/Tech', text: 'Are you interested in content creation or just consumption?', type: 'mcq', options: ['100% Consumption', 'Mostly Consumption', 'Equal mix', 'Mostly Creation', '100% Creation'] },
  { id: 'd10', category: 'Digital/Tech', text: 'How do you react to sudden internet outages?', type: 'emoji-scale', options: ['😡', '😰', '🙄', '😐', '😌'], labels: ['Furious', 'Anxious', 'Annoyed', 'Indifferent', 'Relieved'] },

  // ENVIRONMENTAL
  { id: 'ev1', category: 'Environmental', text: 'How many days a week do you consciously try to minimize your eco-footprint?', type: 'slider', min: 0, max: 7, step: 1, unit: 'days' },
  { id: 'ev2', category: 'Environmental', text: 'How concerned are you about global climate change?', type: 'range', min: 0, max: 10, labels: ['Not Concerned', 'Extremely Concerned'] },
  { id: 'ev3', category: 'Environmental', text: 'How frequently do you recycle or compost?', type: 'mcq', options: ['Never', 'Rarely', 'Sometimes', 'Most of the time', 'Always religiously'] },
  { id: 'ev4', category: 'Environmental', text: 'How much does spending time in nature improve your mood?', type: 'emoji-scale', options: ['😐', '🙂', '😊', '😌', '🌿'], labels: ['No Effect', 'Slightly', 'Noticeable', 'Significantly', 'Complete Reset'] },
  { id: 'ev5', category: 'Environmental', text: 'Which sustainable transportation method are you most open to adopting?', type: 'image-choice', options: [
      { label: 'Bicycle', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&q=80' },
      { label: 'Electric Car', img: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=400&q=80' },
      { label: 'Public Train/Bus', img: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=400&q=80' },
      { label: 'Walking', img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=400&q=80' }
  ]},
  { id: 'ev6', category: 'Environmental', text: 'How many hours do you spend outdoors in green spaces per week?', type: 'slider', min: 0, max: 20, step: 1, unit: 'hours' },
  { id: 'ev7', category: 'Environmental', text: 'How do you feel about shifting to a plant-based diet?', type: 'emoji-scale', options: ['🤢', '😬', '🤔', '😋', '🥗'], labels: ['Never', 'Reluctant', 'Maybe gradually', 'Mostly doing it', 'Already vegan'] },
  { id: 'ev8', category: 'Environmental', text: 'How frequently do you buy second-hand or thrifted items?', type: 'range', min: 0, max: 100, labels: ['0% of purchases', '100% of purchases'] },
  { id: 'ev9', category: 'Environmental', text: 'How often do you check the sustainability practices of brands you buy from?', type: 'mcq', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
  { id: 'ev10', category: 'Environmental', text: 'What is your overall lifestyle environmental footprint right now?', type: 'slider', min: 1, max: 10, step: 1, unit: '/10 (1=High Impact, 10=Zero Impact)' },
];
