/* The app's screens and rules, carried over from the Claude design. live.js adds accounts, saving and sync. */
class SharedGoals extends Live {
  constructor() {
    super();
    const E = (n) => this.monthEnd(n), IN = (n) => this.plusDays(n);
    this.WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    this.MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    this.ICONS = {
      peach: 'M12 8.5C9.5 6 4 7 4 12.5 4 17 8 20.5 12 21c4-.5 8-4 8-8.5 0-5.5-5.5-6.5-8-4zM12 8.5c2 2.5 2.3 5.5.5 8.5M12 8.5c0-3 2-5.5 6-5.5 0 3-2 5.5-6 5.5zM12 8.5C11.8 6.5 11 5 9.5 4',
      run: 'M13.5 5.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M9 20l2.5-5 3 2.5V21M11.5 15l1.5-6-3.5 1.5-2 3M13 9l2.5 3H19',
      walk: 'M12 4.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M10 21l2-6 2.5 2v4M12 15l1-6-3 1.5-1.5 3.5M13 9l2 3 3 1',
      swim: 'M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M7 13l4-4 3.5 3M15 6.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
      bike: 'M3 16.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M14 16.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M6.5 16.5L9.5 9h5l3 7.5M9.5 9l3 7.5M8 6h3',
      lift: 'M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11',
      leaf: 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l6-6',
      mountain: 'M3 20l6.5-12 4 7 2.5-4 5 9zM8 11l1.5 2',
      heart: 'M12 20s-7-4.3-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5C19 15.7 12 20 12 20z',
      drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
      moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
      apple: 'M12 7.5c-2-2-7-1.5-7 4 0 4.5 3 8.5 5 8.5 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8.5 0-5.5-5-6-7-4zM12 7.5c0-2 1-3.5 3-4.5',
      book: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7h6',
      pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
      music: 'M9 17V5l10-2v12M4 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M14 15a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
      chat: 'M4 5h16v11H9l-5 4z',
      laptop: 'M5 5h14v10H5zM3 19h18',
      camera: 'M4 8h3l2-3h6l2 3h3v11H4zM8.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0',
      coin: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M14.5 9.5c-.4-1-1.3-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.1-.5-2.5-1.5M12 6.5V8M12 16v1.5',
      home: 'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',
      sun: 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
      flame: 'M12 21c-3.9 0-6.5-2.6-6.5-6.2C5.5 10 10 8 10 3c3 2 4.5 4.6 4.5 7.2 1-.6 1.8-1.7 2-3 1.4 1.5 2 3.5 2 5.6 0 4.3-2.6 8.2-6.5 8.2z',
      clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3 2',
      palette: 'M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.1-4-7.4-9-7.4zM7.5 12h.01M9.5 7.8h.01M14.5 7.8h.01M17 11.5h.01',
      travel: 'M4 8h16v11H4zM9 8V5h6v3M9 11.5v4M15 11.5v4',
      sparkle: 'M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8zM18 14l.9 2.1 2.1.9-2.1.9L18 20l-.9-2.1-2.1-.9 2.1-.9z',
      star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z',
      target: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M12 11.5v1',
      trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6M10 17h4v3h-4z',
      ball: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 8V3M15.8 10.8l4.7-1.6M14.3 15.2l2.9 4M9.7 15.2l-2.9 4M8.2 10.8L3.5 9.2',
      basketball: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3v18M5.6 5.6c3.6 3.6 3.6 9.2 0 12.8M18.4 5.6c-3.6 3.6-3.6 9.2 0 12.8',
      racket: 'M4 9a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M13.4 12.9L20 19.5M7.5 4v10M11.5 4v10M4.5 7h10M4.5 11h10M17.5 5.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
      stopwatch: 'M5 14a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 14v-3.5M10 3h4M12 3v4M18 6.5l1.5 1.5',
      shoe: 'M3 7v9.5h18c0-3-2-4-5-4.5L10.5 7.5 8 9.5C6.5 9.5 5 8.5 4.5 7zM3 19.5h18M12.5 9l-1.5 1.5M14.5 10.5L13 12',
      skate: 'M2.5 9c1 2 2 2.5 4 2.5h11c2 0 3-.5 4-2.5M7 11.5v3M17 11.5v3M5.5 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M15.5 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
      medal: 'M6.5 15a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M9 10.3L5.5 3h4l2.5 5 2.5-5h4L15 10.3M12 13v4',
      pulse: 'M3 12h4l2.5-6 4 12 2.5-6h5',
      bed: 'M3 5v14M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M5.5 11.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0',
      pill: 'M10.5 4.5l9 9a4.2 4.2 0 0 1-6 6l-9-9a4.2 4.2 0 0 1 6-6zM9 15l6-6',
      smile: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M8.5 14c.8 1.3 2 2 3.5 2s2.7-.7 3.5-2M9 9.5h.01M15 9.5h.01',
      lotus: 'M12 19c-5 0-8-2.5-9-7 2 0 3.7.6 5 1.7M12 19c5 0 8-2.5 9-7-2 0-3.7.6-5 1.7M12 19c-2.5-2-4-4.5-4-7.5S9.5 6 12 4c2.5 2 4 4.5 4 7.5S14.5 17 12 19z',
      tooth: 'M12 6c-2-1.5-6.5-2-7 2.5-.3 3 1.2 4.5 1.5 7 .3 2.5.7 4.5 2 4.5 1.7 0 1.2-5 3.5-5s1.8 5 3.5 5c1.3 0 1.7-2 2-4.5.3-2.5 1.8-4 1.5-7C18.5 4 14 4.5 12 6z',
      bath: 'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2.5 2.5 0 0 1 5 0M7 19l-1 2M17 19l1 2',
      nosmoke: 'M3 13h12v3.5H3zM18 13v3.5M21 13v3.5M5 5l14 15',
      phone: 'M7 3h10v18H7zM11 18h2',
      cup: 'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9.5h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2',
      cutlery: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2.5 0-3-2-3-5s1-6 3-6z',
      pot: 'M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM2.5 12H5M19 12h2.5M4 7h16M12 7V4.5',
      carrot: 'M14.5 9.5c2 2 1 4-1 5.5L4 20l5-9.5c1.5-2 3.5-3 5.5-1zM14.5 9.5L15 4M14.5 9.5L20 9M14.5 9.5L19 5M9 13l1.5 1.5',
      cake: 'M4 20v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7zM4 15.5c1.3 1.3 2.7 1.3 4 0s2.7-1.3 4 0 2.7 1.3 4 0 2.7-1.3 4 0M12 11V7M12 4v.01',
      glass: 'M7 3h10v4a5 5 0 0 1-10 0zM7 7h10M12 12v8.5M8.5 20.5h7',
      egg: 'M12 3c3.5 0 6.5 5.5 6.5 10a6.5 6.5 0 0 1-13 0C5.5 8.5 8.5 3 12 3z',
      pizza: 'M3.5 7c5-3.5 12-3.5 17 0L12 21zM5.5 10.2c4-2.5 9-2.5 13 0M10.5 13h.01M13.5 14.5h.01',
      cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6',
      bulb: 'M9 17c0-2-3-3.5-3-7.5a6 6 0 0 1 12 0c0 4-3 5.5-3 7.5zM9.5 20.5h5',
      globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',
      code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
      flask: 'M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9',
      puzzle: 'M4 8h4.5a2.2 2.2 0 1 1 3.5 0h4v4a2.2 2.2 0 1 1 0 3.5V20H4z',
      mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6',
      film: 'M3 5h18v14H3zM7.5 5v14M16.5 5v14M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21',
      scissors: 'M3.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M3.5 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M8 8l12 10M8 16L20 6',
      yarn: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M6 5.5c5 2 9 6.5 10 14M3.5 10c4 1.5 7 5 8 11M11 3c5 2.5 8.5 6 10 11',
      brush: 'M20 4c-5 1-9 5-10.5 8.5l2 2C15 13 19 9 20 4zM8.5 13.5c-3 0-3 3-5 5 3 1.5 8 1 7.5-3',
      headphones: 'M4 17v-4a8 8 0 0 1 16 0v4M4 15h3v5H5.5A1.5 1.5 0 0 1 4 18.5zM20 15h-3v5h1.5a1.5 1.5 0 0 0 1.5-1.5z',
      game: 'M7 8h10a5 5 0 0 1 4.5 6l-.7 2.5a2.2 2.2 0 0 1-3.8.8L15 15H9l-2 2.3a2.2 2.2 0 0 1-3.8-.8L2.5 14A5 5 0 0 1 7 8zM8 10v3M6.5 11.5h3M15.5 11.5h.01M17.5 11.5h.01',
      dice: 'M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01',
      broom: 'M20 3l-8 8M9 9.5l5.5 5.5c-1 3-4 5.5-9 6L3 18.5c.5-5 3-8 6-9zM7 14l3 3',
      plant: 'M7 15h10l-1.5 6h-7zM12 15V9M12 10c0-3.5-2.5-5.5-6.5-5.5C5.5 8 8 10 12 10zM12 12c0-3 2-5 6.5-5C18.5 10.5 16 12 12 12z',
      paw: 'M12 12c-2.5 0-5 3-5 5.5S9 20 12 20s5 0 5-2.5-2.5-5.5-5-5.5zM3.5 11a1.5 2 0 1 0 3 0a1.5 2 0 1 0-3 0M17.5 11a1.5 2 0 1 0 3 0a1.5 2 0 1 0-3 0M7.5 6.5a1.5 2 0 1 0 3 0a1.5 2 0 1 0-3 0M13.5 6.5a1.5 2 0 1 0 3 0a1.5 2 0 1 0-3 0',
      wrench: 'M20 7.5a5 5 0 0 1-6.5 6L7 20a2.1 2.1 0 0 1-3-3l6.5-6.5a5 5 0 0 1 6-6.5L13.5 7l.5 3 3 .5z',
      key: 'M4 15.5a4 4 0 1 0 8 0a4 4 0 1 0-8 0M11 12.7L20 4M16 8l3 3M13.5 10.3l2 2',
      car: 'M4 16v-4l2-5.5h12l2 5.5v4zM4 12h16M6 16v2.5M18 16v2.5M7.5 14h.01M16.5 14h.01',
      cart: 'M2.5 4H5l2.5 11h10L20 7.5H6M7.7 19a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M14.7 19a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0',
      people: 'M5.5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M2.5 19a6 6 0 0 1 12 0M15.5 5.3a3 3 0 0 1 0 5.4M17.5 13.5a6 6 0 0 1 4 5.5',
      gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.5S10.5 2.5 12 7c1.5-4.5 5-4 5-2.5S15 7 12 7z',
      wallet: 'M4 7h15v12H4zM4 7l11-3v3M15 11h6v4h-6zM17.5 13h.01',
      chart: 'M4 4v16h16M8 16v-4M12.5 16V8M17 16v-6',
      mail: 'M3 6h18v13H3zM3 7l9 7 9-7',
      calendar: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',
      checklist: 'M4 6l1.5 1.5L8 4.5M4 12.5L5.5 14 8 11M11.5 6H20M11.5 12.5H20M11.5 19H20M5.5 19h.01',
      plane: 'M21 3L3 10.5l6.5 3L12.5 20zM21 3L9.5 13.5',
      tent: 'M12 4L2.5 20h19zM12 4l-1-1.5M12 4l1-1.5M12 12l-4 8M12 12l4 8',
      pin: 'M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21zM9.5 9.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
      snow: 'M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5'
    };
    this.ICON_NAMES = { run: 'Running', walk: 'Walking', swim: 'Swimming', bike: 'Cycling', lift: 'Weights', leaf: 'Yoga', mountain: 'Climbing', heart: 'Heart', drop: 'Water', moon: 'Sleep', apple: 'Food', book: 'Reading', pen: 'Writing', music: 'Music', chat: 'Language', laptop: 'Work', camera: 'Photography', coin: 'Money', home: 'Home', sun: 'Outdoors', flame: 'Streak', clock: 'Time', palette: 'Art', travel: 'Travel', sparkle: 'Self-care', star: 'Star', target: 'Target', trophy: 'Trophy',
      ball: 'Football', basketball: 'Basketball', racket: 'Tennis', stopwatch: 'Stopwatch', shoe: 'Trainers', skate: 'Skating', medal: 'Medal', pulse: 'Health', bed: 'Bedtime', pill: 'Medicine', smile: 'Mood', lotus: 'Mindfulness', tooth: 'Teeth', bath: 'Bath', nosmoke: 'Quit smoking', phone: 'Screen time', cup: 'Coffee', cutlery: 'Meals', pot: 'Cooking', carrot: 'Vegetables', cake: 'Baking', glass: 'Drinks', egg: 'Protein', pizza: 'Pizza', cap: 'Studying', bulb: 'Ideas', globe: 'World', code: 'Coding', flask: 'Science', puzzle: 'Puzzles', mic: 'Singing', film: 'Films', scissors: 'Crafts', yarn: 'Knitting', brush: 'Painting', headphones: 'Listening', game: 'Gaming', dice: 'Board games', broom: 'Cleaning', plant: 'Gardening', paw: 'Pets', wrench: 'DIY', key: 'New home', car: 'Driving', cart: 'Shopping', people: 'Family and friends', gift: 'Giving', wallet: 'Budget', chart: 'Growth', mail: 'Email', calendar: 'Planning', checklist: 'To-dos', plane: 'Flying', tent: 'Camping', pin: 'Places', snow: 'Winter' };
    this.ICON_GROUPS = [
      ['Fitness', 'run walk swim bike lift mountain ball basketball racket stopwatch shoe skate medal'],
      ['Wellbeing', 'heart leaf lotus moon bed pulse pill smile tooth bath nosmoke sparkle phone'],
      ['Food', 'drop apple cup cutlery pot carrot cake glass egg pizza'],
      ['Learning', 'book pen chat cap bulb globe code flask puzzle'],
      ['Creative', 'music palette camera mic film scissors yarn brush headphones game dice'],
      ['Home', 'home broom plant paw wrench key car cart people gift'],
      ['Money and work', 'coin wallet chart laptop mail calendar checklist'],
      ['Outdoors', 'travel plane tent pin sun snow'],
      ['Symbols', 'flame clock star target trophy']
    ].map(([name, keys]) => [name, keys.split(' ')]);
    // Extra words that find an icon in search, and suggest one from a goal's name.
    this.ICON_WORDS = {
      run: 'jog 5k 10k marathon parkrun sprint', walk: 'steps hike stroll', swim: 'pool lengths laps', bike: 'cycle cycling ride', lift: 'gym weights strength squat bench deadlift workout exercise pull-up pull-ups press hyrox', mountain: 'climb bouldering hike peak', ball: 'soccer', racket: 'badminton squash padel', stopwatch: 'timer speed interval plank', shoe: 'trainers sneakers', skate: 'skateboard', medal: 'race win compete',
      heart: 'love health cardio date', leaf: 'yoga stretch splits flexible pilates', lotus: 'meditate meditation calm breathe mindful', moon: 'sleep night', bed: 'sleep early nap rest', pulse: 'weight fit blood', pill: 'vitamins tablets medication', smile: 'happy mood gratitude therapy', tooth: 'floss brush dentist', bath: 'shower skincare cold', nosmoke: 'smoking vape vaping cigarettes quit', sparkle: 'skincare self-care habit', phone: 'screen social media scrolling',
      drop: 'water drink hydrate litres', apple: 'fruit healthy diet eat', cup: 'coffee tea caffeine', cutlery: 'eat dinner lunch meal diet', pot: 'cook recipe recipes', carrot: 'veg vegan vegetarian', cake: 'bake sugar dessert', glass: 'alcohol dry wine sober', egg: 'breakfast', pizza: 'takeaway',
      book: 'read books pages novel', pen: 'write journal diary blog', chat: 'language spanish french german italian talk duolingo', cap: 'study exam degree course learn revise', bulb: 'idea invent', globe: 'geography language countries', code: 'program programming python app website', flask: 'chemistry experiment', puzzle: 'crossword sudoku jigsaw hobby hobbies',
      music: 'piano guitar instrument song practise practice', palette: 'art draw drawing design', camera: 'photo photos', mic: 'sing podcast karaoke', film: 'movie movies watch cinema', scissors: 'craft sew sewing', yarn: 'crochet knit', brush: 'paint watercolour', headphones: 'podcast audiobook album', game: 'video games', dice: 'chess',
      home: 'house flat decorate', broom: 'clean tidy declutter laundry chores', plant: 'garden grow plants', paw: 'dog cat puppy', wrench: 'fix repair build', key: 'mortgage deposit move house', car: 'drive licence driving', cart: 'buy spend groceries', people: 'friends family kids social mum dad', gift: 'charity donate volunteer present',
      coin: 'money save savings invest debt', wallet: 'budget spending save', chart: 'business sales invest grow followers', laptop: 'work job side hustle', mail: 'inbox letters', calendar: 'plan routine daily', checklist: 'tasks list organise',
      travel: 'trip holiday pack', plane: 'fly flight abroad', tent: 'camp festival', pin: 'visit explore city', sun: 'outside morning wake', snow: 'ski skiing snowboard cold',
      flame: 'streak burn', clock: 'time punctual early', star: 'favourite best', target: 'goal aim', trophy: 'win champion'
    };
    this.COLORS = {
      green: { c: '#2E6A4F', t: '#E3EEE8', label: 'Green' }, teal: { c: '#1F6F75', t: '#DDEFEF', label: 'Teal' },
      sky: { c: '#2F6690', t: '#E0EBF4', label: 'Sky' }, blue: { c: '#3D5A80', t: '#E2E8F1', label: 'Blue' },
      indigo: { c: '#4B4A9E', t: '#E7E7F5', label: 'Indigo' }, plum: { c: '#7A3E65', t: '#F0E3EB', label: 'Plum' },
      rose: { c: '#A63D5E', t: '#F6E1E8', label: 'Rose' }, red: { c: '#B3261E', t: '#F7E0DE', label: 'Red' },
      clay: { c: '#B4532A', t: '#F6E4DB', label: 'Clay' }, amber: { c: '#9C5A00', t: '#F6E9D6', label: 'Amber' },
      gold: { c: '#8A6A12', t: '#F3ECD6', label: 'Gold' }, olive: { c: '#5F6B1F', t: '#ECEEDC', label: 'Olive' },
      slate: { c: '#4F5B66', t: '#E6E9EC', label: 'Slate' }, ink: { c: '#1C1C1E', t: '#E9E6DF', label: 'Charcoal' },
      wine: { c: '#6B1F33', t: '#EAE0E2', label: 'Wine' },
      pink: { c: '#C71F66', t: '#F7E0EA', label: 'Pink' },
      magenta: { c: '#A21C8E', t: '#F2DFEF', label: 'Magenta' },
      violet: { c: '#6D28D9', t: '#EBE1FA', label: 'Violet' },
      lavender: { c: '#7C5CBF', t: '#EDE8F6', label: 'Lavender' },
      cobalt: { c: '#1D4ED8', t: '#DFE6FA', label: 'Cobalt' },
      navy: { c: '#1E2F5C', t: '#E0E2E8', label: 'Navy' },
      cyan: { c: '#0B7285', t: '#DDEBEE', label: 'Cyan' },
      emerald: { c: '#0A7A3E', t: '#DDECE4', label: 'Emerald' },
      forest: { c: '#1F4527', t: '#E0E5E1', label: 'Forest' },
      moss: { c: '#4A7A1E', t: '#E6ECE0', label: 'Moss' },
      orange: { c: '#C2410C', t: '#F6E4DD', label: 'Orange' },
      brown: { c: '#6B4226', t: '#EAE5E1', label: 'Brown' },
      stone: { c: '#77706A', t: '#ECEBEA', label: 'Stone' }
    };
    this.COLOR_ORDER = 'wine red rose pink magenta plum violet lavender indigo cobalt navy blue sky cyan teal emerald green forest moss olive gold amber orange clay brown stone slate ink'.split(' ');
    const B = (id, title, desc, icon, color, metric, target) => ({ id, title, desc, icon, color, metric, target });
    this.BADGES = [
      B('first_log', 'First log', 'Log progress on a goal for the first time.', 'sparkle', 'rose', 'logs', 1),
      B('logs_10', 'Getting going', 'Log progress 10 times.', 'flame', 'clay', 'logs', 10),
      B('logs_50', 'Committed', 'Log progress 50 times.', 'flame', 'red', 'logs', 50),
      B('logs_100', 'Centurion', 'Log progress 100 times.', 'star', 'gold', 'logs', 100),
      B('logs_500', 'Unstoppable', 'Log progress 500 times.', 'trophy', 'indigo', 'logs', 500),
      B('first_goal', 'Goal setter', 'Create your first goal.', 'target', 'green', 'goals', 1),
      B('goals_5', 'Planner', 'Create 5 goals.', 'pen', 'teal', 'goals', 5),
      B('goals_10', 'Ambitious', 'Create 10 goals.', 'mountain', 'blue', 'goals', 10),
      B('goals_25', 'Dreamer', 'Create 25 goals.', 'moon', 'plum', 'goals', 25),
      B('halfway', 'Halfway hero', 'Get halfway to a goal.', 'clock', 'amber', 'halfway', 1),
      B('first_complete', 'First finish', 'Reach your first goal.', 'trophy', 'rose', 'completed', 1),
      B('complete_5', 'Finisher', 'Reach 5 goals.', 'trophy', 'plum', 'completed', 5),
      B('complete_10', 'Closer', 'Reach 10 goals.', 'trophy', 'gold', 'completed', 10),
      B('first_photo', 'Snapshot', 'Add your first progress photo.', 'camera', 'sky', 'photos', 1),
      B('photos_25', 'Photographer', 'Add 25 progress photos.', 'camera', 'indigo', 'photos', 25),
      B('best', 'Personal best', 'Beat your own best on a goal.', 'star', 'clay', 'bests', 1),
      B('shared', 'Better together', 'Share a goal or challenge with a friend.', 'heart', 'rose', 'shared', 1),
      B('ch_join', 'Up for it', 'Join a friend’s challenge.', 'flame', 'red', 'chJoined', 1),
      B('ch_create', 'Challenger', 'Create a challenge.', 'flame', 'plum', 'chCreated', 1),
      B('ch_day', 'Perfect day', 'Tick off every challenge task in a day.', 'sparkle', 'teal', 'chDays', 1),
      B('ch_day10', 'Perfect ten', 'Have 10 perfect challenge days.', 'sparkle', 'indigo', 'chDays', 10),
      B('ch_finish', 'Survivor', 'Finish a challenge.', 'mountain', 'olive', 'chFinished', 1),
      B('ch_win', 'Champion', 'Win a competitive challenge.', 'trophy', 'gold', 'chWon', 1),
      B('streak_7', 'On a roll', 'Log something 7 days in a row.', 'flame', 'amber', 'streakDay', 7),
      B('streak_30', 'Habit formed', 'Log something 30 days in a row.', 'flame', 'red', 'streakDay', 30),
      B('weeks_4', 'Steady', 'Log something 4 weeks in a row.', 'clock', 'slate', 'streakWeek', 4),
      B('weeks_12', 'Consistent', 'Log something 12 weeks in a row.', 'clock', 'blue', 'streakWeek', 12),
      B('cheer_10', 'Cheerleader', 'Cheer your friends 10 times.', 'heart', 'rose', 'cheers', 10),
      B('cheer_50', 'Biggest fan', 'Cheer your friends 50 times.', 'heart', 'plum', 'cheers', 50),
      B('comment', 'Chatty', 'Leave your first comment.', 'chat', 'sky', 'comments', 1),
      B('sweep', 'Clean sweep', 'Finish everything on today’s to-do.', 'sparkle', 'green', 'sweeps', 1)
    ];
    const MORE = [
      ['logs_25', 'Into the groove', 'Log progress 25 times.', 'flame', 'amber', 'logs', 25],
      ['logs_250', 'Relentless', 'Log progress 250 times.', 'flame', 'plum', 'logs', 250],
      ['logs_1000', 'Legend', 'Log progress 1,000 times.', 'trophy', 'ink', 'logs', 1000],
      ['goals_3', 'Hat trick', 'Create 3 goals.', 'target', 'teal', 'goals', 3],
      ['goals_50', 'Visionary', 'Create 50 goals.', 'sparkle', 'indigo', 'goals', 50],
      ['complete_3', 'Three down', 'Reach 3 goals.', 'trophy', 'teal', 'completed', 3],
      ['complete_25', 'Achiever', 'Reach 25 goals.', 'trophy', 'red', 'completed', 25],
      ['complete_50', 'Hall of fame', 'Reach 50 goals.', 'trophy', 'ink', 'completed', 50],
      ['halfway_5', 'Halfway there', 'Get halfway on 5 goals.', 'clock', 'clay', 'halfway', 5],
      ['halfway_10', 'Momentum', 'Get halfway on 10 goals.', 'clock', 'red', 'halfway', 10],
      ['photos_10', 'Shutterbug', 'Add 10 progress photos.', 'camera', 'teal', 'photos', 10],
      ['photos_50', 'Gallery', 'Add 50 progress photos.', 'camera', 'plum', 'photos', 50],
      ['photos_100', 'Album', 'Add 100 progress photos.', 'camera', 'rose', 'photos', 100],
      ['photos_250', 'Archivist', 'Add 250 progress photos.', 'camera', 'ink', 'photos', 250],
      ['best_5', 'Level up', 'Set personal bests on 5 goals.', 'star', 'amber', 'bests', 5],
      ['best_10', 'Record breaker', 'Set personal bests on 10 goals.', 'star', 'red', 'bests', 10],
      ['best_25', 'Peak form', 'Set personal bests on 25 goals.', 'star', 'indigo', 'bests', 25],
      ['shared_5', 'Team player', 'Share 5 goals or challenges.', 'heart', 'plum', 'shared', 5],
      ['shared_10', 'Social butterfly', 'Share 10 goals or challenges.', 'heart', 'indigo', 'shared', 10],
      ['ch_join3', 'Game on', 'Join 3 friends’ challenges.', 'flame', 'clay', 'chJoined', 3],
      ['ch_join5', 'Always in', 'Join 5 friends’ challenges.', 'flame', 'gold', 'chJoined', 5],
      ['ch_create3', 'Ringleader', 'Create 3 challenges.', 'flame', 'indigo', 'chCreated', 3],
      ['ch_create5', 'Game master', 'Create 5 challenges.', 'flame', 'ink', 'chCreated', 5],
      ['ch_day3', 'Three for three', 'Have 3 perfect challenge days.', 'sparkle', 'green', 'chDays', 3],
      ['ch_day25', 'Machine', 'Have 25 perfect challenge days.', 'sparkle', 'plum', 'chDays', 25],
      ['ch_day50', 'Iron will', 'Have 50 perfect challenge days.', 'sparkle', 'slate', 'chDays', 50],
      ['ch_day75', 'Seventy-five', 'Have 75 perfect challenge days.', 'sparkle', 'red', 'chDays', 75],
      ['ch_finish3', 'Veteran', 'Finish 3 challenges.', 'mountain', 'teal', 'chFinished', 3],
      ['ch_finish5', 'Iron', 'Finish 5 challenges.', 'mountain', 'slate', 'chFinished', 5],
      ['ch_win3', 'Repeat winner', 'Win 3 competitive challenges.', 'trophy', 'amber', 'chWon', 3],
      ['ch_win5', 'Dynasty', 'Win 5 competitive challenges.', 'trophy', 'red', 'chWon', 5],
      ['streak_3', 'Warming up', 'Log something 3 days in a row.', 'flame', 'gold', 'streakDay', 3],
      ['streak_14', 'Fortnight', 'Log something 14 days in a row.', 'flame', 'clay', 'streakDay', 14],
      ['streak_60', 'Two months strong', 'Log something 60 days in a row.', 'flame', 'plum', 'streakDay', 60],
      ['streak_100', 'Triple digits', 'Log something 100 days in a row.', 'flame', 'indigo', 'streakDay', 100],
      ['streak_365', 'Year of you', 'Log something every day for a year.', 'flame', 'ink', 'streakDay', 365],
      ['weeks_2', 'Back again', 'Log something 2 weeks in a row.', 'clock', 'sky', 'streakWeek', 2],
      ['weeks_26', 'Half a year', 'Log something 26 weeks in a row.', 'clock', 'indigo', 'streakWeek', 26],
      ['weeks_52', 'Full year', 'Log something 52 weeks in a row.', 'clock', 'ink', 'streakWeek', 52],
      ['cheer_1', 'First cheer', 'Cheer a friend’s update.', 'heart', 'red', 'cheers', 1],
      ['cheer_25', 'Hype squad', 'Cheer your friends 25 times.', 'heart', 'clay', 'cheers', 25],
      ['cheer_100', 'Number one fan', 'Cheer your friends 100 times.', 'heart', 'indigo', 'cheers', 100],
      ['cheer_250', 'Pom-poms', 'Cheer your friends 250 times.', 'heart', 'ink', 'cheers', 250],
      ['comment_10', 'Chatterbox', 'Leave 10 comments.', 'chat', 'teal', 'comments', 10],
      ['comment_25', 'Conversationalist', 'Leave 25 comments.', 'chat', 'indigo', 'comments', 25],
      ['comment_50', 'Life of the party', 'Leave 50 comments.', 'chat', 'plum', 'comments', 50],
      ['sweep_5', 'Tidy week', 'Finish your whole to-do on 5 days.', 'sparkle', 'teal', 'sweeps', 5],
      ['sweep_10', 'Organised', 'Finish your whole to-do on 10 days.', 'sparkle', 'sky', 'sweeps', 10],
      ['sweep_30', 'On top of it', 'Finish your whole to-do on 30 days.', 'sparkle', 'indigo', 'sweeps', 30],
      ['note_1', 'Storyteller', 'Add a note to a log.', 'pen', 'sky', 'notes', 1],
      ['note_25', 'Journaller', 'Add notes to 25 logs.', 'pen', 'plum', 'notes', 25],
      ['worked_1', 'Showed up', 'Check in on a goal without adding a number.', 'sparkle', 'rose', 'workedOn', 1],
      ['worked_25', 'Quietly grinding', 'Check in 25 times.', 'sparkle', 'slate', 'workedOn', 25],
      ['active_30', 'Regular', 'Log on 30 different days.', 'sun', 'gold', 'daysActive', 30],
      ['active_100', 'Devoted', 'Log on 100 different days.', 'sun', 'clay', 'daysActive', 100],
      ['active_200', 'Way of life', 'Log on 200 different days.', 'sun', 'red', 'daysActive', 200],
      ['months_3', 'Season one', 'Log in 3 different months.', 'moon', 'sky', 'monthsActive', 3],
      ['months_6', 'Six months in', 'Log in 6 different months.', 'moon', 'indigo', 'monthsActive', 6],
      ['months_12', 'All year round', 'Log in 12 different months.', 'moon', 'ink', 'monthsActive', 12],
      ['weekend_10', 'Weekend warrior', 'Log 10 times on a weekend.', 'sun', 'amber', 'weekendLogs', 10],
      ['weekend_50', 'No days off', 'Log 50 times on a weekend.', 'sun', 'red', 'weekendLogs', 50],
      ['track_1', 'Tracker', 'Start an open-ended goal to just track.', 'coin', 'olive', 'trackGoals', 1],
      ['measure_1', 'Number cruncher', 'Start a goal with a target number to beat.', 'lift', 'blue', 'measureGoals', 1],
      ['count_1', 'Counting up', 'Start a goal that counts towards a total.', 'book', 'green', 'countGoals', 1],
      ['squad', 'Full squad', 'Share goals with three friends.', 'heart', 'rose', 'squad', 3],
      ['colours', 'Colourful', 'Use 5 different goal colours.', 'palette', 'plum', 'colours', 5],
      ['icons', 'Icon collector', 'Use 8 different goal icons.', 'star', 'teal', 'icons', 8],
      ['keep_going', 'Keep going', 'Reach a goal and keep tracking it.', 'run', 'green', 'keepTracking', 1],
      ['proof_10', 'Show and tell', 'Add 10 proof photos to challenges.', 'camera', 'red', 'proofPhotos', 10],
      // A fitness goal is one whose icon is in the Fitness group.
      ['fit_1', 'Big booty gal', 'Complete a fitness goal.', 'peach', 'pink', 'fitness', 1],
      ['fit_2', 'Muscle mommy', 'Complete 2 fitness goals.', 'lift', 'magenta', 'fitness', 2],
      ['fit_5', 'Goddess', 'Complete 5 fitness goals.', 'medal', 'violet', 'fitness', 5],
      ['fit_10', 'Hottest woman ever', 'Complete 10 fitness goals.', 'flame', 'orange', 'fitness', 10],
      ['fit_50', 'Hulk is that you?', 'Complete 50 fitness goals.', 'lift', 'emerald', 'fitness', 50],
      // The same for the other icon groups.
      ['type_wellbeing_1', 'Self-care queen', 'Complete a wellbeing goal.', 'sparkle', 'lavender', 'type:Wellbeing', 1],
      ['type_wellbeing_5', 'Zen goddess', 'Complete 5 wellbeing goals.', 'lotus', 'teal', 'type:Wellbeing', 5],
      ['type_food_1', 'Snack attack', 'Complete a food goal.', 'apple', 'red', 'type:Food', 1],
      ['type_food_5', 'Head chef', 'Complete 5 food goals.', 'pot', 'amber', 'type:Food', 5],
      ['type_learning_1', 'Smarty pants', 'Complete a learning goal.', 'cap', 'cobalt', 'type:Learning', 1],
      ['type_learning_5', 'Big brain', 'Complete 5 learning goals.', 'bulb', 'indigo', 'type:Learning', 5],
      ['type_creative_1', 'Arty type', 'Complete a creative goal.', 'palette', 'plum', 'type:Creative', 1],
      ['type_creative_5', 'Creative genius', 'Complete 5 creative goals.', 'brush', 'magenta', 'type:Creative', 5],
      ['type_home_1', 'House proud', 'Complete a home goal.', 'home', 'clay', 'type:Home', 1],
      ['type_home_5', 'Domestic goddess', 'Complete 5 home goals.', 'plant', 'moss', 'type:Home', 5],
      ['type_money_1', 'Money moves', 'Complete a money or work goal.', 'coin', 'gold', 'type:Money and work', 1],
      ['type_money_5', 'Rich auntie', 'Complete 5 money or work goals.', 'wallet', 'emerald', 'type:Money and work', 5],
      ['type_outdoors_1', 'Touched grass', 'Complete an outdoors goal.', 'tent', 'forest', 'type:Outdoors', 1],
      ['type_outdoors_5', 'Wild one', 'Complete 5 outdoors goals.', 'sun', 'orange', 'type:Outdoors', 5],
      ['type_symbols_1', 'On a mission', 'Complete a goal with a Symbols icon.', 'target', 'rose', 'type:Symbols', 1],
      ['type_symbols_5', 'Star quality', 'Complete 5 goals with a Symbols icon.', 'star', 'cyan', 'type:Symbols', 5],
      ['early_bird', 'Early bird', 'Log something between 4am and 8am.', 'sun', 'amber', 'early', 1],
      ['night_owl', 'Night owl', 'Log something between 10pm and 4am.', 'moon', 'navy', 'late', 1]
    ];
    MORE.forEach((a) => this.BADGES.push(B.apply(null, a)));
    const CAT = { logs: 'Logging', notes: 'Logging', workedOn: 'Logging', goals: 'Goals', completed: 'Goals', halfway: 'Goals', bests: 'Goals', trackGoals: 'Goals', measureGoals: 'Goals', countGoals: 'Goals', keepTracking: 'Goals', colours: 'Goals', icons: 'Goals',
      photos: 'Photos', proofPhotos: 'Photos', chJoined: 'Challenges', chCreated: 'Challenges', chDays: 'Challenges', chFinished: 'Challenges', chWon: 'Challenges',
      streakDay: 'Streaks', streakWeek: 'Streaks', daysActive: 'Streaks', monthsActive: 'Streaks', weekendLogs: 'Streaks', sweeps: 'Streaks', early: 'Streaks', late: 'Streaks',
      shared: 'Friends', squad: 'Friends', cheers: 'Friends', comments: 'Friends' };
    this.BADGES.forEach((b) => { b.cat = b.metric === 'fitness' || b.metric.startsWith('type:') ? 'Goal types' : CAT[b.metric] || 'Other'; });
    this.BADGE_CATS = ['Logging', 'Goals', 'Goal types', 'Photos', 'Challenges', 'Streaks', 'Friends'];
    const MS = (pairs) => pairs.map(([raw, due]) => ({ id: '', raw, due, done: false, doneDate: '' }));
    this.TEMPLATES = [
      { id: 't5k', title: 'Run 5k in 30 minutes', sub: '3 runs a week', icon: 'run', color: 'green', kind: 'measure', unit: 'min:sec', start: '', target: '30:00', remind: 'Weekly', times: 3, planText: 'Go for a run', due: E(3), milestones: [] },
      { id: 'tread', title: 'Read 12 books', sub: '20 pages a day', icon: 'book', color: 'plum', kind: 'count', countUnit: 'books', target: '12', remind: 'Daily', times: 1, planText: 'Read 20 pages', due: E(12), milestones: MS([['3', E(3)], ['6', E(6)], ['9', E(9)]]) },
      { id: 'tgym', title: 'Go to the gym 50 times', sub: '3 times a week', icon: 'lift', color: 'clay', kind: 'count', countUnit: 'visits', target: '50', remind: 'Weekly', times: 3, planText: 'Go to the gym', due: E(6), milestones: MS([['10', E(1)], ['25', E(3)]]) },
      { id: 'tsave', title: 'Save £1,000', sub: 'Check in monthly', icon: 'coin', color: 'gold', kind: 'measure', unit: 'other', customUnit: '£', start: '0', target: '1000', remind: 'Monthly', times: 1, planText: 'Put money aside', due: E(12), milestones: MS([['£250', E(3)], ['£500', E(6)], ['£750', E(9)]]) },
      { id: 'tpull', title: 'Do 10 pull-ups', sub: '3 sessions a week', icon: 'star', color: 'plum', kind: 'measure', unit: 'reps', start: '0', target: '10', remind: 'Weekly', times: 3, planText: 'Pull-up practice', due: E(4), milestones: MS([['3', E(1)], ['6', E(2)], ['8', E(3)]]) },
      { id: 'tmed', title: 'Meditate for 30 days', sub: 'Every day', icon: 'moon', color: 'indigo', kind: 'count', countUnit: 'days', target: '30', remind: 'Daily', times: 1, planText: 'Meditate 10 minutes', due: E(1), milestones: MS([['7', IN(7)], ['14', IN(14)]]) },
      { id: 'tskill', title: 'Learn a new skill', sub: 'Track your hours', icon: 'palette', color: 'teal', kind: 'track', trackUnit: 'hours', remind: 'Weekly', times: 2, planText: 'Practise', due: '', milestones: MS([['10', E(2)], ['25', E(5)]]) },
      { id: 'thustle', title: 'Side hustle earnings', sub: 'Track what you make', icon: 'coin', color: 'olive', kind: 'track', trackUnit: '£', remind: 'Monthly', times: 1, planText: 'Log this month’s earnings', due: '', milestones: MS([['£500', E(6)]]) }
    ];
    this.REACTIONS = ['🔥', '👏', '💪', '😂', '🥹', '🎉'];
    this.state = this.blankState();
  }

  playConfetti() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const box = this._confetti;
      if (box && box.querySelectorAll) {
        box.querySelectorAll('[data-piece]').forEach((el, i) => {
          if (!el.animate) return;
          const rot = parseFloat(el.getAttribute('data-rot')) || 0;
          const drop = 420 + (i * 53) % 480;
          el.animate([{ transform: 'translateY(-' + drop + 'px) rotate(' + rot + 'deg)' }, { transform: 'translateY(0px) rotate(' + (rot + 720) + 'deg)' }],
            { duration: 1300 + (i * 71) % 1100, easing: 'cubic-bezier(.15,.7,.3,1)' });
        });
      }
      const card = this._celCard;
      if (card && card.animate) card.animate([{ transform: 'scale(0.86)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1.25)' });
    } catch (x) { /* animation is decoration only */ }
  }
  checkHalfway(cid) {
    const c = this.state.challenges.find((x) => x.id === cid);
    if (!c || c.halfSeen) return false;
    const info = this.chInfo(c);
    if (!info.started || info.ended || info.closing || info.dayN < Math.ceil(c.days / 2)) return false;
    this.setState((st) => ({ challenges: st.challenges.map((x) => x.id === cid ? Object.assign({}, x, { halfSeen: true }) : x) }));
    this.celebrate({ kind: 'chHalf', cid });
    return true;
  }
  celebrate(c) { this.setState((st) => ({ celebrate: Object.assign({ key: ((st.celebrate && st.celebrate.key) || 0) + 1 }, c) })); }
  milestone(before, after) {
    if (after.reached && !before.reached) return 'goal';
    if (before.pct < 0.5 && after.pct >= 0.5) return 'half';
    return null;
  }

  componentWillUnmount() { if (this._tt) clearTimeout(this._tt); this._dead = true; }

  /* ---------- helpers ---------- */
  dayName(dt) { return dt.getUTCDate() + ' ' + this.MONTHS[dt.getUTCMonth()]; }
  labelFromIso(iso) {
    if (iso === this.today()) return 'Today';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? (+m[3]) + ' ' + this.MONTHS[+m[2] - 1] + (m[1] === this.today().slice(0, 4) ? '' : ' ' + m[1]) : 'Today';
  }
  entryText(g, e) {
    if (!e) return '';
    if (e.v == null) return e.photo ? 'a photo' : (e.note ? 'a note' : 'a check-in');
    if (g.kind === 'count') return '+' + e.v + ' ' + this.unitLabel(g, e.v);
    if (g.kind === 'track') return '+' + this.fmt(g, e.v);
    return this.fmt(g, e.v);
  }
  blankForm(vis, members) { return { editingId: null, title: '', kind: 'count', unit: 'reps', trackUnit: '', customUnit: '', countUnit: '', start: '', target: '', icon: 'target', color: 'rose', members: members || {}, vis: vis || 'Friends', due: '', remind: 'Weekly', times: 1, planText: '', milestones: [], open: '', addTodo: false, error: '', confirmDelete: false }; }
  blankLog() { return { count: 1, value: '', note: '', photo: null, error: '' }; }
  col(k) { return this.COLORS[k] || this.COLORS.green; }
  icon(k) { return this.ICONS[k] || this.ICONS.target; }
  initials(name) { const s = String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0].toUpperCase()).join(''); return s || 'Me'; }
  meAvatar() { const m = this.state.me; return { initials: this.initials(m.name), bg: '#2B1E24', photo: m.photo || '', hasPhoto: !!m.photo, noPhoto: !m.photo }; }
  friendAvatar(id) { const f = this.FRIENDS[id]; return { initials: f ? f.initials : '?', bg: f ? f.bg : '#55534E', photo: (f && f.photo) || '', hasPhoto: !!(f && f.photo), noPhoto: !(f && f.photo) }; }
  friendFirst(id) { const f = this.FRIENDS[id]; return f ? f.first : 'Someone'; }
  toast(msg) {
    if (this._tt) clearTimeout(this._tt);
    this.setState({ toast: msg });
    this._tt = setTimeout(() => { this._tt = null; if (!this._dead) this.setState({ toast: null }); }, 2600);
  }
  isTime(g) { return g.unit === 'min:sec'; }
  isMoney(g) { return g.unit === '£'; }
  // Converted weights and distances show one decimal, or two when `full`; everything else shows what was typed.
  fmtNum(g, v, full) {
    if (v == null || isNaN(v)) return '-';
    if (this.isMoney(g)) {
      const r = Math.round(v * 100) / 100, neg = r < 0, a = Math.abs(r);
      const parts = (a % 1 ? a.toFixed(2) : String(a)).split('.');
      return (neg ? '-' : '') + '£' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (parts[1] ? '.' + parts[1] : '');
    }
    if (this.isTime(g)) { const t = Math.max(0, Math.round(v)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
    let x = v, dp = 100;
    if (g.unit === 'kg' && this.state.settings.weight === 'lb') { x = v * 2.20462; dp = full ? 100 : 10; }
    if (g.unit === 'km' && this.state.settings.dist === 'mi') { x = v / 1.609344; dp = full ? 100 : 10; }
    return String(Math.round(x * dp) / dp);
  }
  // A number box that wasn't touched keeps its exact saved value instead of the rounded one it shows.
  readNum(g, raw, old) { return old != null && String(raw).trim() === this.fmtNum(g, old, true) ? old : this.parseVal(g, raw); }
  unitLabel(g, v) {
    if (this.isTime(g)) return '';
    if (g.unit === 'kg') return this.state.settings.weight;
    if (g.unit === 'km') return this.state.settings.dist;
    if (this.isMoney(g)) return '';
    const u = g.unit || '';
    if (v === 1 && /ies$/.test(u)) return u.slice(0, -3) + 'y';
    return (v === 1 && /s$/.test(u) && u.length > 2) ? u.slice(0, -1) : u;
  }
  fmt(g, v) { const n = this.fmtNum(g, v); const u = this.unitLabel(g, v); return u ? n + ' ' + u : n; }
  autoTime(raw) {
    const s0 = String(raw == null ? '' : raw);
    const sep = s0.match(/^\s*(\d{1,3})\s*[.,:]\s*(\d{0,2})\s*$/);
    if (sep && /[.,]/.test(s0)) return sep[1] + ':' + sep[2];
    const d = s0.replace(/\D/g, '').replace(/^0+(?=\d{3})/, '').slice(0, 5);
    return d.length <= 2 ? d : d.slice(0, -2) + ':' + d.slice(-2);
  }
  parseVal(g, raw) {
    let s = String(raw == null ? '' : raw).trim();
    if (!this.isTime(g)) s = s.replace(/^£\s*/, '').replace(/\s*(kg|kgs|lb|lbs|km|kms|mi|miles?|reps?|hours?|hrs?|h|times?|£)\.?$/i, '').replace(/\s+/g, '');
    s = this.isMoney(g) ? s.replace(/^£/, '').replace(/,(?=\d{3}\b)/g, '').replace(',', '.') : (/^\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.'));
    if (!s) return NaN;
    if (this.isTime(g)) {
      let m = s.match(/^(\d{1,3}):([0-5]\d)$/);
      if (m) return (+m[1]) * 60 + (+m[2]);
      m = s.match(/^(\d{1,3})(\.\d+)?$/);
      if (m) { const scale = Math.max(g.target || 0, g.start || 0); return scale && scale < 600 && !m[2] ? +m[1] : Math.round(parseFloat(s) * 60); }
      return NaN;
    }
    if (!/^\d+(\.\d+)?$/.test(s)) return NaN;
    let v = parseFloat(s);
    if (g.unit === 'kg' && this.state.settings.weight === 'lb') v = v / 2.20462;
    if (g.unit === 'km' && this.state.settings.dist === 'mi') v = v * 1.609344;
    return v;
  }
  msReached(g, m, st) {
    if (m.v == null) return !!m.done;
    st = st || this.stats(g);
    if (g.kind === 'count') return st.done >= m.v - 1e-9;
    if (g.kind === 'track') return st.total >= m.v - 1e-9;
    if (st.best == null) return false;
    return g.target < g.start ? st.best <= m.v + 1e-6 : st.best >= m.v - 1e-6;
  }
  msLabel(g, m) { return m.v != null ? this.fmt(g, m.v) : m.label; }
  msReachedDate(g, m) {
    if (m.v == null) return m.doneDate || '';
    const sorted = g.entries.slice().sort((a, b) => ((a.date || '') < (b.date || '') ? -1 : 1));
    for (let i = 0; i < sorted.length; i++) { if (this.msReached(g, m, this.stats(Object.assign({}, g, { entries: sorted.slice(0, i + 1) })))) return sorted[i].date || ''; }
    return '';
  }
  nextMilestone(g) { const st = this.stats(g); return (g.milestones || []).find((m) => !this.msReached(g, m, st)) || null; }
  toggleMilestone(goalId, msId) {
    const g0 = this.state.goals.find((x) => x.id === goalId), m0 = g0 && (g0.milestones || []).find((x) => x.id === msId);
    this.setState((s) => ({ goals: s.goals.map((g) => g.id !== goalId ? g : Object.assign({}, g, { milestones: (g.milestones || []).map((m) => m.id === msId && m.v == null ? Object.assign({}, m, { done: !m.done, doneDate: m.done ? '' : this.today() }) : m) })) }));
    if (m0 && !m0.done) this.toast('Milestone reached: ' + m0.label);
  }
  splitForm() {
    const f = this.state.form;
    const unit = f.kind === 'measure' ? (f.unit === 'other' ? f.customUnit.trim() : f.unit) : (f.countUnit.trim() || 'times');
    const proto = { unit, kind: f.kind };
    const a = f.kind === 'count' ? 0 : this.parseVal(proto, f.start), b = f.kind === 'count' ? parseInt(f.target, 10) : this.parseVal(proto, f.target);
    if (isNaN(a) || isNaN(b) || a === b) { this.setForm({ error: 'Add where you are now and a target first', open: 'msSec' }); return; }
    let months = 3;
    const dm = /^(\d{4})-(\d{2})/.exec(f.due || '');
    const ty = +this.today().slice(0, 4), tm = +this.today().slice(5, 7);
    if (dm) months = Math.max(2, Math.min(6, (+dm[1] - ty) * 12 + (+dm[2]) - tm));
    const out = [];
    for (let i = 1; i < months; i++) {
      let v = a + (b - a) * i / months;
      if (this.isTime(proto)) v = Math.round(v / 15) * 15; else if (f.kind === 'count' || unit === 'reps') v = Math.round(v); else v = Math.round(v * 2) / 2;
      const end = new Date(Date.UTC(ty, tm + i, 0));
      out.push({ id: this.newId('m'), raw: this.fmtNum(proto, v), due: this.isoOf(end.getTime()), done: false, doneDate: '' });
    }
    this.setForm({ milestones: out.concat(f.milestones.filter((m) => !/^[\d.,:£]+$/.test(String(m.raw).trim()))), open: 'msSec' });
  }
  stats(g) {
    const vals = g.entries.filter((e) => e.v != null && !isNaN(e.v)).map((e) => e.v);
    if (g.kind === 'track') {
      const total = vals.reduce((a, b) => a + b, 0);
      return { done: total, total, count: g.entries.length, pct: 0, reached: false, best: null };
    }
    if (g.kind === 'count') {
      const done = vals.reduce((a, b) => a + b, 0);
      return { done, pct: g.target > 0 ? Math.min(1, done / g.target) : 0, reached: done >= g.target, best: null };
    }
    const lower = g.target < g.start;
    const best = vals.length ? (lower ? Math.min(...vals) : Math.max(...vals)) : null;
    const reached = best != null && (lower ? best <= g.target + 1e-6 : best >= g.target - 1e-6);
    const span = g.start - g.target;
    let pct = best == null || span === 0 ? 0 : (g.start - best) / span;
    pct = reached ? 1 : Math.max(0, Math.min(0.99, pct));
    return { best, pct, reached, lower, done: 0 };
  }
  daysLeft(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return null;
    return Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - this.tsOf(this.today())) / 86400000);
  }
  dueText(iso) {
    const n = this.daysLeft(iso);
    if (n == null) return '';
    if (n < 0) return 'Past due';
    if (n === 0) return 'Due today';
    return n === 1 ? '1 day left' : n + ' days left';
  }
  dateText(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return 'No deadline';
    return (+m[3]) + ' ' + this.MONTHS[+m[2] - 1] + ' ' + m[1];
  }
  withText(g) {
    const names = (g.members || []).map((id) => this.friendFirst(id));
    if (!names.length) return '';
    if (names.length === 1) return 'With ' + names[0];
    return 'With ' + names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  }
  visText(v) { return v === 'Only me' ? 'Only you' : (v === 'Members' ? 'Members' : 'Friends'); }
  isoOf(t) { return new Date(t).toISOString().slice(0, 10); }
  tsOf(v) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; }
  // Weeks always start on Monday.
  weekStartTs(t) { return t - (new Date(t).getUTCDay() + 6) % 7 * 86400000; }
  streakOf(dates, cad, fill) {
    const DAY = 86400000, T = this.tsOf(this.today());
    const start = (t) => { if (cad === 'Daily') return t; if (cad === 'Monthly') { const d = new Date(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1); } return this.weekStartTs(t); };
    const prev = (p) => { if (cad === 'Daily') return p - DAY; if (cad === 'Weekly') return p - 7 * DAY; const d = new Date(p); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1); };
    const set = new Set(dates.map((x) => this.tsOf(x)).filter((x) => !isNaN(x) && x <= T).map(start));
    const gap = new Set((fill || []).map((x) => this.tsOf(x)).filter((x) => !isNaN(x)).map(start));
    let p = start(T), n = 0;
    if (!set.has(p) && !gap.has(p)) p = prev(p);
    while (set.has(p) || gap.has(p)) { if (set.has(p)) n++; p = prev(p); }
    return n;
  }
  isPaused(g) { return !!(g && g.pause && (!g.pause.until || g.pause.until >= this.today())); }
  pausedText(g) { return g.pause && g.pause.until ? 'Paused until ' + this.shortDate(g.pause.until) : 'Paused'; }
  pauseFill(g) {
    const ranges = (g.pauses || []).concat(g.pause ? [{ from: g.pause.from, to: this.isPaused(g) ? this.today() : g.pause.until }] : []), out = [];
    ranges.forEach((r) => { for (let t = this.tsOf(r.from); t <= this.tsOf(r.to || this.today()); t += 86400000) out.push(this.isoOf(t)); });
    return out;
  }
  notifVisible(n) { const st = this.state.settings; return n.cat === 'self' || st[n.cat] !== false; }
  openNotif(id) {
    const n = this.state.notifs.find((x) => x.id === id); if (!n) return;
    this.setState((s) => ({ notifs: s.notifs.map((x) => x.id === id ? Object.assign({}, x, { unread: false }) : x) }));
    const to = n.to || {}, s = this.state;
    if (to.t === 'challenge' && s.challenges.some((c) => c.id === to.id)) this.go('challenge', to.id);
    else if (to.t === 'detail' && s.goals.some((g) => g.id === to.id)) this.go('detail', to.id);
    else if (to.t === 'invite' && s.invites.some((v) => v.id === to.id)) this.setState((st) => ({ stack: st.stack.concat([{ s: 'invite', id: to.id }]), inviteStart: '', inviteError: '' }));
    else if (to.t === 'badge') this.openBadge(to.id, to.who);
    else if (to.t === 'post' && s.posts.some((p) => p.id === to.id)) this.setState({ stack: [{ s: 'feed' }], sheet: { type: 'comments', postId: to.id }, comment: '' });
    else if (to.t === 'todo') this.tab('todo');
    else if (to.t === 'invite') this.toast('That invite has already been answered');
    else this.tab('feed');
  }
  orderedActive(goals) { const a = goals.filter((g) => g.status !== 'completed'); return a.filter((g) => !this.isPaused(g)).concat(a.filter((g) => this.isPaused(g))); }
  moveGoal(id, dir) {
    this.setState((s) => {
      const me = s.goals.find((g) => g.id === id), act = this.orderedActive(s.goals).filter((g) => this.isPaused(g) === this.isPaused(me)), i = act.findIndex((g) => g.id === id), j = i + dir;
      if (i < 0 || j < 0 || j >= act.length) return {};
      const a = s.goals.indexOf(act[i]), b = s.goals.indexOf(act[j]), goals = s.goals.slice();
      goals[a] = act[j]; goals[b] = act[i];
      return { goals };
    });
  }
  pauseGoal(goalId, opt) {
    const add = { '1w': 7, '2w': 14, '1m': 30 }[opt];
    const until = add ? this.isoOf(this.tsOf(this.today()) + (add - 1) * 86400000) : null;
    this.setState((s) => ({ goals: s.goals.map((g) => g.id === goalId ? Object.assign({}, g, { pause: { from: this.today(), until } }) : g), sheet: null, stack: s.stack.length > 1 && s.stack[s.stack.length - 1].s === 'new' ? s.stack.slice(0, -1) : s.stack, form: s.stack[s.stack.length - 1].s === 'new' ? this.blankForm(s.settings.goalsVis, {}) : s.form }));
    this.toast(until ? 'Paused until ' + this.shortDate(until) : 'Goal paused');
  }
  resumeGoal(goalId) {
    this.setState((s) => ({ goals: s.goals.map((g) => { if (g.id !== goalId || !g.pause) return g;
      const to = g.pause.until && g.pause.until < this.today() ? g.pause.until : this.isoOf(this.tsOf(this.today()) - 86400000);
      const pauses = (g.pauses || []).concat(to >= g.pause.from ? [{ from: g.pause.from, to }] : []);
      return Object.assign({}, g, { pause: null, pauses }); }) }));
    this.toast('Welcome back! Goal resumed');
  }
  activity(g) {
    const cad = g.remind && g.remind !== 'Off' ? g.remind : 'Weekly';
    const n = this.streakOf(g.entries.map((e) => e.date), cad, this.pauseFill(g));
    const unit = cad === 'Daily' ? 'day' : (cad === 'Weekly' ? 'week' : 'month');
    return { total: g.entries.length, month: g.entries.filter((e) => (e.date || '').startsWith(this.today().slice(0, 7))).length, streak: n, streakText: n + ' ' + unit + (n === 1 ? '' : 's') };
  }
  entriesText(n) { return n === 1 ? '1 entry' : n + ' entries'; }
  statusText(g, st) {
    if (g.kind === 'track') return st.count ? (g.unit ? this.fmt(g, st.total) + ' so far · ' : '') + this.entriesText(st.count) : 'Nothing logged yet';
    if (g.kind === 'count') return st.done + ' of ' + g.target + ' ' + this.unitLabel(g, g.target);
    return st.best != null ? 'Best ' + this.fmt(g, st.best) + ' · goal ' + this.fmt(g, g.target) : 'Goal ' + this.fmt(g, g.target);
  }
  canPost(g) { return g.vis === 'Friends' || (g.vis === 'Members' && g.members.length > 0); }
  readPhoto(e, cb) {
    const input = e && e.target;
    const file = input && input.files && input.files[0];
    if (!file) return;
    try { input.value = ''; } catch (x) { /* some browsers refuse */ }
    if (!/^image\//.test(file.type || '')) { this.toast('Choose an image file'); return; }
    if (file.size > 30 * 1024 * 1024) { this.toast('Choose a photo under 30 MB'); return; }
    const reader = new FileReader();
    reader.onerror = () => this.toast('Couldn’t read that photo');
    reader.onload = () => {
      const src = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        try {
          const max = 1200, sc = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * sc)); c.height = Math.max(1, Math.round(img.height * sc));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          c.toBlob((b) => this.uploadPhoto(b, cb), 'image/jpeg', 0.85);
        } catch (x) { this.toast('Couldn’t open that photo'); }
      };
      img.onerror = () => { this.toast('Couldn’t open that photo'); };
      img.src = src;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- navigation ---------- */
  go(s, id) { this.setState((st) => ({ stack: st.stack.concat([{ s, id }]), historyLimit: 10, goalPhotos: 6, feedLimit: 30, postDel: null, sheet: null, chDay: null, reactFor: null })); if (s === 'challenge') this.checkHalfway(id); }
  back() { this.setState((st) => ({ stack: st.stack.length > 1 ? st.stack.slice(0, -1) : st.stack, sheet: null, inviteError: '' })); }
  tab(s) { this.setState({ stack: [{ s }], sheet: null, historyLimit: 10, goalPhotos: 6, feedLimit: 30, postDel: null, reactFor: null, reordering: false }); }
  // Removes the post for everyone; the progress, badge or goal behind it stays.
  deletePost(id) {
    if (!this.sureDelete(id)) return;
    this.setState((st) => ({ postDel: null, posts: st.posts.filter((p) => !(p.id === id && p.who === 'me')) }));
    this.toast('Post deleted');
  }
  deleteComment(postId, id) {
    if (!this.sureDelete(id)) return;
    this.setState((st) => ({ postDel: null, posts: st.posts.map((p) => p.id === postId ? Object.assign({}, p, { comments: p.comments.filter((c) => c.id !== id) }) : p) }));
  }
  // First tap asks, second tap within 5 seconds means yes.
  sureDelete(id) {
    clearTimeout(this.postDelTimer);
    if (this.state.postDel === id) return true;
    this.setState({ postDel: id });
    this.postDelTimer = setTimeout(() => { if (this.state.postDel === id) this.setState({ postDel: null }); }, 5000);
    return false;
  }
  // Comments open at the newest one, and follow new ones unless you've scrolled up to read.
  followComments(el, list) {
    const last = list.length ? list[list.length - 1] : null, key = last ? last.id : '';
    if (el._last === key) return;
    const first = el._last === undefined, added = list.length > (el._count || 0);
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 160;
    el._last = key; el._count = list.length;
    if (first || (added && (near || last.who === 'me'))) requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; });
  }
  closeSheet() { this.setState({ sheet: null, log: this.blankLog(), comment: '', entryForm: { count: 1, value: '', note: '', photo: null, error: '', confirmDelete: false } }); }

  openNew(friendId) {
    const members = {}; if (friendId) members[friendId] = true;
    this.setState((st) => ({ form: this.blankForm(st.settings.goalsVis, members), stack: st.stack.concat([{ s: 'new' }]), sheet: null }));
  }
  openEdit(goalId) {
    const g = this.state.goals.find((x) => x.id === goalId);
    if (!g) return;
    const known = ['min:sec', 'reps', 'kg', 'km'];
    const form = {
      editingId: g.id, groupId: g.groupId, title: g.title, kind: g.kind,
      unit: g.kind === 'measure' ? (known.includes(g.unit) ? g.unit : 'other') : 'reps',
      trackUnit: g.kind === 'track' ? (['', '£', 'hours'].includes(g.unit) ? g.unit : 'other') : '',
      customUnit: (g.kind === 'measure' && !known.includes(g.unit)) || (g.kind === 'track' && !['', '£', 'hours'].includes(g.unit)) ? g.unit : '',
      countUnit: g.kind === 'count' ? g.unit : '',
      start: g.kind === 'measure' ? this.fmtNum(g, g.start, true) : '',
      target: g.kind === 'count' ? String(g.target) : (g.kind === 'track' ? '' : this.fmtNum(g, g.target, true)),
      icon: g.icon, color: g.color, members: {}, vis: g.vis, due: g.due || '', remind: g.remind || 'Weekly', times: g.times || 1, planText: g.planText || '', open: '',
      milestones: (g.milestones || []).map((m) => ({ id: m.id, raw: m.v != null ? this.fmtNum(g, m.v, true) : m.label, due: m.due || '', done: !!m.done, doneDate: m.doneDate || '' })), addTodo: false, error: '', confirmDelete: false
    };
    this.setState((st) => ({ form, stack: st.stack.concat([{ s: 'new' }]) }));
  }
  applyTemplate(id) {
    const t = this.TEMPLATES.find((x) => x.id === id); if (!t) return;
    const f = this.state.form;
    this.setState({ form: Object.assign({}, f, { template: id, title: t.title, kind: t.kind, unit: t.unit || 'reps', customUnit: t.customUnit || '', countUnit: t.countUnit || '', trackUnit: t.trackUnit || '',
      start: t.start || '', target: t.target || '', icon: t.icon, color: t.color, remind: t.remind, times: t.times, planText: t.planText, due: t.due,
      milestones: t.milestones.map((m) => Object.assign({}, m)), open: t.kind === 'measure' && !t.start ? '' : 'msSec', error: '' }) });
    this.toast(t.kind === 'measure' && !t.start ? 'Add where you are now, then tweak anything' : 'Template added. Tweak anything you like');
  }
  setForm(patch) { this.setState((st) => ({ form: Object.assign({}, st.form, { error: '', confirmDelete: false }, patch) })); }

  saveForm() {
    const st = this.state; let f = st.form;
    const fail = (msg) => this.setState((s) => ({ form: Object.assign({}, s.form, { error: msg }) }));
    const title = f.title.trim();
    if (!title) return fail('Give your goal a name');
    let spec;
    if (f.kind === 'count') {
      const tm = String(f.target).trim().match(/^(\d+)\s*([a-zA-Z][\w\s]*)?$/);
      const t = tm ? tm[1] : String(f.target).trim();
      if (tm && tm[2] && !f.countUnit.trim()) f = Object.assign({}, f, { countUnit: tm[2].trim() });
      if (!/^\d+$/.test(t) || +t < 1) return fail('Target must be a whole number');
      if (+t > 100000) return fail('That target is too big');
      spec = { kind: 'count', unit: f.countUnit.trim() || 'times', start: 0, target: +t };
    } else if (f.kind === 'track') {
      const unit = f.trackUnit === 'other' ? f.customUnit.trim() : f.trackUnit;
      if (f.trackUnit === 'other' && !unit) return fail('Add a unit, or pick Nothing');
      spec = { kind: 'track', unit, start: 0, target: 0 };
    } else {
      const unit = f.unit === 'other' ? f.customUnit.trim() : f.unit;
      if (!unit) return fail('Add a unit');
      const proto = { unit };
      const was = st.goals.find((g) => g.id === f.editingId && g.unit === unit) || {};
      const a = this.readNum(proto, f.start, was.start), b = this.readNum(proto, f.target, was.target);
      if (isNaN(a)) return fail(unit === 'min:sec' ? 'Enter where you are now, like 34:40' : 'Enter where you are now');
      if (isNaN(b)) return fail(unit === 'min:sec' ? 'Enter a target time, like 30:00' : 'Enter a target');
      if (Math.abs(a - b) < 1e-9) return fail('Target must be different from now');
      spec = { kind: 'measure', unit, start: a, target: b };
    }
    if (f.due && this.daysLeft(f.due) == null) return fail('Check the date');
    { const eg0 = f.editingId ? st.goals.find((g) => g.id === f.editingId) : null; if (f.due && f.due < this.today() && (!eg0 || eg0.due !== f.due)) return fail('Pick a finish date from today'); }
    const picked = Object.keys(f.members).filter((k) => f.members[k]);
    const eg = f.editingId ? st.goals.find((g) => g.id === f.editingId) : null;
    const hasPeople = picked.length > 0 || (!!eg && (eg.members.length + (eg.invited || []).length) > 0);
    const protoG = { unit: spec.unit, kind: spec.kind };
    const milestones = [];
    for (const m of f.milestones) {
      const raw = String(m.raw || '').trim();
      if (!raw) continue;
      if (m.due && this.daysLeft(m.due) == null) return fail('Check the milestone dates');
      const v = spec.kind === 'track' && !spec.unit ? NaN : this.readNum(protoG, raw, eg && eg.unit === spec.unit ? ((eg.milestones || []).find((x) => x.id === m.id) || {}).v : null);
      if (!isNaN(v)) {
        if (spec.kind === 'measure') { const lo = Math.min(spec.start, spec.target), hi = Math.max(spec.start, spec.target); if (!(v > lo && v < hi)) return fail('Number milestones need to sit between ' + this.fmt(protoG, spec.start) + ' and ' + this.fmt(protoG, spec.target)); }
        if (spec.kind === 'count' && !(v > 0 && v < spec.target)) return fail('Number milestones need to be less than your target of ' + spec.target);
        if (spec.kind === 'track' && !(v > 0)) return fail('Milestones need to be more than 0');
      }
      if (m.due && f.due && m.due > f.due) return fail('A milestone is after your finish date');
      milestones.push(isNaN(v) ? { id: m.id || this.newId('m'), label: raw, v: null, due: m.due || '', done: !!m.done, doneDate: m.doneDate || '' } : { id: m.id || this.newId('m'), label: '', v, due: m.due || '', done: false, doneDate: '' });
    }
    milestones.sort((a, b) => (a.due || '9999') < (b.due || '9999') ? -1 : ((a.due || '9999') > (b.due || '9999') ? 1 : 0));
    const common = { title, icon: f.icon, color: f.color, vis: hasPeople && f.vis === 'Only me' ? 'Members' : f.vis, due: f.due, remind: f.remind,
      times: f.remind === 'Weekly' || f.remind === 'Monthly' ? Math.max(1, f.times || 1) : 1, planText: f.remind === 'Off' ? '' : f.planText.trim(), milestones };

    if (f.editingId) {
      const exists = st.goals.some((g) => g.id === f.editingId);
      if (!exists) { this.tab('goals'); return; }
      this.setState((s) => ({
        goals: s.goals.map((g) => {
          if (g.id !== f.editingId) return g;
          const invited = Array.from(new Set((g.invited || []).concat(picked.filter((p) => !g.members.includes(p)))));
          return Object.assign({}, g, common, { unit: spec.unit, start: spec.start, target: spec.target, invited });
        }),
        stack: s.stack.slice(0, -1),
        form: this.blankForm(s.settings.goalsVis, {})
      }));
      const g2 = Object.assign({}, eg, common, { unit: spec.unit, start: spec.start, target: spec.target }), before = this.stats(eg), after = this.stats(g2);
      if (g2 && g2.kind !== 'track' && !before.reached && after.reached && g2.status !== 'completed') { this.celebrate({ kind: 'goal', goalId: g2.id, posted: false, ask: true }); return; }
      this.toast(picked.length ? 'Saved · invites sent' : (g2 && g2.kind !== 'track' && before.reached && !after.reached ? 'Saved · new target set, keep going!' : 'Changes saved · progress kept'));
      return;
    }
    const id = this.newId('g');
    const goal = Object.assign({ id, groupId: id, createdOn: this.today(), status: 'active', entries: [], members: [], invited: picked, memberProg: {} }, spec, common);
    const gpost = common.vis === 'Only me' ? null : { id: this.newId('p'), who: 'me', goalId: id, goalTitle: title, icon: f.icon, color: f.color, text: 'started a new goal', stat: spec.kind === 'track' ? null : this.fmt(goal, spec.target), statLabel: spec.kind === 'track' ? '' : (spec.kind === 'count' ? 'target' : 'goal') + (f.due ? ' · by ' + this.shortDate(f.due) : ''), at: Date.now(), cheers: 0, cheered: false, comments: [] };
    this.setState((s) => ({
      posts: gpost ? [gpost].concat(s.posts) : s.posts,
      goals: s.goals.concat([goal]), created: Object.assign({}, s.created, { goals: s.created.goals + 1 }),
      stack: s.stack.slice(0, -1).concat([{ s: 'detail', id }]),
      form: this.blankForm(s.settings.goalsVis, {}),
      goalFilter: 'Active'
    }));
    this.toast(picked.length ? 'Goal created · invites sent' : 'Goal created');
  }
  deleteGoal() {
    const f = this.state.form;
    if (!f.confirmDelete) { this.setState((s) => ({ form: Object.assign({}, s.form, { confirmDelete: true, error: '' }) })); return; }
    const id = f.editingId;
    this.setState((s) => ({
      goals: s.goals.filter((g) => g.id !== id),
      tasks: s.tasks.map((t) => t.goalId === id ? Object.assign({}, t, { goalId: null }) : t),
      posts: s.posts.map((p) => p.goalId === id && p.who === 'me' ? Object.assign({}, p, { goalId: null }) : p),
      stack: [{ s: 'goals' }], form: this.blankForm(s.settings.goalsVis, {}), sheet: null
    }));
    this.toast('Goal deleted');
  }

  /* ---------- logging ---------- */
  openLog(goalId, date) { this.setState({ sheet: { type: 'log', goalId, date: date || this.today() }, log: this.blankLog() }); }
  quickAdd(goalId) {
    const g = this.state.goals.find((x) => x.id === goalId);
    if (!g) return;
    this.addEntry(g, { v: 1, date: this.today(), note: '', photo: null }, false);
  }
  // Remembers the days something was logged early or late, for the Early bird and Night owl badges.
  clockIn(counters) {
    const h = new Date().getHours(), key = h >= 22 || h < 4 ? 'late' : h < 8 ? 'early' : null, days = key && (counters[key] || []);
    return !key || days.includes(this.today()) ? counters : Object.assign({}, counters, { [key]: days.concat([this.today()]) });
  }
  addEntry(g, entry0, fromSheet) {
    const entry = Object.assign({ id: this.newId('e'), date: this.today() }, entry0);
    entry.d = this.labelFromIso(entry.date);
    const insertAt = (list) => { const i = list.findIndex((x) => (x.date || '') > entry.date); return i < 0 ? list.concat([entry]) : list.slice(0, i).concat([entry], list.slice(i)); };
    const before = this.stats(g);
    const g2 = Object.assign({}, g, { entries: insertAt(g.entries) });
    const after = this.stats(g2);
    const justReached = after.reached && !before.reached;
    const newBest = g.kind === 'measure' && entry.v != null && after.best !== before.best && before.best != null;
    let msg = entry.v == null && !entry.photo && !entry.note ? 'Checked in' : (fromSheet || g.kind === 'track' ? 'Saved' : '+' + entry.v + ' ' + this.unitLabel(g, entry.v));
    if (newBest) msg = 'New best: ' + this.fmt(g, after.best);
    const stB = before, stA = after;
    const hitMs = (g.milestones || []).filter((m) => m.v != null && !this.msReached(g, m, stB) && this.msReached(g2, m, stA));
    if (hitMs.length && !justReached) msg = 'Milestone reached: ' + this.msLabel(g, hitMs[hitMs.length - 1]);
    if (justReached) msg = 'Goal reached. Well done!';
    let post = null;
    if (this.canPost(g) && (justReached || hitMs.length || entry.photo)) {
      const photosOk = this.state.settings.photosVis === 'Friends' || (this.state.settings.photosVis === 'Members' && g.members.length > 0);
      const photo = photosOk ? entry.photo : null;
      let text = 'logged progress', stat = null, statLabel = '';
      if (entry.v != null) {
        if (g.kind === 'count') { text = 'logged ' + entry.v + ' ' + this.unitLabel(g, entry.v); stat = after.done + ' / ' + g.target; statLabel = this.unitLabel(g, g.target); }
        else if (g.kind === 'track') { text = 'logged ' + this.fmt(g, entry.v); stat = this.fmt(g, after.total); statLabel = 'total so far'; }
        else { text = newBest ? 'set a new best' : 'logged a result'; stat = this.fmt(g, entry.v); statLabel = 'Goal ' + this.fmt(g, g.target); }
      } else if (photo) { text = 'added a photo'; }
      else if (entry.note) { text = 'added an update'; }
      if (photo && !newBest) text = 'added a photo';
      if (hitMs.length && !justReached) { text = 'hit a milestone'; stat = this.msLabel(g, hitMs[hitMs.length - 1]); statLabel = 'Goal ' + this.fmt(g, g.target); }
      if (justReached) text = 'reached a goal';
      if (!photo && !justReached && !hitMs.length) post = null;
      else post = { id: this.newId('p'), entryId: entry.id, who: 'me', goalId: g.id, goalTitle: g.title, icon: g.icon, color: g.color, text, stat, statLabel: justReached ? g.title : statLabel, achievement: justReached, photo, note: entry.note, at: Date.now(), cheers: 0, cheered: false, comments: [] };
    }
    this.setState((s) => ({
      goals: s.goals.map((x) => x.id === g.id ? Object.assign({}, x, { entries: insertAt(x.entries) }) : x),
      counters: this.clockIn(s.counters),
      posts: post ? [post].concat(s.posts) : s.posts,
      sheet: fromSheet ? null : s.sheet,
      log: fromSheet ? this.blankLog() : s.log
    }));
    const kind = this.milestone(before, after);
    if (kind) this.celebrate({ kind, goalId: g.id, posted: !!post, ask: kind === 'goal' });
    else this.toast(msg);
  }
  saveLog() {
    const s = this.state;
    const g = s.sheet && s.goals.find((x) => x.id === s.sheet.goalId);
    if (!g) { this.closeSheet(); return; }
    const L = s.log;
    const fail = (m) => this.setState((st) => ({ log: Object.assign({}, st.log, { error: m }) }));
    let v = null;
    if (g.kind === 'count') { v = L.count > 0 ? L.count : null; }
    else if (g.kind === 'track' && !g.unit) { v = null; }
    else if (String(L.value).trim()) {
      v = this.parseVal(g, L.value);
      if (isNaN(v)) return fail(this.isTime(g) ? 'Use a time like 31:40' : 'Enter a number');
    }
    if (v != null && g.kind === 'track' && L.confirm !== v) {
      const prev = g.entries.filter((e) => e.v != null).map((e) => e.v), mx = prev.length ? Math.max(...prev) : 0;
      if (mx > 0 && v >= 100 && v > mx * 10) return this.setState((st) => ({ log: Object.assign({}, st.log, { confirm: v, error: this.fmt(g, v) + ' is a lot more than usual (your biggest so far is ' + this.fmt(g, mx) + '). Tap Save again if that’s right.' }) }));
    }
    if (v != null && g.kind === 'measure' && L.confirm !== v) {
      const st0 = this.stats(g), best = st0.best;
      const lower = g.target < g.start;
      const ref = best != null ? best : g.start;
      const big = ref > 0 && (lower ? v < ref * 0.75 : v > ref * 1.5 + (g.unit === 'reps' ? 3 : 0));
      if (big) return this.setState((st) => ({ log: Object.assign({}, st.log, { confirm: v, error: this.fmt(g, v) + ' is a big jump from ' + (best != null ? 'your best (' + this.fmt(g, best) + ')' : 'where you started (' + this.fmt(g, g.start) + ')') + '. Tap Save again if that’s right.' }) }));
    }
    this.addEntry(g, { v, date: s.sheet.date || this.today(), note: L.note.trim(), photo: L.photo }, true);
  }

  openEntry(goalId, entryId) {
    const g = this.state.goals.find((x) => x.id === goalId);
    const e = g && g.entries.find((x) => x.id === entryId);
    if (!e) return;
    const value = e.v == null ? '' : (g.kind === 'count' ? '' : this.fmtNum(g, e.v, true));
    this.setState({ sheet: { type: 'entry', goalId, entryId }, entryForm: { count: g.kind === 'count' ? (e.v || 0) : 1, value, note: e.note || '', photo: e.photo || null, date: e.date || this.today(), error: '', confirmDelete: false } });
  }
  saveEntry() {
    const s = this.state, sh = s.sheet;
    const g = sh && s.goals.find((x) => x.id === sh.goalId);
    const e = g && g.entries.find((x) => x.id === sh.entryId);
    if (!e) { this.closeSheet(); return; }
    const F = s.entryForm;
    const fail = (m) => this.setState((st) => ({ entryForm: Object.assign({}, st.entryForm, { error: m }) }));
    let v = null;
    if (g.kind === 'count') v = F.count > 0 ? F.count : null;
    else if (g.kind === 'track' && !g.unit) v = null;
    else if (String(F.value).trim()) { v = this.readNum(g, F.value, e.v); if (isNaN(v)) return fail(this.isTime(g) ? 'Use a time like 31:40' : 'Enter a number'); }
    const before = this.stats(g);
    const newDate = F.date || e.date;
    const e2 = Object.assign({}, e, { v, note: F.note.trim(), photo: F.photo }, newDate !== e.date ? { date: newDate, d: this.labelFromIso(newDate) } : {});
    const resort = (list) => list.map((x) => x.id === e.id ? e2 : x).sort((a, b) => ((a.date || '') < (b.date || '') ? -1 : ((a.date || '') > (b.date || '') ? 1 : 0)));
    const g2 = Object.assign({}, g, { entries: resort(g.entries) });
    const after = this.stats(g2);
    this.setState((st) => ({
      goals: st.goals.map((x) => x.id === g.id ? g2 : x),
      posts: st.posts.map((p) => p.entryId === e.id ? Object.assign({}, p, { note: e2.note, photo: p.photo && !e2.photo ? null : (p.photo ? e2.photo : p.photo),
        stat: g.kind === 'measure' && v != null ? this.fmt(g, v) : (g.kind === 'track' && v != null ? this.fmt(g, after.total) : (g.kind === 'count' ? after.done + ' / ' + g.target : p.stat)) }) : p),
      sheet: null
    }));
    const kind = this.milestone(before, after);
    if (kind) this.celebrate({ kind, goalId: g.id, posted: false, ask: kind === 'goal' });
    else if (before.reached && !after.reached) this.askUndo(g.id);
    else this.toast('Entry updated');
  }
  deleteEntry() {
    const s = this.state, sh = s.sheet, F = s.entryForm;
    if (!F.confirmDelete) { this.setState((st) => ({ entryForm: Object.assign({}, st.entryForm, { confirmDelete: true, error: '' }) })); return; }
    const g = sh && s.goals.find((x) => x.id === sh.goalId);
    const e = g && g.entries.find((x) => x.id === sh.entryId);
    if (!e) { this.closeSheet(); return; }
    this.setState((st) => ({
      goals: st.goals.map((x) => x.id === g.id ? Object.assign({}, x, { entries: x.entries.filter((y) => y.id !== e.id) }) : x),
      posts: st.posts.filter((p) => p.entryId !== e.id),
      tasks: e.fromTask ? st.tasks.map((t) => t.id === e.fromTask ? Object.assign({}, t, { done: false }) : t) : st.tasks,
      sheet: null
    }));
    const g2 = Object.assign({}, g, { entries: g.entries.filter((y) => y.id !== e.id) });
    if (this.stats(g).reached && !this.stats(g2).reached) this.askUndo(g.id);
    else this.toast('Entry deleted');
  }

  setStatus(goalId, status) { this.setState((st) => ({ goals: st.goals.map((g) => g.id === goalId ? Object.assign({}, g, { status }) : g) })); }
  keepTracking(goalId) { this.setState({ celebrate: null }); this.setStatus(goalId, 'active'); this.toast('Still tracking. Keep it up'); }
  moveToCompleted(goalId) { this.setState({ celebrate: null }); this.setStatus(goalId, 'completed'); this.toast('Moved to completed'); }
  reopen(goalId) { this.setStatus(goalId, 'active'); this.toast('Goal is active again'); }
  askUndo(goalId) { this.setState({ sheet: { type: 'undo', goalId } }); }
  bringBack(goalId) {
    this.setState((st) => ({
      goals: st.goals.map((g) => g.id === goalId ? Object.assign({}, g, { status: 'active' }) : g),
      posts: st.posts.filter((p) => !(p.who === 'me' && p.goalId === goalId && p.achievement)),
      sheet: null
    }));
    this.toast('Goal brought back');
  }
  keepCompleted(goalId) { this.setState({ sheet: null }); this.setStatus(goalId, 'completed'); this.toast('Kept as completed'); }

  /* ---------- challenges ---------- */
  blankCForm(vis) { return { title: '', icon: 'flame', color: 'red', days: '30', start: this.today(), items: [{ id: 'i1', title: '', cadence: 'Daily' }], mode: 'tasks', what: '', unit: '', competitive: false, proof: false, members: {}, vis: vis || 'Friends', error: '', template: 'blank' }; }
  chTemplates() {
    return {
      steps: { label: 'Step count', title: 'Step challenge', icon: 'shoe', color: 'teal', days: '30', mode: 'total', unit: 'steps', proof: false, competitive: true, items: [] },
      gym: { label: 'Gym visits', title: 'Gym challenge', icon: 'lift', color: 'indigo', days: '90', mode: 'count', what: 'Gym session', proof: false, competitive: true, items: [] },
      hard: { label: '75 Hard', title: '75 Hard', icon: 'flame', color: 'red', days: '75', proof: true, competitive: true,
        items: ['Workout, 45 minutes', 'Outdoor workout, 45 minutes', 'Drink 3 litres of water', 'Read 10 pages', 'Follow your diet, no alcohol', 'Progress photo'].map((t) => ({ title: t, cadence: 'Daily' })) },
      soft: { label: '75 Soft', title: '75 Soft', icon: 'leaf', color: 'green', days: '75', proof: false, competitive: false,
        items: ['Exercise 45 minutes, one easy day a week', 'Eat well, only drink alcohol socially', 'Drink 3 litres of water', 'Read 10 pages'].map((t) => ({ title: t, cadence: 'Daily' })) },
      reset: { label: '30-day reset', title: '30-day reset', icon: 'sun', color: 'teal', days: '30', proof: false, competitive: false,
        items: [{ title: '10,000 steps', cadence: 'Daily' }, { title: 'Stretch for 10 minutes', cadence: 'Daily' }, { title: 'In bed by 11pm', cadence: 'Daily' }, { title: 'Cook something new', cadence: 'Weekly' }] },
      blank: { label: 'Start blank', title: '', icon: 'flame', color: 'red', days: '30', proof: false, competitive: false, items: [{ title: '', cadence: 'Daily' }] }
    };
  }
  setCForm(patch) { this.setState((st) => ({ cform: Object.assign({}, st.cform, { error: '' }, patch) })); }
  openEditChallenge(cid) {
    const c = this.state.challenges.find((x) => x.id === cid);
    if (!c || c.createdBy !== 'me') return;
    const cform = { editingId: c.id, title: c.title, icon: c.icon, color: c.color, days: String(c.days), start: c.start, items: c.items.map((it) => ({ id: it.id, title: it.title, cadence: it.cadence })),
      mode: this.chMode(c), what: this.chMode(c) === 'count' ? c.items[0].title : '', unit: c.unit || '', competitive: c.competitive, proof: c.proof, members: {}, vis: c.vis, error: '', template: '', confirmDelete: false };
    this.setState((st) => ({ cform, stack: st.stack.concat([{ s: 'newChallenge' }]), sheet: null }));
  }
  openNewChallenge() { this.setState((st) => ({ cform: this.blankCForm(st.settings.goalsVis), stack: st.stack.concat([{ s: 'newChallenge' }]), sheet: null })); }
  saveChallenge() {
    const f = this.state.cform;
    const fail = (m) => this.setState((st) => ({ cform: Object.assign({}, st.cform, { error: m }) }));
    const title = f.title.trim();
    if (!title) return fail('Give your challenge a name');
    const mode = f.mode || 'tasks', single = mode !== 'tasks', unit = mode === 'total' ? f.unit.trim() : '', what = (mode === 'total' ? f.unit : f.what || '').trim();
    if (single && !what) return fail(mode === 'total' ? 'Say what you’re adding up, like steps' : 'Say what counts, like gym session');
    const list = single ? [{ id: f.editingId ? f.items[0].id : 'it1', title: what, cadence: 'Daily' }] : f.items;
    const items = list.map((it) => ({ title: it.title.trim(), cadence: it.cadence })).filter((it) => it.title);
    if (!items.length) return fail('Add at least one task');
    const days = String(f.days).trim();
    if (!/^\d+$/.test(days) || +days < 1 || +days > 365) return fail('Length must be 1 to 365 days');
    const ec = f.editingId ? this.state.challenges.find((x) => x.id === f.editingId) : null;
    if (f.editingId && !ec) { this.tab('goals'); return; }
    const started = ec && this.chInfo(ec).started;
    if (!started && (isNaN(this.tsOf(f.start)) || f.start < this.today())) return fail('Pick a start date from today');
    if (started && +days < this.chInfo(ec).elapsed) return fail('It’s already on day ' + this.chInfo(ec).elapsed + ', so it can’t be shorter than that');
    const picked = Object.keys(f.members).filter((k) => f.members[k]);
    if (ec) {
      const keep = list.filter((it) => it.title.trim());
      const ids = keep.map((it) => it.id);
      const newItems = keep.map((it, i) => ({ id: ec.items.some((x) => x.id === it.id) ? it.id : this.newId('it'), title: it.title.trim(), cadence: it.cadence }));
      const invited = Array.from(new Set((ec.invited || []).concat(picked.filter((p) => !ec.members.includes(p)))));
      const vis = (ec.members.length || invited.length) && f.vis === 'Only me' ? 'Members' : f.vis;
      const removed = ec.items.filter((x) => !ids.includes(x.id)).length;
      this.setState((st) => ({ challenges: st.challenges.map((x) => x.id !== ec.id ? x : Object.assign({}, x, { title, icon: f.icon, color: f.color, days: +days, start: started ? x.start : f.start,
          mode, unit, competitive: started ? x.competitive : single || f.competitive, proof: f.proof, vis, invited, items: newItems, logs: x.logs.filter((l) => newItems.some((it) => it.id === l.itemId)) })),
        stack: st.stack.slice(0, -1), cform: this.blankCForm(st.settings.goalsVis) }));
      this.toast(picked.length ? 'Saved · invites sent' : (removed ? 'Saved · removed ' + removed + (removed === 1 ? ' task' : ' tasks') : 'Changes saved'));
      return;
    }
    const id = this.newId('c');
    const vis = picked.length && f.vis === 'Only me' ? 'Members' : f.vis;
    const ch = { id, title, icon: f.icon, color: f.color, mode, unit, competitive: single || f.competitive, proof: f.proof, createdBy: 'me', members: [], invited: picked, vis, start: f.start, days: +days, scores: {}, status: 'active', logs: [],
      items: items.map((it, i) => ({ id: 'it' + (i + 1), title: it.title, cadence: it.cadence })) };
    const post = vis === 'Only me' ? null : { id: this.newId('p'), who: 'me', challengeId: id, goalTitle: title, icon: f.icon, color: f.color, text: 'started a challenge', stat: days + ' days', statLabel: single ? this.chRule(ch) : items.length + (items.length === 1 ? ' task' : ' tasks') + (f.competitive ? ' · competitive' : ' · together'), photo: null, note: '', at: Date.now(), cheers: 0, cheered: false, comments: [] };
    this.setState((st) => ({ challenges: st.challenges.concat([ch]), created: Object.assign({}, st.created, { challenges: st.created.challenges + 1 }), posts: post ? [post].concat(st.posts) : st.posts,
      stack: st.stack.slice(0, -1).concat([{ s: 'challenge', id }]), cform: this.blankCForm(st.settings.goalsVis), goalFilter: 'Active' }));
    this.toast(picked.length ? 'Challenge created · invites sent' : 'Challenge created');
  }
  // How a challenge is scored: 'tasks' (a point for every tick), 'count' (most days of one thing) or 'total' (highest total of numbers added up).
  chMode(c) { return c.mode || 'tasks'; }
  chNum(n) { return (Math.round(n * 100) / 100).toLocaleString('en-GB', { maximumFractionDigits: 2 }); }
  chBig(n) { return this.chNum(n >= 10000 ? Math.round(n) : n); }      // big totals don't need their decimals
  chScore(c, n) { const m = this.chMode(c); return m === 'total' ? this.chBig(n) + ' ' + c.unit : n + (m === 'count' ? (n === 1 ? ' day' : ' days') : (n === 1 ? ' pt' : ' pts')); }
  chRule(c) { return this.chMode(c) === 'total' ? 'Highest total of ' + c.unit + ' wins' : c.items[0].title + ' · most days wins'; }
  chInfo(c) {
    const DAY = 86400000, T = this.tsOf(this.today()), st = this.tsOf(c.start);
    const dayN = Math.floor((T - st) / DAY) + 1;
    // Steps and gym days are often added the morning after, so those challenges stay open for one more day.
    const mode = this.chMode(c), closing = mode !== 'tasks' && dayN === c.days + 1 && c.status !== 'finished';
    const started = dayN >= 1, ended = (dayN > c.days && !closing) || c.status === 'finished';
    const elapsed = Math.max(0, Math.min(dayN, c.days));
    const daily = c.items.filter((i) => i.cadence !== 'Weekly'), weekly = c.items.filter((i) => i.cadence === 'Weekly');
    const my = mode === 'total' ? Math.round(c.logs.reduce((a, l) => a + (l.v || 0), 0) * 100) / 100 : c.logs.length;
    const possible = mode === 'tasks' ? Math.max(1, daily.length * elapsed + weekly.length * Math.ceil(elapsed / 7)) : Math.max(my, ...c.members.map((id) => (c.scores || {})[id] || 0)) || 1;
    const people = [{ id: 'me', name: 'You', score: my, av: this.meAvatar(), color: '#2B1E24' }].concat(c.members.map((id) => ({ id, name: this.friendFirst(id), score: (c.scores || {})[id] || 0, av: this.friendAvatar(id), color: (this.FRIENDS[id] || {}).bg || '#6E5560' })));
    const ranked = people.slice().sort((a, b) => b.score - a.score || (a.id === 'me' ? -1 : 1));
    ranked.forEach((p) => { p.place = 1 + people.filter((q) => q.score > p.score).length; });      // level scores share a place
    const rank = 1 + people.filter((q) => q.score > my).length, tied = my > 0 && people.some((q) => q.id !== 'me' && q.score === my);
    const daysLeft = Math.max(0, c.days - Math.max(dayN, 0));
    const dayText = !started ? 'Starts in ' + (1 - dayN) + (1 - dayN === 1 ? ' day' : ' days') : (ended ? 'Finished' : closing ? 'Last day to catch up' : 'Day ' + dayN + ' of ' + c.days);
    return { mode, closing, tied, dayN, started, ended, elapsed, possible, my, people, ranked, rank, daily, weekly, daysLeft, dayText, won: ended && c.competitive && people.length > 1 && rank === 1 && my > 0 };
  }
  chLogFor(c, item, dateIso) {
    if (item.cadence === 'Weekly') { const ws = this.weekStartTs(this.tsOf(dateIso)); return c.logs.find((l) => l.itemId === item.id && this.tsOf(l.date) >= ws && this.tsOf(l.date) < ws + 7 * 86400000); }
    return c.logs.find((l) => l.itemId === item.id && l.date === dateIso);
  }
  ordinal(n) { const t = n % 100; return n + (t >= 11 && t <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th')); }
  toggleCItem(cid, itemId, dateIso) {
    const c = this.state.challenges.find((x) => x.id === cid); if (!c) return;
    const item = c.items.find((i) => i.id === itemId); if (!item) return;
    if (this.chMode(c) === 'total') { this.openCTotal(c, dateIso); return; }
    const existing = this.chLogFor(c, item, dateIso);
    if (existing) { this.setState((st) => ({ challenges: st.challenges.map((x) => x.id === cid ? Object.assign({}, x, { logs: x.logs.filter((l) => l.id !== existing.id) }) : x), posts: st.posts.filter((p) => !(p.who === 'me' && p.challengeId === cid && p.dayDate === existing.date)) })); this.toast('Unticked'); return; }
    if (c.proof) { this.setState({ sheet: { type: 'clog', cid, itemId, date: dateIso }, log: this.blankLog() }); return; }
    this.addCLog(cid, itemId, dateIso, null, '');
  }
  openCTotal(c, date) {
    const l = this.chLogFor(c, c.items[0], date);
    this.setState({ sheet: { type: 'clog', cid: c.id, itemId: c.items[0].id, date }, log: Object.assign(this.blankLog(), l ? { value: this.chNum(l.v || 0), photo: l.photo, note: l.note || '' } : {}) });
  }
  // One number a day. Saving again for the same day corrects it.
  saveCTotal(c, date) {
    const L = this.state.log, fail = (m) => this.setState((st) => ({ log: Object.assign({}, st.log, { error: m }) }));
    const raw = String(L.value).replace(/[,\s]/g, ''), v = Math.round(+raw * 100) / 100;
    if (!/^(\d+\.?\d*|\.\d+)$/.test(raw) || !(v > 0)) return fail('Enter a number above 0');
    if (v > 1e7) return fail('That number is too big');
    if (c.proof && !L.photo) return fail('Add a photo as proof');
    const old = this.chLogFor(c, c.items[0], date), log = { id: old ? old.id : this.newId('cl'), itemId: c.items[0].id, date, photo: L.photo || null, note: L.note.trim(), v };
    this.setState((st) => ({ counters: old ? st.counters : this.clockIn(st.counters), challenges: st.challenges.map((x) => x.id === c.id ? Object.assign({}, x, { logs: x.logs.filter((l) => l.id !== log.id).concat([log]) }) : x), sheet: null, log: this.blankLog() }));
    if (!this.checkHalfway(c.id)) this.toast((old ? 'Changed to ' : 'Added ') + this.chScore(c, v) + (date === this.today() ? '' : ' for ' + this.dayWord(date).replace(/^Yesterday$/, 'yesterday')));
  }
  removeCTotal(c, date) {
    const old = this.chLogFor(c, c.items[0], date);
    this.setState((st) => ({ challenges: st.challenges.map((x) => x.id === c.id && old ? Object.assign({}, x, { logs: x.logs.filter((l) => l.id !== old.id) }) : x), sheet: null, log: this.blankLog() }));
    this.toast('Removed');
  }
  addCLog(cid, itemId, dateIso, photo, note) {
    const c0 = this.state.challenges.find((x) => x.id === cid); if (!c0) return;
    const log = { id: this.newId('cl'), itemId, date: dateIso, photo: photo || null, note: note || '' };
    const c1 = Object.assign({}, c0, { logs: c0.logs.concat([log]) });
    const dailyItems = c1.items.filter((i) => i.cadence !== 'Weekly');
    const allDone = dailyItems.length > 0 && dailyItems.every((i) => this.chLogFor(c1, i, dateIso));
    const info = this.chInfo(c1);
    let post = null;
    if (false) {
      const ph = c1.logs.filter((l) => l.date === dateIso && l.photo).map((l) => l.photo)[0] || null;
      post = { id: this.newId('p'), who: 'me', challengeId: cid, dayDate: dateIso, goalTitle: c1.title, icon: c1.icon, color: c1.color, text: 'finished day ' + info.dayN + ' of ' + c1.title, stat: 'Day ' + info.dayN, statLabel: 'of ' + c1.days + (c1.competitive ? ' · ' + this.ordinal(info.rank) + ' place' : ''), photo: ph, note: '', at: Date.now(), cheers: 0, cheered: false, comments: [] };
    }
    this.setState((st) => ({ counters: this.clockIn(st.counters), challenges: st.challenges.map((x) => x.id === cid ? c1 : x), posts: post ? [post].concat(st.posts) : st.posts, sheet: null, log: this.blankLog() }));
    if (this.chMode(c1) === 'count') { if (!this.checkHalfway(cid)) this.toast((photo ? 'Ticked off with proof' : 'Ticked off') + ' · ' + this.chScore(c1, c1.logs.length) + ' so far'); }
    else if (allDone && dateIso === this.today() && this.chInfo(c1).dayN >= Math.ceil(c1.days / 2) && !c1.halfSeen) { this.setState((st) => ({ challenges: st.challenges.map((x) => x.id === cid ? Object.assign({}, x, { halfSeen: true }) : x) })); this.celebrate({ kind: 'chHalf', cid }); }
    else if (allDone && dateIso === this.today()) this.celebrate({ kind: 'day', cid });
    else this.toast((photo ? 'Ticked off with proof' : 'Ticked off') + (dateIso !== this.today() ? ' for ' + this.dayWord(dateIso).replace(/^Yesterday$/, 'yesterday') : ''));
  }
  saveCLog() {
    const s = this.state, sh = s.sheet;
    if (!sh || sh.type !== 'clog') return;
    const c = s.challenges.find((x) => x.id === sh.cid);
    if (!c) { this.closeSheet(); return; }
    if (this.chMode(c) === 'total') { this.saveCTotal(c, sh.date); return; }
    const item = c.items.find((i) => i.id === sh.itemId);
    if (item && this.chLogFor(c, item, sh.date)) { this.setState((st) => ({ log: Object.assign({}, st.log, { error: 'Already ticked off for ' + this.dayWord(sh.date).replace(/^(Today|Yesterday)$/, (w) => w.toLowerCase()) }) })); return; }
    if (c.proof && !s.log.photo) { this.setState((st) => ({ log: Object.assign({}, st.log, { error: 'Add a photo as proof' }) })); return; }
    this.addCLog(sh.cid, sh.itemId, sh.date, s.log.photo, s.log.note.trim());
  }
  leaveChallenge(cid) {
    if (this.state.chConfirm !== cid) { this.setState({ chConfirm: cid }); return; }
    const c = this.state.challenges.find((x) => x.id === cid);
    this.setState((st) => ({ challenges: st.challenges.filter((x) => x.id !== cid), chConfirm: null, stack: [{ s: 'goals' }], sheet: null }));
    this.toast(c && c.createdBy === 'me' ? 'Challenge deleted' : 'You left the challenge');
  }

  /* ---------- badges ---------- */
  myStats() {
    const s = this.state;
    const goalStats = s.goals.map((g) => ({ g, st: this.stats(g) }));
    const allDates = [];
    s.goals.forEach((g) => g.entries.forEach((e) => allDates.push(e.date)));
    s.challenges.forEach((c) => c.logs.forEach((l) => allDates.push(l.date)));
    let bests = 0;
    s.goals.forEach((g) => { if (g.kind !== 'measure') return; const lower = g.target < g.start; let best = null, beat = false;
      g.entries.forEach((e) => { if (e.v == null) return; if (best != null && (lower ? e.v < best : e.v > best)) beat = true; best = best == null ? e.v : (lower ? Math.min(best, e.v) : Math.max(best, e.v)); }); if (beat) bests++; });
    let perfect = 0, chFinished = 0, chWon = 0;
    s.challenges.forEach((c) => {
      const daily = c.items.filter((i) => i.cadence !== 'Weekly');
      const dates = Array.from(new Set(c.logs.map((l) => l.date)));
      if (this.chMode(c) === 'tasks') dates.forEach((d) => { if (daily.length && daily.every((i) => c.logs.some((l) => l.itemId === i.id && l.date === d))) perfect++; });
      const info = this.chInfo(c); if (info.ended && info.my > 0) chFinished++; if (info.won) chWon++;
    });
    let comments = 0; s.posts.forEach((p) => p.comments.forEach((cm) => { if (cm.who === 'me') comments++; }));
    const allEntries = []; s.goals.forEach((g) => g.entries.forEach((e) => allEntries.push(e))); s.challenges.forEach((c) => c.logs.forEach((l) => allEntries.push(l)));
    const friendsShared = new Set(); s.goals.forEach((g) => g.members.forEach((m) => friendsShared.add(m))); s.challenges.forEach((c) => c.members.concat(c.invited || []).forEach((m) => friendsShared.add(m)));
    const wday = (iso) => new Date(this.tsOf(iso)).getUTCDay();
    const types = {}; this.ICON_GROUPS.forEach(([name, keys]) => { types['type:' + name] = goalStats.filter((x) => (x.st.reached || x.g.status === 'completed') && keys.includes(x.g.icon)).length; });
    return Object.assign(types, {
      logs: allDates.length, goals: s.created.goals, completed: goalStats.filter((x) => x.st.reached || x.g.status === 'completed').length,
      fitness: types['type:Fitness'], early: (s.counters.early || []).length, late: (s.counters.late || []).length,
      halfway: goalStats.filter((x) => x.st.pct >= 0.5 || x.st.reached).length,
      photos: s.goals.reduce((a, g) => a + g.entries.filter((e) => e.photo).length, 0) + s.challenges.reduce((a, c) => a + c.logs.filter((l) => l.photo).length, 0),
      bests, shared: s.goals.filter((g) => g.members.length + (g.invited || []).length > 0).length + s.challenges.filter((c) => c.members.length + c.invited.length > 0).length,
      chJoined: s.challenges.filter((c) => c.createdBy !== 'me').length, chCreated: s.created.challenges, chFinished, chWon, chDays: perfect,
      streakDay: this.streakOf(allDates, 'Daily'), streakWeek: this.streakOf(allDates, 'Weekly'),
      cheers: s.counters.cheers + s.posts.filter((p) => p.cheered).length + s.posts.reduce((a, p) => a + Object.keys(p.reactions || {}).filter((e) => p.reactions[e].includes('me')).length, 0), comments, sweeps: s.counters.sweeps.length,
      notes: allEntries.filter((e) => e.note && e.note.trim()).length, workedOn: s.goals.reduce((a, g) => a + g.entries.filter((e) => e.v == null && !e.photo && !(e.note || '').trim()).length, 0),
      daysActive: new Set(allDates).size, monthsActive: new Set(allDates.filter(Boolean).map((d) => d.slice(0, 7))).size, weekendLogs: allDates.filter((d) => d && (wday(d) === 0 || wday(d) === 6)).length,
      trackGoals: s.goals.filter((g) => g.kind === 'track').length, measureGoals: s.goals.filter((g) => g.kind === 'measure').length, countGoals: s.goals.filter((g) => g.kind === 'count').length,
      squad: friendsShared.size, colours: new Set(s.goals.map((g) => g.color)).size, icons: new Set(s.goals.map((g) => g.icon)).size,
      keepTracking: goalStats.filter((x) => x.st.reached && x.g.status !== 'completed' && x.g.kind !== 'track').length,
      proofPhotos: s.challenges.filter((c) => c.proof).reduce((a, c) => a + c.logs.filter((l) => l.photo).length, 0)
    });
  }
  collage(list) {
    const n = Math.min(5, list.length), L = [
      [], [['1 / 5', '1 / 3']], [['1 / 3', '1 / 3'], ['3 / 5', '1 / 3']], [['1 / 3', '1 / 3'], ['3 / 5', '1 / 2'], ['3 / 5', '2 / 3']],
      [['1 / 3', '1 / 3'], ['3 / 5', '1 / 2'], ['3 / 4', '2 / 3'], ['4 / 5', '2 / 3']], [['1 / 3', '1 / 3'], ['3 / 4', '1 / 2'], ['4 / 5', '1 / 2'], ['3 / 4', '2 / 3'], ['4 / 5', '2 / 3']]][n];
    return list.slice(0, n).map((x, i) => ({ src: x.src, alt: x.alt || '', col: L[i][0], row: L[i][1], hasMore: i === n - 1 && list.length > n, more: '+' + (list.length - n) }));
  }
  whenVM(dateIso, minIso, maxIso, onPick) {
    const T = this.today(), Y = this.isoOf(this.tsOf(T) - 86400000);
    const chip = (label, iso) => { const on = dateIso === iso; return { label, on: on ? 'true' : 'false', bg: on ? '#2B1E24' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2B1E24', border: on ? '#2B1E24' : '#E7CCD7', pick: () => onPick(iso) }; };
    const chips = [chip('Today', T)].concat(Y >= minIso ? [chip('Yesterday', Y)] : []);
    const other = dateIso !== T && dateIso !== Y;
    return { chips, date: dateIso, min: minIso, max: maxIso, otherLabel: other ? this.WD[new Date(this.tsOf(dateIso)).getUTCDay()] + ' ' + this.shortDate(dateIso) : 'Earlier',
      otherBg: other ? '#2B1E24' : '#FFFFFF', otherFg: other ? '#FFFFFF' : '#2B1E24', otherBorder: other ? '#2B1E24' : '#E7CCD7',
      setDate: (e) => { const v = e.target.value; if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '') || isNaN(this.tsOf(v)) || this.tsOf(v) > this.tsOf(maxIso) || this.tsOf(v) < this.tsOf(minIso)) return; onPick(v); } };
  }
  // How it ended, in words. Used by the full-screen result and the challenge page.
  chResult(c, info) {
    const R = info.ranked, points = (n) => (info.mode === 'tasks' ? n + (n === 1 ? ' point' : ' points') : this.chScore(c, n)), first = R.filter((p) => p.place === 1).map((p) => p.name);
    if (!R[0].score) return { heading: 'All finished', sub: 'Nobody scored this time' };
    if (R.length === 1) return { heading: 'You finished!', sub: 'With ' + points(info.my) };
    if (info.rank === 1) return { heading: info.tied ? 'You tied for 1st!' : 'You won!', sub: 'Top of ' + R.length + ' with ' + points(info.my) };
    return { heading: 'You came ' + this.ordinal(info.rank), sub: first.join(' and ') + (first.length > 1 ? ' tied for 1st with ' : ' won with ') + points(R[0].score) };
  }
  chToday(c, info) {
    const l = this.chLogFor(c, c.items[0], this.today());
    if (info.closing) return 'Add anything you missed';
    return info.mode === 'total' ? (l ? this.chScore(c, l.v || 0) + ' today' : 'Nothing added today') : (l ? 'Done today' : 'Not ticked today');
  }
  chLastDay(c) { const end = this.isoOf(this.tsOf(c.start) + (c.days - 1) * 86400000); return end < this.today() ? end : this.today(); }
  dayWord(iso) { const T = this.today(); if (iso === T) return 'Today'; if (iso === this.isoOf(this.tsOf(T) - 86400000)) return 'Yesterday'; return this.WD[new Date(this.tsOf(iso)).getUTCDay()] + ' ' + this.shortDate(iso); }
  shortDate(iso) { return this.dateText(iso).replace(/ (\d{4})$/, (m, y) => (+y === +this.today().slice(0, 4) || +y === +this.today().slice(0, 4) + 1 ? '' : m)); }
  myBadgesSorted() {
    const s = this.state, idx = (id) => this.BADGES.findIndex((b) => b.id === id);
    return this.badgeList().filter((b) => b.earned).map((b) => Object.assign({}, b, { date: s.badgeDates[b.id] || this.today(), seq: s.badgeSeq[b.id] || 0 }))
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.seq - a.seq) || (idx(b.id) - idx(a.id))));
  }
  friendBadgesSorted(fid) { return (this.FRIEND_BADGES[fid] || []).slice().reverse().map((id) => this.BADGES.find((b) => b.id === id)).filter(Boolean); }
  badgesVM(who) {
    const isMe = who === 'me' || !this.FRIENDS[who];
    if (isMe) {
      const earned = this.myBadgesSorted(), locked = this.badgeList().filter((b) => !b.earned);
      locked.sort((a, b) => (b.have / b.target) - (a.have / a.target));
      return { title: 'Your badges', sub: earned.length + ' of ' + this.BADGES.length + ' earned', earned: earned.map((b) => this.badgeTile(b, true, 'me')), locked: locked.map((b) => this.badgeTile(b, false, 'me')), hasLocked: locked.length > 0, lockedTitle: 'Still to earn',
        groups: this.BADGE_CATS.map((cat) => { const L = locked.filter((b) => b.cat === cat); return { title: cat + ' · ' + L.length + ' to go', items: L.map((b) => this.badgeTile(b, false, 'me')), has: L.length > 0 }; }).filter((g) => g.has) };
    }
    const F = this.FRIENDS[who], have = this.friendBadgesSorted(who), not = this.BADGES.filter((b) => !(this.FRIEND_BADGES[who] || []).includes(b.id));
    return { title: F.first + '’s badges', sub: have.length + ' of ' + this.BADGES.length + ' earned', earned: have.map((b) => this.badgeTile(Object.assign({}, b, { progress: '' }), true, who)),
      locked: not.map((b) => Object.assign(this.badgeTile(Object.assign({}, b, { progress: '' }), false, who), { hasWhen: false, when: '' })), hasLocked: not.length > 0, lockedTitle: 'Not earned yet',
      groups: this.BADGE_CATS.map((cat) => { const L = not.filter((b) => b.cat === cat); return { title: cat + ' · ' + L.length + ' to go', items: L.map((b) => Object.assign(this.badgeTile(Object.assign({}, b, { progress: '' }), false, who), { hasWhen: false, when: '' })), has: L.length > 0 }; }).filter((g) => g.has) };
  }
  chPhotoList(c) {
    const mine = c.logs.filter((l) => l.photo).map((l) => ({ key: l.id, who: 'me', date: l.date, photo: l.photo, note: l.note, itemId: l.itemId }));
    const theirs = (c.friendLogs || []).filter((l) => l.photo).map((l) => ({ key: l.id, who: l.who, date: l.date, photo: l.photo, note: l.note, itemId: l.itemId }));
    return mine.concat(theirs).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (a.who === 'me' ? -1 : 1)));
  }
  chDayNum(c, iso) { return Math.round((this.tsOf(iso) - this.tsOf(c.start)) / 86400000) + 1; }
  badgeList() {
    const M = this.myStats();
    return this.BADGES.map((b) => {
      const kept = !!this.state.badgeDates[b.id], have = kept ? b.target : Math.min(M[b.metric] || 0, b.target);
      return Object.assign({}, b, { earned: kept || (M[b.metric] || 0) >= b.target, have, progress: have + ' of ' + b.target });
    });
  }
  // Two devices can notice the same badge, so its post has a fixed id and is only ever saved once.
  checkBadges() {
    const have = this.state.badgeDates;
    const fresh = this.badgeList().filter((b) => b.earned && !have[b.id]);
    if (!fresh.length) return;
    const seq0 = Object.keys(this.state.badgeSeq).length;
    const bd = Object.assign({}, have), bs = Object.assign({}, this.state.badgeSeq);
    fresh.forEach((b, i) => { bd[b.id] = this.today(); bs[b.id] = seq0 + i + 1; });
    const posts = fresh.map((b) => ({ id: 'b-' + this.state.user.id + '-' + b.id, who: 'me', badgeId: b.id, goalTitle: b.title, icon: b.icon, color: b.color, text: 'earned a badge', stat: b.title, statLabel: b.desc.replace(/\.$/, ''), at: Date.now(), cheers: 0, cheered: false, comments: [] }));
    const notifs = fresh.map((b) => ({ id: 'bn-' + this.state.user.id + '-' + b.id, who: null, cat: 'self', icon: b.icon, color: b.color, name: 'New badge:', text: b.title, at: Date.now(), unread: false, to: { t: 'badge', id: b.id, who: 'me' } }));
    this.setState((st) => ({ badgeDates: bd, badgeSeq: bs, posts: posts.reverse().concat(st.posts.filter((p) => !posts.some((q) => q.id === p.id))), notifs: notifs.concat(st.notifs.filter((n) => !notifs.some((q) => q.id === n.id))) }));
    this.toast('New badge: ' + fresh[0].title + (fresh.length > 1 ? ' +' + (fresh.length - 1) + ' more' : ''));
  }
  openBadge(id, who) { this.setState({ sheet: { type: 'badge', badgeId: id, who: who || 'me' } }); }

  /* ---------- feed / invites ---------- */
  reactors(p) {
    const order = ['me'].concat(Object.keys(this.FRIENDS)), map = {};
    const add = (w, e) => { (map[w] = map[w] || []).push(e); };
    const cheerers = p.cheerers || order.filter((w) => w !== 'me' && w !== p.who).slice(0, p.cheers || 0);
    cheerers.forEach((w) => add(w, '❤️'));
    if (p.cheered) add('me', '❤️');
    this.REACTIONS.forEach((e) => ((p.reactions || {})[e] || []).forEach((w) => add(w, e)));
    return order.filter((w) => map[w]).map((w) => ({ who: w, emojis: map[w] }));
  }
  react(id, emoji, fromPicker) {
    this.setState((s) => ({ reactFor: fromPicker ? null : s.reactFor, posts: s.posts.map((x) => { if (x.id !== id) return x;
      const R = Object.assign({}, x.reactions || {}), who = (R[emoji] || []).slice(), i = who.indexOf('me');
      if (i >= 0) who.splice(i, 1); else who.push('me');
      if (who.length) R[emoji] = who; else delete R[emoji];
      return Object.assign({}, x, { reactions: R }); }) }));
  }
  cheer(id) {
    const p = this.state.posts.find((x) => x.id === id);
    if (!p) return;
    this.setState((s) => ({ posts: s.posts.map((x) => x.id === id ? Object.assign({}, x, { cheered: !x.cheered }) : x) }));
    if (!p.cheered && p.achievement && p.who !== 'me') this.celebrate({ kind: 'friend', postId: id });
  }
  sendComment() {
    const s = this.state, text = s.comment.trim();
    if (!text || !s.sheet || s.sheet.type !== 'comments') return;
    const id = s.sheet.postId;
    this.setState((st) => ({ comment: '', posts: st.posts.map((p) => p.id === id ? Object.assign({}, p, { comments: p.comments.concat([{ id: this.newId('cm'), who: 'me', text }]) }) : p) }));
  }
  declineInvite(id) {
    const onInvite = this.state.stack[this.state.stack.length - 1].s === 'invite';
    this.setState((s) => ({ notifs: s.notifs.map((n) => n.to && n.to.id === id ? Object.assign({}, n, { unread: false }) : n), invites: s.invites.filter((i) => i.id !== id), stack: onInvite && s.stack.length > 1 ? s.stack.slice(0, -1) : s.stack, inviteError: '', inviteStart: '' }));
    this.send({ op: 'invite.decline', id });
    this.toast('Invite declined');
  }
  acceptInvite(id) {
    const s = this.state;
    const inv = s.invites.find((i) => i.id === id);
    if (!inv) return;
    if (inv.challenge) { this.joinChallenge(inv); return; }
    const g0 = inv.goal;
    let start = 0;
    if (g0.kind === 'measure') {
      start = this.parseVal(g0, s.inviteStart);
      if (isNaN(start)) { this.setState({ inviteError: this.isTime(g0) ? 'Enter where you are now, like 0:45' : 'Enter where you are now' }); return; }
      if (Math.abs(start - g0.target) < 1e-9) { this.setState({ inviteError: 'You’re already at the target' }); return; }
    }
    const gid = this.newId('g');
    const goal = { id: gid, groupId: inv.groupId, createdOn: this.today(), status: 'active', title: g0.title, kind: g0.kind, unit: g0.unit, start, target: g0.target, icon: g0.icon, color: g0.color, vis: s.settings.goalsVis === 'Only me' ? 'Members' : s.settings.goalsVis, due: g0.due || '', remind: 'Weekly', members: inv.members.slice(), invited: [], memberProg: Object.assign({}, inv.memberProg), entries: [] };
    this.setState((st) => ({ goals: st.goals.concat([goal]), created: Object.assign({}, st.created, { goals: st.created.goals + 1 }), notifs: st.notifs.map((n) => n.to && n.to.id === id ? Object.assign({}, n, { unread: false }) : n), invites: st.invites.filter((i) => i.id !== id), stack: [{ s: 'goals' }, { s: 'detail', id: gid }], inviteStart: '', inviteError: '', goalFilter: 'Active' }));
    this.toast('You joined ' + this.friendFirst(inv.from) + '’s goal');
  }

  /* ---------- to-do ---------- */
  toggleTask(id) {
    const t = this.state.tasks.find((x) => x.id === id);
    if (!t) return;
    const g = !t.done && t.goalId ? this.state.goals.find((x) => x.id === t.goalId && x.status !== 'completed') : null;
    this.setState((st) => ({ tasks: st.tasks.map((x) => x.id === id ? Object.assign({}, x, { done: !x.done }) : x) }));
    if (g && t.date <= this.today()) this.openLog(g.id, t.date);
  }
  removeTask(id) {
    if (!this.state.tasks.some((x) => x.id === id)) return;
    this.setState((s) => ({ tasks: s.tasks.filter((x) => x.id !== id) }));
    this.toast('Task removed');
  }
  saveTask() {
    if (!this.state.sheet || this.state.sheet.type !== 'task') return;   // second tap of a double tap
    const f = this.state.taskForm;
    const title = f.title.trim();
    if (!title) { this.setState((s) => ({ taskForm: Object.assign({}, s.taskForm, { error: 'Add a task name' }) })); return; }
    if (!(f.day > 0)) { this.setState((s) => ({ taskForm: Object.assign({}, s.taskForm, { error: 'Pick a day' }) })); return; }
    const goalId = f.goalId && this.state.goals.some((g) => g.id === f.goalId) ? f.goalId : null;
    this.setState((s) => ({ tasks: s.tasks.concat([{ id: this.newId('t'), date: this.isoOf(f.day * 86400000), title, goalId, done: false }]), sheet: null, todo: Object.assign({}, s.todo, { day: f.day, view: 'Day' }) }));
    this.toast('Task added');
  }

  visOptions(cur, hasPeople, pick) {
    return [['Friends', 'Friends'], ['Members', 'Members'], ['Only me', 'Only me']].map(([v, l]) => {
      const off = v === 'Only me' && hasPeople;
      return { label: l, on: cur === v ? 'true' : 'false', disabled: off, bg: cur === v ? '#FFFFFF' : 'transparent', fg: off ? '#B9A2AD' : '#2B1E24', cursor: off ? 'not-allowed' : 'pointer', deco: off ? 'line-through' : 'none', pick: () => { if (!off) pick(v); } };
    });
  }
  colorPicks(cur, pick) { return this.COLOR_ORDER.map((k) => ({ label: this.COLORS[k].label, c: this.COLORS[k].c, on: cur === k ? 'true' : 'false', ring: cur === k ? '0 0 0 3px #FCF5F7, 0 0 0 5px ' + this.COLORS[k].c : 'none', pick: () => pick(k) })); }
  iconPick(k, cur, fc, pick) { const on = cur === k; return { d: this.ICONS[k], label: this.ICON_NAMES[k], on: on ? 'true' : 'false', bg: on ? fc.t : '#FFFFFF', fg: on ? fc.c : '#2B1E24', border: on ? fc.c : '#F0DCE3', pick: () => pick(k) }; }
  // Icons matching any (or every) word typed. Short words must match exactly, longer ones by their start.
  findIcons(text, every) {
    const typed = text.toLowerCase().split(/[^a-z0-9-]+/).filter((w) => w.length > (every ? 0 : 2));
    if (!typed.length) return [];
    const hit = (w, k) => (this.ICON_NAMES[k] + ' ' + (this.ICON_WORDS[k] || '')).toLowerCase().split(' ').some((x) => (every ? x.startsWith(w) : x === w || (w.length > 3 && x.startsWith(w)) || (x.length > 3 && w.startsWith(x))));
    return this.ICON_GROUPS.flatMap((g) => g[1]).filter((k) => (every ? typed.every((w) => hit(w, k)) : typed.some((w) => hit(w, k))));
  }
  openStyle(target) { this.setState({ sheet: { type: 'style', target, tab: 'icon', group: 'All', q: '' } }); }
  styleVM(sheet) {
    const goal = sheet.target === 'goal', f = goal ? this.state.form : this.state.cform, fc = this.col(f.color);
    const set = (p) => (goal ? this.setForm(p) : this.setCForm(p)), go = (p) => this.setState((st) => ({ sheet: Object.assign({}, st.sheet, p) }));
    const tiles = (keys) => keys.map((k) => this.iconPick(k, f.icon, fc, (x) => set({ icon: x })));
    const tab = (id, label) => { const on = sheet.tab === id; return { label, on: on ? 'true' : 'false', bg: on ? '#FFFFFF' : 'transparent', fg: on ? '#2B1E24' : '#6E5560', pick: () => go({ tab: id }) }; };
    let groups;
    if (sheet.q.trim()) groups = [['', this.findIcons(sheet.q, true)]];
    else if (sheet.group !== 'All') groups = this.ICON_GROUPS.filter((g) => g[0] === sheet.group).map((g) => ['', g[1]]);
    else { const hint = this.findIcons(f.title, false).slice(0, 6); groups = (hint.length ? [['Suggested', hint]] : []).concat(this.ICON_GROUPS); }
    groups = groups.filter((g) => g[1].length);
    return { tabs: [tab('icon', 'Icon'), tab('color', 'Colour')], isIcon: sheet.tab === 'icon', isColor: sheet.tab === 'color', q: sheet.q, setQ: (e) => go({ q: e.target.value }),
      chips: ['All'].concat(this.ICON_GROUPS.map((g) => g[0])).map((n) => { const on = !sheet.q.trim() && sheet.group === n; return { label: n, on: on ? 'true' : 'false', bg: on ? '#2B1E24' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2B1E24', border: on ? '#2B1E24' : '#E7CCD7', pick: () => go({ group: n, q: '' }) }; }),
      groups: groups.map((g) => ({ name: g[0], hasName: !!g[0], icons: tiles(g[1]) })), none: !groups.length, colors: this.colorPicks(f.color, (k) => set({ color: k })), colorName: fc.label, color: fc.c, done: () => this.closeSheet() };
  }
  badgeTile(b, earned, who) {
    const c = this.col(b.color);
    const when = earned ? (who === 'me' ? this.shortDate(this.state.badgeDates[b.id] || this.today()) : '') : (b.progress || '');
    return { id: b.id, title: b.title.replace('Conversationalist', 'Conversation\u00ADalist'), sub: earned ? 'Earned' : b.progress, when, hasWhen: !!when, bg: earned ? c.c : '#F3E4EA', fg: earned ? '#FFFFFF' : '#B9A2AD', ring: earned ? c.t : '#FCF5F7',
      iconD: this.icon(b.icon), titleColor: earned ? '#2B1E24' : '#6E5560', aria: b.title + (earned ? ', earned' : ', locked, ' + b.progress), open: () => this.openBadge(b.id, who) };
  }

  /* ---------- view models ---------- */
  goalVM(g) {
    const c = this.col(g.color), st = this.stats(g);
    const nm = g.status !== 'completed' && !st.reached ? this.nextMilestone(g) : null;
    const paused = this.isPaused(g);
    const meta = paused ? [this.withText(g), this.pausedText(g)].filter(Boolean).join(' · ') : g.status === 'completed' ? [this.withText(g), 'Completed'].filter(Boolean).join(' · ') : ([this.withText(g), st.reached ? 'Goal reached · still tracking' : (nm ? 'Next: ' + this.msLabel(g, nm) + (nm.due ? ' by ' + this.shortDate(nm.due) : '') : this.dueText(g.due))].filter(Boolean).join(' · ') || (g.vis === 'Only me' ? 'Private' : 'Personal'));
    return {
      id: g.id, title: g.title, iconD: this.icon(g.icon), color: c.c, tint: c.t, meta,
      pctStr: Math.round(st.pct * 100) + '%', pctLabel: g.status === 'completed' ? 'Completed' : (g.kind === 'track' ? 'Ongoing' : (st.reached ? 'Done' : Math.round(st.pct * 100) + '%')), pctColor: st.reached || g.status === 'completed' ? c.c : '#6E5560',
      hasBar: g.kind !== 'track',
      status: this.statusText(g, st), visLabel: this.visText(g.vis), reached: st.reached,
      completed: g.status === 'completed',
      paused, opacity: paused ? '0.62' : '1', showPausedTag: paused,
      quickLabel: g.kind === 'count' ? '+1' : 'Log', showQuick: g.status !== 'completed' && !paused, showTrophy: g.status === 'completed', border: st.reached || g.status === 'completed' ? c.c : '#F0DCE3',
      replay: () => this.celebrate({ kind: 'goal', goalId: g.id, posted: false }), replayAria: 'Celebrate ' + g.title,
      quickAria: g.kind === 'count' ? 'Add 1 ' + this.unitLabel(g, 1) + ' to ' + g.title : (g.kind === 'track' ? 'Log an entry for ' : 'Log a result for ') + g.title,
      quick: g.kind === 'count' ? () => this.quickAdd(g.id) : () => this.openLog(g.id),
      open: () => this.go('detail', g.id)
    };
  }
  detailVM(g) {
    const blank = { title: '', meta: '', iconD: this.ICONS.target, color: '#A8436A', tint: '#F8E3EB', ringOffset: '326.73', ringAria: '', pctStr: '0%', big: '', bigLabel: '', second: '', badge: '', hasBadge: false,
      chartTitle: '', hasChart: false, noChart: true, chartAria: '', targetY: 0, targetLabelY: 0, goalLabel: '', worstLabel: '', worstLabelY: 0, points: '', dots: '', firstDate: '', lastDate: '',
      hasRing: true, noRing: false, targetStroke: 'none', activity: [], paused: false, pausedText: '', resume: () => {}, hasPlanCard: false, hasPlan: false, planTitle: '', planSub: '', planDots: [], hasMs: false, ms: [], msCount: '', msTopBorder: 'none', msTopPad: '0',
      shared: false, members: [], hasPhotos: false, noPhotos: true, photos: [], history: [], noHistory: true, canShowMore: false, moreLabel: '', historyCount: '', logLabel: 'Log progress',
      edit: () => {}, log: () => {}, addPhoto: () => {}, showMore: () => {} };
    if (!g) return blank;
    const s = this.state, c = this.col(g.color), st = this.stats(g), isC = g.kind === 'count', isT = g.kind === 'track';
    const pct = st.pct;
    const due = this.dueText(g.due);
    const d = Object.assign({}, blank, {
      title: g.title, iconD: this.icon(g.icon), color: c.c, tint: c.t,
      meta: [this.withText(g), this.visText(g.vis) === 'Only you' ? 'Private' : ''].filter(Boolean).join(' · ') || ' ',
      ringOffset: (326.73 * (1 - pct)).toFixed(2), pctStr: Math.round(pct * 100) + '%', ringAria: Math.round(pct * 100) + ' percent complete',
      edit: () => this.openEdit(g.id), log: () => this.openLog(g.id), addPhoto: () => this.openLog(g.id),
      showMore: () => this.setState((st) => ({ historyLimit: st.historyLimit + 20 }))
    });
    if (isT) {
      const last = g.entries.length ? g.entries[g.entries.length - 1].d : '';
      d.big = g.unit ? this.fmt(g, st.total) : String(st.count); d.bigLabel = g.unit ? 'so far' : (st.count === 1 ? 'entry' : 'entries');
      d.second = g.unit ? this.entriesText(st.count) : (last ? 'Last: ' + last : 'Nothing logged yet');
      d.logLabel = '+ Log entry'; d.chartTitle = g.unit ? 'Total over time' : 'Entries over time';
      d.hasRing = false; d.noRing = true;
    } else if (isC) {
      d.big = st.done + ' / ' + g.target; d.bigLabel = this.unitLabel(g, g.target);
      d.second = st.reached ? 'Goal reached' : (g.target - st.done) + ' to go';
      d.logLabel = '+ Log ' + this.unitLabel(g, 1);
      d.chartTitle = 'Progress';
    } else {
      d.big = st.best != null ? this.fmt(g, st.best) : '-'; d.bigLabel = 'Best';
      d.second = st.reached ? 'Goal reached' : (st.best != null ? this.fmt(g, Math.abs(st.best - g.target)) + ' to go' : 'Goal ' + this.fmt(g, g.target));
      d.logLabel = '+ Log result';
      d.chartTitle = 'Results';
    }
    const act = this.activity(g);
    {
      const TODAYTS = this.tsOf(this.today()), DAY = 86400000, wkStart = this.weekStartTs(TODAYTS);
      const cad = g.remind || 'Off', N = cad === 'Weekly' || cad === 'Monthly' ? (g.times || 1) : 1;
      d.paused = this.isPaused(g); d.pausedText = d.paused ? this.pausedText(g) : ''; d.resume = () => this.resumeGoal(g.id);
      if (cad !== 'Off' && g.status !== 'completed' && !d.paused) {
        const from = cad === 'Daily' ? TODAYTS : (cad === 'Weekly' ? wkStart : this.monthTs(TODAYTS, 0)), to = cad === 'Daily' ? TODAYTS + DAY : (cad === 'Weekly' ? wkStart + 7 * DAY : this.monthTs(TODAYTS, 1));
        const n = g.entries.filter((e) => { const t = this.tsOf(e.date); return t >= from && t < to; }).length;
        const per = cad === 'Daily' ? 'every day' : (N === 1 ? 'once a ' + (cad === 'Weekly' ? 'week' : 'month') : N + ' times a ' + (cad === 'Weekly' ? 'week' : 'month'));
        const span = cad === 'Daily' ? 'today' : (cad === 'Weekly' ? 'this week' : 'this month');
        d.hasPlan = true; d.planTitle = (g.planText || 'Check in') + ' ' + per;
        d.planSub = Math.min(n, N) + ' of ' + N + ' ' + span;
        d.planDots = Array.from({ length: N }, (_, i) => ({ bg: i < n ? c.c : '#FFFFFF' }));
      }
      const MS = g.milestones || [];
      if (MS.length) {
        const st0 = this.stats(g); let nextShown = false;
        d.ms = MS.map((m, i) => {
          const done = this.msReached(g, m, st0), isNext = !done && !nextShown; if (isNext) nextShown = true;
          const overdue = !done && m.due && this.tsOf(m.due) < TODAYTS && !d.paused;
          const when = done ? (this.msReachedDate(g, m) ? 'Reached ' + this.shortDate(this.msReachedDate(g, m)) : 'Reached') : (m.due ? 'By ' + this.shortDate(m.due) : 'No date');
          const manual = m.v == null;
          return { label: this.msLabel(g, m), sub: when + (manual && !done ? ' · tap to tick' : ''), color: done ? '#6E5560' : '#2B1E24',
            fill: done ? c.c : '#FFFFFF', ring: done || isNext ? c.c : '#DCC4CE', locked: !manual, cursor: manual ? 'pointer' : 'default',
            toggle: () => { if (manual) this.toggleMilestone(g.id, m.id); }, aria: (manual ? (done ? 'Untick ' : 'Tick off ') : '') + this.msLabel(g, m),
            hasPill: done || isNext || !!overdue, pill: done ? 'Done' : (overdue ? 'Overdue' : 'Next'), pillBg: done ? c.t : (overdue ? '#FBE4E2' : '#F8E3EB'), pillFg: done ? c.c : (overdue ? '#B3261E' : '#7A2D4C'),
            lineTop: i === 0 ? 'transparent' : (done ? c.c : '#EBD8E0'), lineBottom: i === MS.length - 1 ? 'transparent' : (done && this.msReached(g, MS[i + 1], st0) ? c.c : '#EBD8E0') };
        });
        d.hasMs = true; d.msCount = MS.filter((m) => this.msReached(g, m, st0)).length + ' of ' + MS.length;
      }
      d.hasPlanCard = d.hasPlan || d.hasMs; d.msTopBorder = d.hasPlan ? '1px solid #F6E8ED' : 'none'; d.msTopPad = d.hasPlan ? '12px' : '0';
    }
    d.activity = [{ n: String(act.total), label: act.total === 1 ? 'Time logged' : 'Times logged' }, { n: String(act.month), label: 'This month' }, { n: act.streakText, label: 'Streak' }];
    d.badge = g.status === 'completed' ? 'Completed' : (isT ? 'Ongoing' : (st.reached ? 'Done · still tracking' : due)); d.hasBadge = !!d.badge;
    if (g.status === 'completed') { d.logLabel = 'Reopen goal'; d.log = () => this.reopen(g.id); }

    let series = [], labels = [];
    if (isT) { let run = 0; series = [0]; labels = ['Start']; g.entries.forEach((e) => { if (!g.unit || e.v != null) { run += g.unit ? e.v : 1; series.push(run); labels.push(e.d); } }); }
    else if (isC) { let run = 0; series = [0]; labels = ['Start']; g.entries.forEach((e) => { if (e.v != null) { run += e.v; series.push(run); labels.push(e.d); } }); }
    else g.entries.forEach((e) => { if (e.v != null) { series.push(e.v); labels.push(e.d); } });
    if (series.length > 14) { series = series.slice(-14); labels = labels.slice(-14); }
    if (series.length >= 2) {
      const higher = isC || isT || g.target > g.start;
      const dLo = Math.min(...series), dHi = Math.max(...series);
      const ref = isT ? dHi : g.target;
      let lo = Math.min(dLo, ref), hi = Math.max(dHi, ref);
      if (hi - lo < 1e-9) { hi = lo + 1; }
      const pad = (hi - lo) * 0.06; lo -= pad; hi += pad;
      const X0 = 44, X1 = 312, Y0 = 12, Y1 = 118;
      const y = (v) => { const n = (v - lo) / (hi - lo); return higher ? Y1 - n * (Y1 - Y0) : Y0 + n * (Y1 - Y0); };
      const step = (X1 - X0) / (series.length - 1);
      const pts = series.map((v, i) => [X0 + i * step, y(v)]);
      const worst = higher ? dLo : dHi;
      const ty = y(ref), wy = y(worst);
      d.hasChart = true; d.noChart = false;
      d.points = pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
      d.dots = pts.map((p) => 'M' + (p[0] - 3).toFixed(1) + ' ' + p[1].toFixed(1) + 'a3 3 0 1 0 6 0a3 3 0 1 0-6 0').join('');
      d.targetY = ty.toFixed(1); d.targetLabelY = (ty + 3.5).toFixed(1); d.goalLabel = isT ? (g.unit ? this.fmtNum(g, ref) : String(ref)) : this.fmtNum(g, g.target);
      d.targetStroke = isT ? 'none' : c.c;
      d.worstLabel = Math.abs(wy - ty) < 14 ? '' : this.fmtNum(g, worst); d.worstLabelY = (wy + 3.5).toFixed(1);
      d.firstDate = labels[0]; d.lastDate = labels[labels.length - 1];
      d.chartAria = isT ? 'Chart rising to ' + d.goalLabel + ' over ' + this.entriesText(st.count) : 'Chart from ' + this.fmtNum(g, series[0]) + ' to ' + this.fmtNum(g, series[series.length - 1]) + ', goal ' + this.fmtNum(g, g.target);
    }

    const members = [{ av: this.meAvatar(), name: 'You', status: isT ? this.statusText(g, st) : (isC ? st.done + ' of ' + g.target : (st.best != null ? 'Best ' + this.fmt(g, st.best) : 'No results yet')), pctStr: Math.round(pct * 100) + '%', color: c.c }];
    (g.members || []).forEach((id) => {
      const f = this.FRIENDS[id]; if (!f) return;
      const mp = (g.memberProg || {})[id] || {};
      let p = 0, status = 'No results yet';
      if (isT) { status = mp.total != null ? this.fmt(g, mp.total) + ' so far' : 'No entries yet'; }
      else if (isC) { const dn = mp.done || 0; p = Math.min(1, dn / g.target); status = dn >= g.target ? 'Goal reached' : dn + ' of ' + g.target; }
      else if (mp.best != null) {
        const s0 = mp.start != null ? mp.start : g.start, span = s0 - g.target;
        const lower = g.target < s0;
        const ok = lower ? mp.best <= g.target : mp.best >= g.target;
        p = ok ? 1 : (span === 0 ? 0 : Math.max(0, Math.min(0.99, (s0 - mp.best) / span)));
        status = ok ? 'Goal reached · ' + this.fmt(g, mp.best) : 'Best ' + this.fmt(g, mp.best);
      }
      members.push({ av: this.friendAvatar(id), name: f.first, status, pctStr: Math.round(p * 100) + '%', color: f.bg });
    });
    (g.invited || []).forEach((id) => { const f = this.FRIENDS[id]; if (f) members.push({ av: this.friendAvatar(id), name: f.first, status: 'Invite sent', pctStr: '0%', color: '#DCC4CE' }); });
    d.members = members; d.shared = members.length > 1;

    const withPhotos = g.entries.filter((e) => e.photo).slice().reverse();
    const shown = Math.max(6, s.goalPhotos || 6), rest = withPhotos.length - shown;
    d.photos = withPhotos.slice(0, shown).map((e, i) => ({ src: e.photo, alt: 'Progress photo ' + (i + 1) + ', ' + e.d, open: () => this.setState({ sheet: { type: 'photo', goalId: g.id, key: e.id } }) }));
    d.photoCount = withPhotos.length ? ' · ' + withPhotos.length : '';
    d.canMorePhotos = rest > 0; d.morePhotosLabel = 'Show ' + Math.min(12, rest) + ' more'; d.morePhotos = () => this.setState((st) => ({ goalPhotos: (st.goalPhotos || 6) + 12 }));
    d.hasPhotos = d.photos.length > 0;
    d.bigSize = String(d.big).length > 12 ? '18px' : '24px'; d.noPhotos = !d.hasPhotos;

    const bestIdx = st.best != null ? g.entries.findIndex((e) => e.v === st.best) : -1;
    const hist = g.entries.map((e, i) => {
      let text;
      if (e.v == null) text = e.photo ? 'Added a photo' : (e.note ? 'Added a note' : 'Checked in');
      else if (isT) text = '+' + this.fmt(g, e.v);
      else if (isC) text = '+' + e.v + ' ' + this.unitLabel(g, e.v);
      else text = this.fmt(g, e.v) + (i === bestIdx ? ' · best' : '');
      return { text, when: e.d, note: e.note || '', hasNote: !!e.note, photo: e.photo || '', hasPhoto: !!e.photo,
        edit: () => this.openEntry(g.id, e.id), editAria: 'Edit entry: ' + text + ', ' + e.d };
    }).reverse();
    const limit = Math.max(1, s.historyLimit || 10);
    d.history = hist.slice(0, limit); d.noHistory = hist.length === 0;
    d.canShowMore = hist.length > limit; d.moreLabel = 'Show ' + Math.min(20, hist.length - limit) + ' more';
    d.historyCount = hist.length > limit ? 'Showing ' + limit + ' of ' + hist.length : (hist.length ? hist.length + (hist.length === 1 ? ' entry' : ' entries') : '');
    return d;
  }

  renderVals() {
    const s = this.state;
    const cur = s.stack[s.stack.length - 1] || { s: 'goals' };
    const meAv = this.meAvatar();
    const view = cur.s;

    const td = this.todoVM();
    const todoLeft = td.todayLeft;
    /* tabs */
    const topTab = s.stack[0] ? s.stack[0].s : 'goals';
    const tabDefs = [
      { id: 'feed', label: 'Friends', d: 'M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M14.5 9a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M17 14c2.6 0 4.5 1.8 4.5 4.5' },
      { id: 'goals', label: 'Goals', d: this.ICONS.target },
      { id: 'todo', label: 'To-do', d: 'M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M11 6h9M11 12h9M11 18h9' }
    ];
    const tabs = tabDefs.map((t) => ({ label: t.label, iconD: t.d, color: topTab === t.id ? '#A8436A' : '#6E5560', weight: topTab === t.id ? 600 : 500,
      current: topTab === t.id ? 'page' : 'false', go: () => this.tab(t.id),
      hasBadge: (t.id === 'feed' && s.notifs.some((n) => n.unread && this.notifVisible(n))) || (t.id === 'todo' && todoLeft > 0), badge: String(t.id === 'todo' ? todoLeft : s.notifs.filter((n) => n.unread && this.notifVisible(n)).length) }));
    const chv = this.challengeVM(view === 'challenge' ? cur.id : null);
    const visN = s.notifs.filter((n) => this.notifVisible(n)), unreadN = visN.filter((n) => n.unread).length;
    const nRow = (n) => { const isPerson = !!n.who, av = isPerson ? this.friendAvatar(n.who) : this.meAvatar(), c0 = this.col(n.color || 'rose');
      return { name: isPerson ? this.friendFirst(n.who) : (n.name || ''), text: n.text, time: this.ago(n.at), unread: !!n.unread, bg: n.unread ? '#FBEEF3' : 'transparent',
        isPerson, isIcon: !isPerson, av, iconD: this.icon(n.icon || 'target'), color: c0.c, tint: c0.t, hasEmoji: !!n.emoji, emoji: n.emoji || '', hasQuote: !!n.quote, quote: n.quote || '', open: () => this.openNotif(n.id) }; };
    const ntv = { fresh: visN.filter((n) => n.unread).map(nRow), old: visN.filter((n) => !n.unread).map(nRow), hasUnread: unreadN > 0, empty: visN.length === 0,
      markAll: () => this.setState((st) => ({ notifs: st.notifs.map((x) => Object.assign({}, x, { unread: false })) })) };
    ntv.hasNew = ntv.fresh.length > 0; ntv.hasOld = ntv.old.length > 0;
    const showTabs = ['feed', 'goals', 'todo', 'detail', 'me', 'friend', 'challenge', 'badges', 'notifs'].includes(view);

    /* feed */
    const invites = s.invites.map((iv) => { const c = this.col(iv.goal.color); return { id: iv.id, title: iv.goal.title, fromName: this.friendFirst(iv.from), iconD: this.icon(iv.goal.icon), color: c.c, tint: c.t,
      view: () => this.setState((st) => ({ stack: st.stack.concat([{ s: 'invite', id: iv.id }]), inviteStart: '', inviteError: '' })),
      decline: () => this.declineInvite(iv.id), declineAria: 'Decline invite to ' + iv.goal.title }; });
    const friendsRow = [{ name: 'You', av: meAv, ring: '#2B1E24', open: () => this.go('me') }].concat(Object.keys(this.FRIENDS).map((id) => ({ name: this.FRIENDS[id].first, av: this.friendAvatar(id), ring: this.FRIENDS[id].bg, open: () => this.go('friend', id) })));
    const posts = s.posts.slice(0, s.feedLimit).map((p) => {
      const isMe = p.who === 'me', c = this.col(p.color);
      const goalExists = isMe && p.goalId && s.goals.some((g) => g.id === p.goalId);
      const sharedGoal = !isMe && p.goalId && s.goals.some((g) => g.id === p.goalId && g.members.includes(p.who));
      const count = p.cheers + (p.cheered ? 1 : 0);
      const R0 = p.reactions || {}, EM = this.REACTIONS;
      const reacts = EM.filter((e) => (R0[e] || []).length).map((e) => { const who = R0[e], on = who.includes('me');
        return { emoji: e, count: String(who.length), on: on ? 'true' : 'false', bg: on ? '#F8E3EB' : '#FFFFFF', border: on ? '#A8436A' : '#F0DCE3',
          aria: e + ' from ' + who.map((w) => w === 'me' ? 'you' : this.friendFirst(w)).join(', ') + (on ? '. Tap to remove yours' : '. Tap to add yours'), toggle: () => this.react(p.id, e) }; });
      const pickerOpen = s.reactFor === p.id;
      const rx = this.reactors(p), nm = rx.map((x) => x.who === 'me' ? 'You' : this.friendFirst(x.who));
      const whoText = nm.length === 0 ? '' : (nm.length === 1 ? nm[0] : nm.slice(0, -1).join(', ') + ' and ' + nm[nm.length - 1]) + ' reacted';
      const sure = s.postDel === p.id;
      return { mine: p.who === 'me', del: () => this.deletePost(p.id), delIcon: !sure, delLabel: sure ? 'Tap again to delete' : '', delAria: sure ? 'Tap again to delete this post' : 'Delete post: ' + p.text + ', ' + p.goalTitle,
        delPad: sure ? '14px' : '0', delBg: sure ? '#B3261E' : 'transparent', delFg: sure ? '#FFFFFF' : '#6E5560',
        hasWho: rx.length > 0, whoText, openReactors: () => this.setState({ sheet: { type: 'who', postId: p.id }, reactFor: null }),
        reacts, hasReacts: reacts.length > 0, pickerOpen, pickBg: pickerOpen ? '#F8E3EB' : '#FFFFFF', pickBorder: pickerOpen ? '#A8436A' : '#F0DCE3',
        togglePicker: () => this.setState({ reactFor: this.state.reactFor === p.id ? null : p.id }),
        picks: EM.map((e) => { const on = (R0[e] || []).includes('me'); return { emoji: e, on: on ? 'true' : 'false', bg: on ? '#F8E3EB' : 'transparent', aria: (on ? 'Remove ' : 'React with ') + e, pick: () => this.react(p.id, e, true) }; }),
        av: isMe ? meAv : this.friendAvatar(p.who), name: isMe ? 'You' : this.friendFirst(p.who), whoAria: isMe ? 'Your profile' : this.friendFirst(p.who) + '’s profile',
        text: p.text, time: this.ago(p.at), goalTitle: p.goalTitle, iconD: this.icon(p.icon), color: c.c, tint: c.t,
        hasPhoto: !!p.photo, photo: p.photo || '', photoAlt: (isMe ? 'Your' : this.friendFirst(p.who) + '’s') + ' photo for ' + p.goalTitle,
        hasStat: !p.photo && !!p.stat, statSize: (p.stat || '').length > 16 ? '22px' : '34px', statPad: p.achievement ? '70px' : '0', stat: p.stat || '', statLabel: p.statLabel || '', hasNote: !!p.note, note: p.note || '',
        isAchievement: !!p.achievement, statBg: p.achievement ? c.c : c.t, statFg: p.achievement ? '#FFFFFF' : c.c, statSub: p.achievement ? '#FFFFFF' : '#2B1E24', trophyVis: p.achievement ? 'block' : 'none', trophyD: this.ICONS.trophy,
        cheered: p.cheered ? 'true' : 'false', cheerCount: String(count), heartFill: p.cheered ? 'currentColor' : 'none',
        cheerBg: p.cheered ? '#C2416B' : '#FFFFFF', cheerColor: p.cheered ? '#FFFFFF' : '#C2416B', cheerBorder: '#C2416B',
        cheerAria: (p.cheered ? 'Remove cheer' : 'Cheer') + ', ' + count, commentCount: String(p.comments.length), commentAria: 'Comments, ' + p.comments.length,
        cheer: () => this.cheer(p.id), comment: () => this.setState({ sheet: { type: 'comments', postId: p.id }, comment: '', reactFor: null }),
        openWho: () => isMe ? this.go('me') : this.go('friend', p.who),
        openGoal: () => p.badgeId ? this.openBadge(p.badgeId, p.who) : (p.challengeId && s.challenges.some((x) => x.id === p.challengeId && (true)) ? this.go('challenge', p.challengeId) : ((goalExists || sharedGoal) ? this.go('detail', p.goalId) : (isMe ? this.go('me') : this.go('friend', p.who))))
      };
    });

    /* goals list */
    const all = s.goals.map((g) => this.goalVM(g));
    const sharedIds = s.goals.filter((g) => g.status !== 'completed' && (g.members.length || (g.invited || []).length)).map((g) => g.id);
    const chAll = s.challenges.map((c) => ({ c, info: this.chInfo(c) }));
    const chIn = (f) => chAll.filter(({ c, info }) => f === 'Active' ? !info.ended : (f === 'Shared' ? !info.ended && (c.members.length + c.invited.length) > 0 : info.ended));
    const filters = [['Active', all.filter((g) => !g.completed).length + chIn('Active').length], ['Shared', sharedIds.length + chIn('Shared').length], ['Completed', all.filter((g) => g.completed).length + chIn('Completed').length]];
    const chCards = chIn(s.goalFilter).map(({ c, info }) => {
      const cc = this.col(c.color);
      const todayItems = c.items.filter((i) => i.cadence !== 'Weekly');
      const doneToday = todayItems.filter((i) => this.chLogFor(c, i, this.today())).length;
      return { title: c.title, iconD: this.icon(c.icon), bg: cc.c, eyebrow: c.competitive ? 'Competitive' : 'Together',
        line: info.dayText + (info.ended ? ' · ' + this.shortDate(this.isoOf(this.tsOf(c.start) + (c.days - 1) * 86400000)) : '') + (c.competitive && info.started ? ' · ' + this.ordinal(info.rank) + ' of ' + info.people.length : ''),
        today: info.started && !info.ended && info.mode !== 'tasks' ? this.chToday(c, info) : info.started && !info.ended ? doneToday + ' of ' + todayItems.length + ' done today' : (info.ended ? (c.competitive ? (info.won ? (info.tied ? 'You tied for 1st' : 'You won') : '') : 'Done together') : ''),
        pctStr: Math.round((info.started ? Math.min(1, info.elapsed / c.days) : 0) * 100) + '%', people: info.people.slice(0, 4).map((p) => ({ av: p.av })),
        open: () => this.go('challenge', c.id) };
    });
    const goalFilters = filters.map(([l, n]) => ({ label: l + ' ' + n, on: s.goalFilter === l ? 'true' : 'false', bg: s.goalFilter === l ? '#2B1E24' : '#FFFFFF', fg: s.goalFilter === l ? '#FFFFFF' : '#2B1E24', border: s.goalFilter === l ? '#2B1E24' : '#E7CCD7', pick: () => this.setState({ goalFilter: l }) }));
    const goalCards = all.filter((g) => (s.goalFilter === 'Active' && !g.completed) || (s.goalFilter === 'Shared' && sharedIds.includes(g.id)) || (s.goalFilter === 'Completed' && g.completed)).sort((a, b) => (a.paused ? 1 : 0) - (b.paused ? 1 : 0));
    const emptyGoalsText = s.goalFilter === 'Active' ? 'No active goals.' : (s.goalFilter === 'Shared' ? 'No shared goals yet.' : 'No completed goals yet.');

    /* detail */
    const dGoal = view === 'detail' ? s.goals.find((g) => g.id === cur.id) : null;
    const d = this.detailVM(dGoal || (view === 'detail' ? null : null));

    /* form */
    const f = s.form, fc = this.col(f.color), isEdit = !!f.editingId;
    const editingGoal = isEdit ? s.goals.find((g) => g.id === f.editingId) : null;
    const proto = { unit: f.unit === 'other' ? f.customUnit : f.unit };
    const a = this.parseVal(proto, f.start), b = this.parseVal(proto, f.target);
    const ph = { 'min:sec': ['34:40', '30:00'], reps: ['0', '5'], kg: ['40', '60'], km: ['2', '10'], other: ['', ''] }[f.unit] || ['', ''];
    const sec = (key, summary) => ({ open: f.open === key, rot: f.open === key ? '90deg' : '0deg', summary, toggle: () => this.setForm({ open: this.state.form.open === key ? '' : key }) });
    const planPer = f.remind === 'Daily' ? 'Every day' : (f.remind === 'Off' ? 'None' : ((f.times || 1) === 1 ? 'Once a ' : (f.times || 1) + ' times a ') + (f.remind === 'Weekly' ? 'week' : 'month'));
    const msN = f.milestones.filter((m) => String(m.raw).trim()).length;
    const pickedNames = Object.keys(this.FRIENDS).filter((id) => f.members[id] || (editingGoal && (editingGoal.members.includes(id) || (editingGoal.invited || []).includes(id)))).map((id) => this.FRIENDS[id].first);
    const fv = {
      templates: this.TEMPLATES.map((t) => { const c0 = this.col(t.color), on = f.template === t.id; return { title: t.title, sub: t.sub, iconD: this.icon(t.icon), color: c0.c, tint: c0.t, on: on ? 'true' : 'false', bg: on ? c0.t : '#FFFFFF', border: on ? c0.c : '#F0DCE3', pick: () => this.applyTemplate(t.id) }; }),
      cancel: () => this.setState((st) => ({ stack: st.stack.length > 1 ? st.stack.slice(0, -1) : st.stack, form: this.blankForm(st.settings.goalsVis, {}), sheet: null })),
      heading: isEdit ? 'Edit goal' : 'New goal', title: f.title, iconD: this.icon(f.icon), color: fc.c, tint: fc.t,
      setTitle: (e) => this.setForm({ title: e.target.value }),
      openStyle: () => this.openStyle('goal'),
      kinds: [['count', 'Count up', 'books, visits'], ['measure', 'Reach a number', 'time, reps, kg'], ['track', 'Just track', 'no end goal']].map(([k, l, eg]) => ({ label: l, eg, on: f.kind === k ? 'true' : 'false', disabled: isEdit && f.kind !== k, bg: f.kind === k ? '#FFFFFF' : 'transparent', fg: isEdit && f.kind !== k ? '#9A7F8A' : '#2B1E24', cursor: isEdit ? 'default' : 'pointer', pick: () => { if (!isEdit) this.setForm({ kind: k, start: '', target: '' }); } })),
      isCount: f.kind === 'count', isMeasure: f.kind === 'measure', isTrack: f.kind === 'track',
      trackUnits: [['', 'Nothing'], ['£', '£'], ['hours', 'hours'], ['other', 'other']].map(([u, l]) => { const on = f.trackUnit === u, locked = isEdit && !on; return { label: l, on: on ? 'true' : 'false', disabled: locked, bg: on ? '#2B1E24' : '#FFFFFF', fg: on ? '#FFFFFF' : (locked ? '#9A7F8A' : '#2B1E24'), border: on ? '#2B1E24' : '#E7CCD7', cursor: locked ? 'default' : 'pointer', pick: () => { if (!isEdit) this.setForm({ trackUnit: u }); } }; }),
      isTrackOther: f.kind === 'track' && f.trackUnit === 'other',
      numMode: f.unit === 'min:sec' ? 'numeric' : 'decimal',
      target: f.target, setTarget: (e) => this.setForm({ target: f.kind === 'measure' && f.unit === 'min:sec' ? this.autoTime(e.target.value) : e.target.value }),
      countUnit: f.countUnit, setCountUnit: (e) => this.setForm({ countUnit: e.target.value }),
      units: ['min:sec', 'reps', 'kg', 'km', 'other'].map((u) => { const on = f.unit === u, locked = isEdit && !on; return { label: u === 'kg' ? s.settings.weight : (u === 'km' ? s.settings.dist : u), on: on ? 'true' : 'false', disabled: locked, bg: on ? '#2B1E24' : '#FFFFFF', fg: on ? '#FFFFFF' : (locked ? '#9A7F8A' : '#2B1E24'), border: on ? '#2B1E24' : '#E7CCD7', cursor: locked ? 'default' : 'pointer', pick: () => { if (!isEdit) this.setForm({ unit: u, start: '', target: '' }); } }; }),
      isOther: f.unit === 'other', unitLocked: isEdit, customUnit: f.customUnit, setCustomUnit: (e) => this.setForm({ customUnit: e.target.value }),
      start: f.start, setStart: (e) => this.setForm({ start: f.unit === 'min:sec' ? this.autoTime(e.target.value) : e.target.value }), startPh: ph[0], targetPh: ph[1],
      hasDirection: !isNaN(a) && !isNaN(b) && a !== b, direction: !isNaN(a) && !isNaN(b) && b < a ? 'Lower is better' : 'Higher is better',
      friends: Object.keys(this.FRIENDS).map((id) => {
        const fr = this.FRIENDS[id];
        const already = !!editingGoal && (editingGoal.members.includes(id) || (editingGoal.invited || []).includes(id));
        const on = already || !!f.members[id];
        return { name: fr.first + (already ? ' ✓' : ''), initials: fr.initials, color: fr.bg, on: on ? 'true' : 'false', disabled: already, cursor: already ? 'default' : 'pointer',
          bg: on ? '#F8E3EB' : '#FFFFFF', border: on ? '#A8436A' : '#E7CCD7', toggle: () => { if (!already) { const m = Object.assign({}, this.state.form.members, { [id]: !this.state.form.members[id] }); const any = Object.keys(m).some((k) => m[k]); this.setForm(Object.assign({ members: m }, any && this.state.form.vis === 'Only me' ? { vis: 'Members' } : {})); } } };
      }),
      vis: this.visOptions(f.vis, Object.keys(f.members).some((k) => f.members[k]) || (!!editingGoal && (editingGoal.members.length + (editingGoal.invited || []).length) > 0), (v) => this.setForm({ vis: v })),
      due: f.due, setDue: (e) => this.setForm({ due: e.target.value || '' }), hasDue: !!f.due, clearDue: () => this.setForm({ due: '' }),
      dueSec: sec('dueSec', f.due ? this.dateText(f.due) : 'No deadline'),
      planSec: sec('planSec', f.remind === 'Off' ? 'None' : (f.planText.trim() ? f.planText.trim() + ' · ' : '') + planPer),
      msSec: sec('msSec', msN ? msN + (msN === 1 ? ' milestone' : ' milestones') : 'None'),
      peopleSec: sec('peopleSec', (pickedNames.length ? pickedNames.join(', ') : 'Just me') + ' · ' + (f.vis === 'Only me' ? 'Private' : f.vis)),
      cads: [['Daily', 'Daily'], ['Weekly', 'Weekly'], ['Monthly', 'Monthly'], ['Off', 'Off']].map(([k, l]) => ({ label: l, on: f.remind === k ? 'true' : 'false', bg: f.remind === k ? '#FFFFFF' : 'transparent', pick: () => this.setForm({ remind: k }) })),
      hasTimes: f.remind === 'Weekly' || f.remind === 'Monthly', timesText: planPer, planOn: f.remind !== 'Off',
      decTimes: () => this.setForm({ times: Math.max(1, (s.form.times || 1) - 1) }), incTimes: () => this.setForm({ times: Math.min(f.remind === 'Weekly' ? 7 : 31, (s.form.times || 1) + 1) }),
      planText: f.planText, setPlanText: (e) => this.setForm({ planText: e.target.value }), planPh: f.kind === 'measure' && f.unit === 'min:sec' ? 'e.g. Go for a run' : 'e.g. Read 20 pages',
      ms: f.milestones.map((m, i) => ({ raw: m.raw, due: m.due, aria: 'Milestone ' + (i + 1), dueAria: 'Milestone ' + (i + 1) + ' date', removeAria: 'Remove milestone ' + (i + 1),
        setRaw: (e) => this.setForm({ milestones: this.state.form.milestones.map((x, j) => j === i ? Object.assign({}, x, { raw: e.target.value }) : x) }),
        setDue: (e) => this.setForm({ milestones: this.state.form.milestones.map((x, j) => j === i ? Object.assign({}, x, { due: e.target.value || '' }) : x) }),
        remove: () => this.setForm({ milestones: this.state.form.milestones.filter((x, j) => j !== i) }) })),
      addMs: () => this.setForm({ milestones: this.state.form.milestones.concat([{ id: '', raw: '', due: '', done: false, doneDate: '' }]), open: 'msSec' }),
      canSplit: f.kind !== 'track', split: () => this.splitForm(),
      msPh: f.kind === 'track' ? (f.trackUnit === '£' ? '£500 or a step' : 'A step, e.g. Launch shop') : (f.kind === 'count' ? '5 or a step' : (f.unit === 'min:sec' ? '33:00 or a step' : '8 or a step')),
      msHint: '',
      remind: f.remind, setRemind: (e) => this.setForm({ remind: e.target.value }),
      isCreate: !isEdit, addTodo: !!f.addTodo, toggleTodo: () => this.setForm({ addTodo: !s.form.addTodo }),
      canPause: isEdit && !!editingGoal && editingGoal.status !== 'completed', pauseLabel: this.isPaused(editingGoal) ? 'Resume goal' : 'Pause goal',
      pause: () => { if (!editingGoal) return; if (this.isPaused(editingGoal)) { this.resumeGoal(editingGoal.id); this.setState((st) => ({ stack: st.stack.slice(0, -1) })); } else this.setState({ sheet: { type: 'pause', goalId: editingGoal.id }, pauseOpt: '2w' }); },
      isEdit, statusLabel: editingGoal && editingGoal.status === 'completed' ? 'Reopen goal' : 'Mark as completed',
      toggleStatus: () => { if (!editingGoal) return; const done = editingGoal.status === 'completed'; this.setStatus(editingGoal.id, done ? 'active' : 'completed'); this.toast(done ? 'Goal is active again' : 'Moved to completed'); },
      del: () => this.deleteGoal(), delLabel: f.confirmDelete ? 'Tap again to delete' : 'Delete goal',
      delBg: f.confirmDelete ? '#B3261E' : '#FFFFFF', delFg: f.confirmDelete ? '#FFFFFF' : '#B3261E', delBorder: '#B3261E',
      error: f.error, saveLabel: isEdit ? 'Save changes' : 'Create goal', save: () => this.saveForm()
    };

    /* invite */
    const inv = view === 'invite' ? s.invites.find((i) => i.id === cur.id) : null;
    let ivv = { acceptLabel: 'Join goal', numMode: 'decimal', missing: view === 'invite' && !inv, present: !!inv, title: '', fromName: '', iconD: this.ICONS.target, color: '#A8436A', tint: '#F8E3EB', rows: [], isMeasure: false, start: '', startPh: '', setStart: () => {}, error: '', accept: () => {}, decline: () => {} };
    if (inv) {
      const g0 = inv.goal, c = this.col(g0.color);
      const people = inv.members.map((id) => this.friendFirst(id)).join(', ');
      ivv = Object.assign(ivv, {
        title: g0.title, fromName: this.friendFirst(inv.from), iconD: this.icon(g0.icon), color: c.c, tint: c.t,
        rows: [
          { k: 'Track by', v: g0.kind === 'count' ? 'Count up' : (g0.kind === 'track' ? 'Just track' : 'Reach a number') },
          { k: 'Target', v: inv.challenge ? '' : g0.kind === 'track' ? 'Open-ended' : this.fmt(g0, g0.target) },
          { k: 'Finish by', v: this.dateText(g0.due) },
          { k: 'Members', v: people }
        ],
        isMeasure: g0.kind === 'measure', start: s.inviteStart, startPh: this.isTime(g0) ? 'e.g. 0:45' : 'e.g. 3',
        numMode: this.isTime(g0) ? 'numeric' : 'decimal', setStart: (e) => this.setState({ inviteStart: this.isTime(g0) ? this.autoTime(e.target.value) : e.target.value, inviteError: '' }), error: s.inviteError,
        accept: () => this.acceptInvite(inv.id), decline: () => this.declineInvite(inv.id)
      });
      if (inv.challenge) { const c1 = inv.challenge; Object.assign(ivv, { acceptLabel: 'Join challenge', rows: [
        { k: 'Type', v: c1.competitive ? 'Competitive' : 'Together' }, { k: 'Length', v: c1.days + (c1.days === 1 ? ' day' : ' days') + ', from ' + this.shortDate(c1.start) },
        this.chMode(c1) === 'tasks' ? { k: 'Tasks', v: c1.items.map((x) => x.title).join(', ') } : { k: 'How to win', v: this.chRule(c1) }, { k: 'Members', v: people }] }); }
    }

    /* me */
    const badges = [];
    s.goals.forEach((g) => {
      const st = this.stats(g), c = this.col(g.color);
      if (st.reached) badges.push({ label: g.title, sub: 'Goal reached', iconD: this.ICONS.trophy, color: c.c, ring: c.t, open: () => this.celebrate({ kind: 'goal', goalId: g.id, posted: false }), aria: 'Goal reached: ' + g.title + '. Celebrate again' });
      else if (st.pct >= 0.5) badges.push({ label: g.title, sub: 'Halfway', iconD: this.icon(g.icon), color: c.c, ring: c.t, open: () => this.go('detail', g.id), aria: 'Halfway: ' + g.title });
    });
    badges.sort((x, y) => (x.sub === 'Goal reached' ? 0 : 1) - (y.sub === 'Goal reached' ? 0 : 1));
    const myPhotos = [];
    s.goals.forEach((g) => g.entries.forEach((e) => { if (e.photo) myPhotos.push({ src: e.photo, alt: 'Photo for ' + g.title + ', ' + e.d, date: e.date, open: () => this.setState({ sheet: { type: 'photo', goalId: g.id, key: e.id } }) }); }));
    const blist = this.badgeList();
    const earnedB = blist.filter((b) => b.earned), lockedB = blist.filter((b) => !b.earned);
    const M = this.myStats();
    const mm = {
      name: s.me.name.trim() || 'Your name', handle: '@' + (s.me.username || 'you'), bio: s.me.bio, hasBio: !!s.me.bio.trim(),
      stats: [{ n: String(s.goals.length + s.challenges.length), label: 'Goals' }, { n: String(M.logs), label: 'Times logged' }, { n: String(earnedB.length), label: 'Badges' }],
      badges: this.myBadgesSorted().slice(0, 3).map((b) => this.badgeTile(b, true, 'me')), hasBadges: earnedB.length > 0, badgeCount: earnedB.length + ' of ' + blist.length,
      seeAll: () => this.go('badges', 'me'), seeAllLabel: 'See all badges',
      locked: lockedB.map((b) => this.badgeTile(b, false, 'me')), showLocked: s.showLocked && lockedB.length > 0, canShowLocked: !s.showLocked && lockedB.length > 0,
      lockedLabel: 'Show ' + lockedB.length + ' to earn', toggleLocked: () => this.setState((st) => ({ showLocked: !st.showLocked })), hideLocked: () => this.setState({ showLocked: false }),
      goals: all, photos: myPhotos.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).slice(0, 9), hasPhotos: myPhotos.length > 0
    };

    /* friend */
    const fid = view === 'friend' && this.FRIENDS[cur.id] ? cur.id : '';
    const F = this.FRIENDS[fid] || { first: 'Friend', initials: '?', bg: '#55534E', goals: [], bio: '' };
    const sharedWith = s.goals.filter((g) => g.members.includes(fid));
    const frv = {
      name: F.first, av: this.friendAvatar(fid), bg: F.bg, sub: (F.goals.length + sharedWith.length) + ' goals · ' + (F.goals.filter((g) => g.pct != null && g.pct >= 1).length + sharedWith.filter((g) => { const mp = (g.memberProg || {})[fid] || {}; return g.kind === 'count' ? (mp.done || 0) >= g.target : mp.best != null && (g.target < (mp.start != null ? mp.start : g.start) ? mp.best <= g.target : mp.best >= g.target); }).length) + ' done',
      inviteLabel: 'Start a goal with ' + F.first, invite: () => this.openNew(fid),
      hasShared: sharedWith.length > 0,
      shared: sharedWith.map((g) => { const c = this.col(g.color), mp = (g.memberProg || {})[fid] || {}; let p = 0, status = '';
        if (g.kind === 'count') { p = Math.min(1, (mp.done || 0) / g.target); status = (mp.done || 0) + ' of ' + g.target; }
        else if (mp.best != null) { const s0 = mp.start != null ? mp.start : g.start; const ok = g.target < s0 ? mp.best <= g.target : mp.best >= g.target; p = ok ? 1 : Math.max(0, Math.min(0.99, (s0 - mp.best) / (s0 - g.target || 1))); status = ok ? 'Done' : 'Best ' + this.fmt(g, mp.best); }
        else status = 'Just joined';
        return { title: g.title, iconD: this.icon(g.icon), color: c.c, tint: c.t, pctStr: Math.round(p * 100) + '%', status, open: () => this.go('detail', g.id) }; }),
      badges: this.friendBadgesSorted(fid).slice(0, 3).map((b) => this.badgeTile(Object.assign({}, b, { progress: '' }), true, fid)),
      badgeCount: (this.FRIEND_BADGES[fid] || []).length + ' of ' + this.BADGES.length, seeAll: () => this.go('badges', fid), seeAllLabel: 'See all badges',
      goals: F.goals.map((g) => { const c = this.col(g.color); return { title: g.title, iconD: this.icon(g.icon), color: c.c, tint: c.t, status: g.status, hasBar: g.pct != null, pctStr: Math.round((g.pct || 0) * 100) + '%' }; })
    };

    /* settings */
    const S = s.settings;
    const setS = (patch) => this.setState((st) => ({ settings: Object.assign({}, st.settings, patch) }));
    const seg = (key, opts) => ({ isSeg: true, isToggle: false, isTime: false, opts: opts.map(([v, l]) => ({ label: l, on: S[key] === v ? 'true' : 'false', bg: S[key] === v ? '#FFFFFF' : 'transparent', pick: () => setS({ [key]: v }) })) });
    const tog = (key) => ({ isToggle: true, isSeg: false, isTime: false, opts: [], on: S[key] ? 'true' : 'false', track: S[key] ? '#A8436A' : '#9A7F8A', side: S[key] ? 'flex-end' : 'flex-start', flip: () => setS({ [key]: !this.state.settings[key] }) });
    const row = (label, r, last) => Object.assign({ label, line: last ? 'transparent' : '#F6E8ED', value: '', set: () => {}, on: 'false', track: '', side: '', flip: () => {}, opts: [] }, r);
    const stv = {
      name: s.me.name, setName: (e) => { const v = e.target.value; this.setState((st) => ({ me: Object.assign({}, st.me, { name: v }) })); },
      username: s.me.username, setUsername: (e) => { const v = e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, ''); this.setState((st) => ({ me: Object.assign({}, st.me, { username: v }) })); },
      bio: s.me.bio, setBio: (e) => { const v = e.target.value; this.setState((st) => ({ me: Object.assign({}, st.me, { bio: v }) })); },
      onPhoto: (e) => this.readPhoto(e, (src) => { this.setState((st) => ({ me: Object.assign({}, st.me, { photo: src }) })); this.toast('Photo updated'); }),
      removePhoto: () => this.setState((st) => ({ me: Object.assign({}, st.me, { photo: null }) })),
      signOut: () => this.signOut(),
      leaving: !!s.leaving, leaveClosed: !s.leaving, leavePass: s.leaving ? s.leaving.pass : '', leaveError: s.leaving ? s.leaving.error : '',
      leaveNote: 'This deletes your profile, goals, logs, posts and photos for good. Challenges you started will end for everyone.' + (s.user && s.user.owner ? ' You run this app, so nobody new can be invited until you join again with your own link.' : ''),
      leaveOpen: () => this.setState({ leaving: { pass: '', error: '' } }), leaveClose: () => this.setState({ leaving: null }), setLeavePass: (e) => this.setState({ leaving: { pass: e.target.value, error: '' } }), leaveGo: () => this.deleteAccount(),
      isOwner: !!(s.user && s.user.owner), invite: () => this.makeLink(null), hasLink: !!s.link, link: s.link ? s.link.url : '', shareLabel: navigator.share ? 'Share' : 'Copy', share: () => this.shareLink(),
      linkNote: s.link ? (s.link.name ? 'Send this to ' + s.link.name + '. It works once, for 2 days.' : 'Send this to one person. It works once, for 14 days.') : '',
      people: !s.user || !s.user.owner ? [] : Object.keys(this.FRIENDS).map((id) => { const n = this.FRIENDS[id].first, sure = s.removing === id; return { name: n, reset: () => this.makeLink(id), resetAria: 'New passcode link for ' + n,
        remove: () => { if (sure) this.removePerson(id); else this.setState({ removing: id }); }, removeLabel: sure ? 'Tap again to remove' : 'Remove', removeAria: sure ? 'Tap again to remove ' + n + ' and everything they added' : 'Remove ' + n }; }),
      sections: [
        { title: 'Privacy', rows: [
          row('New goals', seg('goalsVis', [['Friends', 'Friends'], ['Members', 'Members'], ['Only me', 'Me']])),
          row('Photos', seg('photosVis', [['Friends', 'Friends'], ['Members', 'Members'], ['Only me', 'Me']]), true)] },
        { title: 'Notifications', rows: [
          row('On this phone', { isToggle: true, isSeg: false, isTime: false, opts: [], on: s.push ? 'true' : 'false', track: s.push ? '#A8436A' : '#9A7F8A', side: s.push ? 'flex-end' : 'flex-start', flip: () => this.togglePush() }),
          row('Cheers and comments', tog('cheers')), row('Friend updates', tog('updates')), row('Shared goals', tog('sharedAct')), row('Reminders', tog('remind')),
          row('Reminder time', { isTime: true, isSeg: false, isToggle: false, value: S.time, set: (e) => setS({ time: e.target.value || '08:00' }) }, true)] },
        { title: 'Units', rows: [
          row('Weight', seg('weight', [['kg', 'kg'], ['lb', 'lb']])), row('Distance', seg('dist', [['km', 'km'], ['mi', 'mi']]), true)] }
      ]
    };


    /* sheet */
    const sh = { title: '', isLog: false, isEntry: false, isUndo: false, isComments: false, isTask: false, isCreate: false, isClog: false, isBadge: false, isPhoto: false, isPause: false, isWho: false, isStyle: false, hasIcon: false, iconD: this.ICONS.target, color: '#A8436A', tint: '#F8E3EB' };
    const udv = { text: '', back: () => {}, keep: () => {} };
    const evv = { numMode: 'decimal', when: '', goalTitle: '', whenSel: { chips: [], date: '', min: '', max: '', otherLabel: '', setDate: () => {} }, isCount: false, hasAmount: false, count: 1, countUnit: '', dec: () => {}, inc: () => {}, label: '', value: '', setValue: () => {}, placeholder: '', noPhoto: true, hasPhoto: false, photo: '', onPhoto: () => {}, removePhoto: () => {}, note: '', setNote: () => {}, error: '', save: () => {}, del: () => {}, delLabel: '', delBg: '', delFg: '' };
    const lgv = { numMode: 'decimal', when: { chips: [], date: '', min: '', max: '', otherLabel: '', setDate: () => {} }, isCount: false, isMeasure: false, hasAmount: false, count: 1, countUnit: '', dec: () => {}, inc: () => {}, label: '', value: '', setValue: () => {}, placeholder: '', hint: '', noPhoto: true, hasPhoto: false, photo: '', onPhoto: () => {}, removePhoto: () => {}, note: '', setNote: () => {}, shareText: '', error: '', save: () => {}, saveLabel: 'Save' };
    const cmv = { list: [], empty: true, text: s.comment, setText: (e) => this.setState({ comment: e.target.value }), onKey: (e) => { if (e.key === 'Enter') this.sendComment(); }, send: () => this.sendComment(), sendDisabled: !s.comment.trim(), sendBg: s.comment.trim() ? '#A8436A' : '#DDB3C4' };
    const tf = s.taskForm;
    const tkv = {
      title: tf.title, setTitle: (e) => { const v = e.target.value; this.setState((st) => ({ taskForm: Object.assign({}, st.taskForm, { title: v, error: '' }) })); },
      goals: [{ id: null, title: 'No goal', dot: '#DCC4CE' }].concat(s.goals.map((g) => ({ id: g.id, title: g.title, dot: this.col(g.color).c }))).map((g) => ({ label: g.title, dot: g.dot, on: tf.goalId === g.id ? 'true' : 'false', bg: tf.goalId === g.id ? '#F8E3EB' : '#FFFFFF', border: tf.goalId === g.id ? '#A8436A' : '#E7CCD7', pick: () => this.setState((st) => ({ taskForm: Object.assign({}, st.taskForm, { goalId: g.id }) })) })),
      date: this.isoOf(tf.day * 86400000),
      setDate: (e) => { const t = this.tsOf(e.target.value); this.setState((st) => ({ taskForm: Object.assign({}, st.taskForm, t > 0 ? { day: t / 86400000, error: '' } : { error: 'Pick a day' }) })); },
      error: tf.error, save: () => this.saveTask()
    };
    if (s.sheet && s.sheet.type === 'log') {
      const g = s.goals.find((x) => x.id === s.sheet.goalId);
      if (g) {
        const c = this.col(g.color), st = this.stats(g), L = s.log;
        Object.assign(sh, { title: g.title, isLog: true, hasIcon: true, iconD: this.icon(g.icon), color: c.c, tint: c.t });
        const setLog = (patch) => this.setState((x) => ({ log: Object.assign({}, x.log, { error: '', confirm: null }, patch) }));
        const photosOk = S.photosVis === 'Friends' || (S.photosVis === 'Members' && g.members.length > 0);
        Object.assign(lgv, {
          isCount: g.kind === 'count', isMeasure: g.kind === 'measure', hasAmount: g.kind === 'measure' || (g.kind === 'track' && !!g.unit), count: L.count, countUnit: this.unitLabel(g, L.count),
          dec: () => setLog({ count: Math.max(0, this.state.log.count - 1) }), inc: () => setLog({ count: Math.min(999, this.state.log.count + 1) }),
          label: g.kind === 'track' ? 'Amount (' + (this.isMoney(g) ? '£' : this.unitLabel(g, 2)) + '), optional' : (this.isTime(g) ? 'Time' : 'Result (' + this.unitLabel(g, 2) + ')'), value: L.value, numMode: this.isTime(g) ? 'numeric' : 'decimal', setValue: (e) => setLog({ value: this.isTime(g) ? this.autoTime(e.target.value) : e.target.value }),
          placeholder: this.isTime(g) ? 'mm:ss' : '0',
          hint: g.kind === 'track' ? (st.count ? 'Total so far ' + this.fmt(g, st.total) : 'Your first entry') : (st.best != null ? 'Best ' + this.fmt(g, st.best) + ' · goal ' + this.fmt(g, g.target) : 'Goal ' + this.fmt(g, g.target)),
          noPhoto: !L.photo, hasPhoto: !!L.photo, photo: L.photo || '',
          onPhoto: (e) => this.readPhoto(e, (src) => setLog({ photo: src })), removePhoto: () => setLog({ photo: null }),
          note: L.note, setNote: (e) => setLog({ note: e.target.value }),
          shareText: L.photo && this.canPost(g) && !photosOk ? 'Photos are private in settings' : '',
          when: this.whenVM(s.sheet.date || this.today(), this.plusDays(-1825), this.today(), (iso) => this.setState((x) => ({ sheet: Object.assign({}, x.sheet, { date: iso }) }))),
          error: L.error, save: () => this.saveLog(),
          saveLabel: L.confirm != null ? 'Yes, save it' : ((g.kind === 'count' ? L.count === 0 : !String(L.value).trim()) && !L.photo && !L.note.trim() ? 'Check in' : 'Save')
        });
      }
    } else if (s.sheet && s.sheet.type === 'entry') {
      const g = s.goals.find((x) => x.id === s.sheet.goalId);
      const e = g && g.entries.find((x) => x.id === s.sheet.entryId);
      if (e) {
        const c = this.col(g.color), F = s.entryForm;
        Object.assign(sh, { title: 'Edit entry', isEntry: true, hasIcon: true, iconD: this.icon(g.icon), color: c.c, tint: c.t });
        const setF = (patch) => this.setState((x) => ({ entryForm: Object.assign({}, x.entryForm, { error: '', confirmDelete: false }, patch) }));
        Object.assign(evv, {
          when: g.title + ' · ' + e.d, goalTitle: g.title, whenSel: this.whenVM(F.date || e.date || this.today(), this.plusDays(-1825), this.today(), (iso) => setF({ date: iso })), isCount: g.kind === 'count', hasAmount: g.kind === 'measure' || (g.kind === 'track' && !!g.unit),
          count: F.count, countUnit: this.unitLabel(g, F.count),
          dec: () => setF({ count: Math.max(0, this.state.entryForm.count - 1) }), inc: () => setF({ count: Math.min(999, this.state.entryForm.count + 1) }),
          label: g.kind === 'track' ? 'Amount (' + (this.isMoney(g) ? '£' : this.unitLabel(g, 2)) + ')' : (this.isTime(g) ? 'Time' : 'Result (' + this.unitLabel(g, 2) + ')'),
          value: F.value, numMode: this.isTime(g) ? 'numeric' : 'decimal', setValue: (ev) => setF({ value: this.isTime(g) ? this.autoTime(ev.target.value) : ev.target.value }), placeholder: this.isTime(g) ? 'mm:ss' : '0',
          noPhoto: !F.photo, hasPhoto: !!F.photo, photo: F.photo || '',
          onPhoto: (ev) => this.readPhoto(ev, (src) => setF({ photo: src })), removePhoto: () => setF({ photo: null }),
          note: F.note, setNote: (ev) => setF({ note: ev.target.value }), error: F.error,
          save: () => this.saveEntry(), del: () => this.deleteEntry(),
          delLabel: F.confirmDelete ? 'Tap again to delete' : 'Delete entry', delBg: F.confirmDelete ? '#B3261E' : '#FFFFFF', delFg: F.confirmDelete ? '#FFFFFF' : '#B3261E'
        });
      }
    } else if (s.sheet && s.sheet.type === 'undo') {
      const g = s.goals.find((x) => x.id === s.sheet.goalId);
      if (g) {
        const c = this.col(g.color);
        Object.assign(sh, { title: 'Bring this goal back?', isUndo: true, hasIcon: true, iconD: this.icon(g.icon), color: c.c, tint: c.t });
        Object.assign(udv, { text: 'Without that entry, this goal isn’t reached.', back: () => this.bringBack(g.id), keep: () => this.keepCompleted(g.id) });
      }
    } else if (s.sheet && s.sheet.type === 'comments') {
      const p = s.posts.find((x) => x.id === s.sheet.postId);
      if (p) {
        Object.assign(sh, { title: p.comments.length ? 'Comments · ' + p.comments.length : 'Comments', isComments: true });
        cmv.follow = (el) => this.followComments(el, p.comments);
        cmv.list = p.comments.map((c) => ({ canDel: c.who === 'me' || p.who === 'me', del: () => this.deleteComment(p.id, c.id), delIcon: s.postDel !== c.id, delLabel: s.postDel === c.id ? 'Delete?' : '',
          delAria: s.postDel === c.id ? 'Tap again to delete this comment' : 'Delete comment: ' + c.text, delBg: s.postDel === c.id ? '#B3261E' : 'transparent', delFg: s.postDel === c.id ? '#FFFFFF' : '#6E5560', delPad: s.postDel === c.id ? '12px' : '0', av: c.who === 'me' ? meAv : this.friendAvatar(c.who), name: c.who === 'me' ? 'You' : this.friendFirst(c.who), text: c.text }));
        cmv.empty = cmv.list.length === 0;
      }
    } else if (s.sheet && s.sheet.type === 'task') {
      Object.assign(sh, { title: 'New task', isTask: true });
    }
    let syv = { tabs: [], chips: [], groups: [], colors: [] };
    if (s.sheet && s.sheet.type === 'style') {
      const F = s.sheet.target === 'goal' ? s.form : s.cform, c = this.col(F.color);
      Object.assign(sh, { title: 'Icon and colour', isStyle: true, hasIcon: true, iconD: this.icon(F.icon), color: c.c, tint: c.t });
      syv = this.styleVM(s.sheet);
    }
    const crv = { goal: () => { const F = this.state.form; if (!F.editingId && (F.title.trim() || F.template)) this.setState((st) => ({ stack: st.stack.concat([{ s: 'new' }]), sheet: null })); else this.openNew(null); }, challenge: () => this.openNewChallenge() };
    const clv = { when: { chips: [], date: '', min: '', max: '', otherLabel: '', setDate: () => {} }, item: '', challenge: '', proof: false, photo: '', hasPhoto: false, noPhoto: true, onPhoto: () => {}, removePhoto: () => {}, note: '', setNote: () => {}, error: '', save: () => {}, label: 'Add a photo', isTotal: false, hasNote: true, value: '', unit: '', setValue: () => {}, saveLabel: 'Tick it off', canRemove: false, remove: () => {} };
    const whv = { rows: [] };
    if (s.sheet && s.sheet.type === 'who') {
      const P = s.posts.find((x) => x.id === s.sheet.postId);
      if (P) { Object.assign(sh, { title: 'Reactions', isWho: true }); whv.rows = this.reactors(P).map((x) => ({ av: x.who === 'me' ? this.meAvatar() : this.friendAvatar(x.who), name: x.who === 'me' ? 'You' : this.friendFirst(x.who), emojis: x.emojis.join(' ') })); }
    }
    const pzv = { opts: [], save: () => {} };
    if (s.sheet && s.sheet.type === 'pause') {
      const g = s.goals.find((x) => x.id === s.sheet.goalId);
      if (g) {
        const c = this.col(g.color);
        Object.assign(sh, { title: 'Pause ' + g.title, isPause: true, hasIcon: true, iconD: this.icon(g.icon), color: c.c, tint: c.t });
        const until = (n) => 'Until ' + this.shortDate(this.isoOf(this.tsOf(this.today()) + (n - 1) * 86400000));
        pzv.opts = [['1w', '1 week', until(7)], ['2w', '2 weeks', until(14)], ['1m', '1 month', until(30)], ['open', 'For now', 'Until I resume']].map(([k, l, sub]) => { const on = s.pauseOpt === k;
          return { label: l, sub, on: on ? 'true' : 'false', bg: on ? c.t : '#FFFFFF', border: on ? c.c : '#E7CCD7', pick: () => this.setState({ pauseOpt: k }) }; });
        pzv.save = () => this.pauseGoal(g.id, this.state.pauseOpt);
      }
    }
    const phv = { src: '', alt: '', av: meAv, name: '', when: '', note: '', hasNote: false, prev: () => {}, next: () => {}, noPrev: true, noNext: true, prevColor: '#B9A2AD', nextColor: '#B9A2AD' };
    if (s.sheet && s.sheet.type === 'photo' && s.sheet.goalId) {
      const g = s.goals.find((x) => x.id === s.sheet.goalId), list = g ? g.entries.filter((e) => e.photo).reverse() : [];
      const i = Math.max(0, list.findIndex((e) => e.id === s.sheet.key)), P = list[i];
      if (P) {
        const go = (j) => { if (list[j]) this.setState((st) => ({ sheet: Object.assign({}, st.sheet, { key: list[j].id }) })); };
        Object.assign(sh, { title: g.title, isPhoto: true, color: this.col(g.color).c });
        Object.assign(phv, { src: P.photo, alt: 'Progress photo, ' + P.d, name: P.v == null ? 'You' : this.entryText(g, P), when: this.dayWord(P.date) + ' · ' + (i + 1) + ' of ' + list.length, note: P.note || '', hasNote: !!P.note,
          noPrev: i === 0, noNext: i >= list.length - 1, prevColor: i === 0 ? '#B9A2AD' : '#2B1E24', nextColor: i >= list.length - 1 ? '#B9A2AD' : '#2B1E24', prev: () => go(i - 1), next: () => go(i + 1) });
      }
    } else if (s.sheet && s.sheet.type === 'photo') {
      const c = s.challenges.find((x) => x.id === s.sheet.cid);
      if (c) {
        const all = this.chPhotoList(c), list = s.sheet.who && s.sheet.who !== 'all' ? all.filter((x) => x.who === s.sheet.who) : all;
        const i = Math.max(0, list.findIndex((x) => x.key === s.sheet.key)), P = list[i];
        if (P) {
          const it = c.items.find((x) => x.id === P.itemId), dt = new Date(this.tsOf(P.date));
          const go = (j) => this.setState((st) => ({ sheet: Object.assign({}, st.sheet, { key: list[j].key }) }));
          Object.assign(sh, { title: c.title, isPhoto: true, color: this.col(c.color).c });
          Object.assign(phv, { src: P.photo, alt: 'Photo by ' + (P.who === 'me' ? 'you' : this.friendFirst(P.who)), av: P.who === 'me' ? meAv : this.friendAvatar(P.who), name: P.who === 'me' ? 'You' : this.friendFirst(P.who),
            when: 'Day ' + this.chDayNum(c, P.date) + ' · ' + this.WD[dt.getUTCDay()] + ' ' + this.dayName(dt) + (it ? ' · ' + it.title : ''), note: P.note || '', hasNote: !!P.note,
            noPrev: i === 0, noNext: i >= list.length - 1, prevColor: i === 0 ? '#B9A2AD' : '#2B1E24', nextColor: i >= list.length - 1 ? '#B9A2AD' : '#2B1E24',
            prev: () => { if (i > 0) go(i - 1); }, next: () => { if (i < list.length - 1) go(i + 1); } });
        }
      }
    }
    const bdv = { title: '', desc: '', iconD: '', bg: '', ring: '', status: '', isLocked: false, pctStr: '0%', barColor: '', others: [], hasOthers: false, noOthers: true, othersTitle: '' };
    if (s.sheet && s.sheet.type === 'create') Object.assign(sh, { title: 'Create', isCreate: true });
    if (s.sheet && s.sheet.type === 'clog') {
      const c = s.challenges.find((x) => x.id === s.sheet.cid), it = c && c.items.find((i) => i.id === s.sheet.itemId);
      if (it) {
        const cc = this.col(c.color), L = s.log;
        const setL = (patch) => this.setState((x) => ({ log: Object.assign({}, x.log, { error: '' }, patch) }));
        Object.assign(sh, { title: it.title, isClog: true, hasIcon: true, iconD: this.icon(c.icon), color: cc.c, tint: cc.t });
        Object.assign(clv, { item: it.title, challenge: c.title, proof: c.proof, photo: L.photo || '', hasPhoto: !!L.photo, noPhoto: !L.photo,
          onPhoto: (e) => this.readPhoto(e, (src) => setL({ photo: src })), removePhoto: () => setL({ photo: null }), note: L.note, setNote: (e) => setL({ note: e.target.value }),
          when: this.whenVM(s.sheet.date, c.start, this.chLastDay(c), (iso) => this.setState((x) => ({ sheet: Object.assign({}, x.sheet, { date: iso }), log: Object.assign({}, x.log, { error: '' }) }))),
          error: L.error, save: () => this.saveCLog(), label: c.proof ? 'Add your proof photo' : 'Add a photo' });
        if (this.chMode(c) === 'total') {
          const had = !!this.chLogFor(c, it, s.sheet.date);
          Object.assign(sh, { title: (had ? 'Change ' : 'Add ') + c.unit });
          Object.assign(clv, { isTotal: true, hasNote: false, noPhoto: c.proof && !L.photo, value: L.value, unit: c.unit, setValue: (e) => setL({ value: e.target.value }), saveLabel: 'Save', canRemove: had, remove: () => this.removeCTotal(c, s.sheet.date),
            when: this.whenVM(s.sheet.date, c.start, this.chLastDay(c), (iso) => {
              // Keep a number that was typed before the day was picked.
              const was = this.chLogFor(c, it, s.sheet.date), typed = L.value.trim() && L.value !== (was ? this.chNum(was.v || 0) : '');
              if (typed) this.setState((x) => ({ sheet: Object.assign({}, x.sheet, { date: iso }), log: Object.assign({}, x.log, { error: '' }) })); else this.openCTotal(c, iso);
            }) });
        }
      }
    }
    if (s.sheet && s.sheet.type === 'badge') {
      const b = this.BADGES.find((x) => x.id === s.sheet.badgeId);
      if (b) {
        const who = s.sheet.who || 'me', c = this.col(b.color);
        const mine = this.badgeList().find((x) => x.id === b.id);
        const holderEarned = who === 'me' ? mine.earned : (this.FRIEND_BADGES[who] || []).includes(b.id);
        const others = [];
        if (who !== 'me' && mine.earned) others.push({ av: meAv, name: 'You' });
        Object.keys(this.FRIENDS).forEach((id) => { if (id !== who && (this.FRIEND_BADGES[id] || []).includes(b.id)) others.push({ av: this.friendAvatar(id), name: this.FRIENDS[id].first }); });
        Object.assign(sh, { title: 'Badge', isBadge: true });
        Object.assign(bdv, { title: b.title, desc: b.desc, iconD: this.icon(b.icon), bg: holderEarned ? c.c : '#F3E4EA', fg: holderEarned ? '#FFFFFF' : '#B9A2AD', ring: holderEarned ? c.t : '#FCF5F7',
          status: who === 'me' ? (mine.earned ? 'Earned ' + this.shortDate(s.badgeDates[b.id] || this.today()) : 'Locked · ' + mine.progress) : this.friendFirst(who) + (holderEarned ? ' earned this' : ' hasn’t earned this yet') + (mine.earned ? ' · you have it too' : ' · ' + mine.progress + ' for you'),
          isLocked: who === 'me' && !mine.earned, pctStr: Math.round(mine.have / b.target * 100) + '%', barColor: c.c,
          others, hasOthers: others.length > 0, noOthers: others.length === 0, othersTitle: who === 'me' ? 'Friends who have it' : 'Also earned by' });
      }
    }
    const sheetOpen = sh.isLog || sh.isEntry || sh.isUndo || sh.isComments || sh.isTask || sh.isCreate || sh.isClog || sh.isBadge || sh.isPhoto || sh.isPause || sh.isWho || sh.isStyle;

    return {
      isFeed: view === 'feed', isGoals: view === 'goals', isTodo: view === 'todo', isDetail: view === 'detail', isNew: view === 'new',
      isInvite: view === 'invite', isMe: view === 'me', isFriend: view === 'friend', isSettings: view === 'settings', isLogin: view === 'login', isProfile: view === 'profile', pf: this.profileVM(), isChallenge: view === 'challenge', isNewChallenge: view === 'newChallenge', li: this.loginVM(),
      showTabs, tabs, back: () => this.back(), backVis: s.stack.length > 1 ? 'visible' : 'hidden',
      meAv, openMe: () => this.go('me'), openSettings: () => this.go('settings'),
      openNewGoal: () => this.setState({ sheet: { type: 'create' } }),
      invites, hasInvites: invites.length > 0, friendsRow, posts, hasOlder: s.posts.length > s.feedLimit, showOlder: () => this.setState((st) => ({ feedLimit: st.feedLimit + 30 })),
      isReordering: !!s.reordering, notReordering: !s.reordering, canReorder: s.goalFilter === 'Active' && all.filter((g) => !g.completed).length > 1,
      startReorder: () => this.setState({ reordering: true }), doneReorder: () => this.setState({ reordering: false }),
      reorderRows: (() => { const act = this.orderedActive(s.goals); return act.map((g) => { const c0 = this.col(g.color), pz = this.isPaused(g), grp = act.filter((x) => this.isPaused(x) === pz), i = grp.indexOf(g), n = grp.length;
        return { title: g.title, paused: pz, iconD: this.icon(g.icon), color: c0.c, tint: c0.t, first: i === 0, last: i === n - 1, upColor: i === 0 ? '#DCC4CE' : '#2B1E24', downColor: i === n - 1 ? '#DCC4CE' : '#2B1E24',
          upAria: 'Move ' + g.title + ' up', downAria: 'Move ' + g.title + ' down', up: () => this.moveGoal(g.id, -1), down: () => this.moveGoal(g.id, 1) }; }); })(),
      goalFilters, goalCards, chCards, noGoalCards: goalCards.length === 0 && chCards.length === 0, emptyGoalsText,
      ch: chv, fin: chv.fin, cf: this.cformVM(),
      d, f: fv, iv: ivv, mm, fr: frv, st: stv, td,
      sheetOpen, closeSheet: () => this.closeSheet(), sh, lg: lgv, ev: evv, ud: udv, cr: crv, cl: clv, bd: bdv, ph: phv, pz: pzv, wh: whv, sy: syv, nt: ntv, isNotifs: view === 'notifs', hasUnread: unreadN > 0, unreadCount: String(unreadN), bellAria: unreadN ? 'Notifications, ' + unreadN + ' new' : 'Notifications', openNotifs: () => this.go('notifs'), today: this.today(), taskMin: this.today(), ab: this.badgesVM(view === 'badges' ? cur.id : 'me'), isBadges: view === 'badges', cm: cmv, tk: tkv, cel: this.celebrationVM(),
      hasToast: !!s.toast && !sheetOpen, toast: s.toast || '', toastBottom: view === 'detail' ? '172px' : (view === 'newChallenge' ? '130px' : '') || (showTabs ? '100px' : (view === 'new' ? '130px' : '32px'))
    };
  }

  challengeVM(id) {
    const s = this.state, c = id ? s.challenges.find((x) => x.id === id) : null;
    const blank = { missing: true, present: false, title: '', iconD: this.ICONS.flame, color: '#A8436A', tint: '#F8E3EB', chips: [], dayText: '', pctStr: '0%', todayText: '', items: [], showItems: false, notActive: false, notActiveText: '',
      fin: { podium: [], team: [], collage: [], stats: [] }, finished: false, canEdit: false, edit: () => {}, ownerText: '', hasOwnerText: false, viewLabel: '', viewSub: '', noPrev: true, noNext: true, prevColor: '', nextColor: '', prevDay: () => {}, nextDay: () => {}, competitive: false, together: false, board: [], photos: [], hasPhotos: false, noDays: false, noDaysText: '', hasHistory: false, histTabs: [], showDays: false, showGallery: false, days: [], canMoreDays: false, moreDays: () => {}, moreDaysLabel: '', whoFilters: [], gallery: [], noGallery: true, canMorePhotos: false, morePhotos: () => {}, rules: [], invitedText: '', hasInvited: false, leaveLabel: '', leave: () => {}, leaveBg: '', leaveFg: '', boardTitle: '' };
    if (!c) return Object.assign(blank, { missing: !!id });
    const cc = this.col(c.color), info = this.chInfo(c), TODAY = this.today();
    const active = info.started && !info.ended, mode = info.mode, isTotal = mode === 'total', single = mode !== 'tasks';
    const lastDay = this.chLastDay(c);
    let VIEW = s.chDay && s.chDay.cid === c.id ? s.chDay.iso : TODAY;
    if (VIEW > lastDay) VIEW = lastDay; if (VIEW < c.start) VIEW = c.start;
    const stepDay = (n) => { const t = this.isoOf(this.tsOf(VIEW) + n * 86400000); if (t >= c.start && t <= lastDay) this.setState({ chDay: { cid: c.id, iso: t } }); };
    const items = c.items.map((it) => {
      const log = this.chLogFor(c, it, VIEW), done = !!log;
      return { isTick: !isTotal, isAdd: isTotal, addLabel: done ? 'Change' : 'Add', addBg: done ? '#FFFFFF' : cc.c, addFg: done ? cc.c : '#FFFFFF', title: isTotal ? (done ? this.chScore(c, log.v || 0) : 'Add your ' + c.unit) : it.title, sub: isTotal ? (done ? (log.photo ? 'Photo added' : 'Added') : (c.proof ? 'Photo needed' : 'Nothing added yet')) : done ? (log.photo ? 'Done · photo added' : 'Done') : (c.proof ? 'Photo needed' : (it.cadence === 'Weekly' ? 'Once this week' : (VIEW === TODAY ? 'Today' : 'Not done'))),
        checked: done ? 'true' : 'false', boxBg: done ? cc.c : '#FFFFFF', boxBorder: cc.c, strike: 'none', color: cc.c, aria: isTotal ? (done ? 'Change ' : 'Add ') + c.unit : (done ? 'Untick ' : 'Tick off ') + it.title,
        toggle: () => this.toggleCItem(c.id, it.id, VIEW), hasThumb: !!(log && log.photo), thumb: log && log.photo ? log.photo : '' };
    });
    const todayItems = c.items.filter((i) => i.cadence !== 'Weekly');
    const doneToday = todayItems.filter((i) => this.chLogFor(c, i, TODAY)).length;
    const board = c.competitive
      ? info.ranked.map((p) => ({ pos: String(p.place), name: p.name, value: this.chScore(c, p.score), av: p.av, bg: p.id === 'me' ? cc.t : '#FFFFFF', pctStr: Math.round(Math.min(1, p.score / info.possible) * 100) + '%', color: p.id === 'me' ? cc.c : p.color, weight: p.id === 'me' ? 700 : 500 }))
      : info.people.map((p) => ({ pos: '', name: p.name, value: Math.round(Math.min(1, p.score / info.possible) * 100) + '%', av: p.av, bg: '#FFFFFF', pctStr: Math.round(Math.min(1, p.score / info.possible) * 100) + '%', color: p.id === 'me' ? cc.c : p.color, weight: p.id === 'me' ? 700 : 500 }));
    const photos = c.logs.filter((l) => l.photo).slice().reverse().map((l, i) => ({ src: l.photo, alt: 'Proof photo ' + (i + 1) }));
    const allPh = this.chPhotoList(c), avOf = (w) => (w === 'me' ? this.meAvatar() : this.friendAvatar(w));
    const openPh = (key, who) => this.setState({ sheet: { type: 'photo', cid: c.id, key, who: who || 'all' } });
    const lastIso = lastDay;
    const dayList = [];
    if (info.started) for (let t = this.tsOf(lastIso); t >= this.tsOf(c.start); t -= 86400000) { const iso = this.isoOf(t); if (mode !== 'count' || c.logs.some((l) => l.date === iso) || allPh.some((x) => x.date === iso)) dayList.push(iso); }      // only the days that happened
    const days = dayList.slice(0, s.chDays).map((iso) => {
      const dt = new Date(this.tsOf(iso)), daily = c.items.filter((i) => i.cadence !== 'Weekly');
      const doneN = daily.filter((i) => c.logs.some((l) => l.itemId === i.id && l.date === iso)).length;
      const ph = allPh.filter((x) => x.date === iso), isToday = iso === TODAY;
      const log = single ? c.logs.find((l) => l.date === iso) : null;
      const status = isTotal ? (log ? this.chScore(c, log.v || 0) : 'Nothing added' + (isToday ? ' yet' : '')) : single ? (log ? 'Done' : 'Not ticked') : doneN === daily.length && daily.length ? 'All done' : (isToday ? doneN + ' of ' + daily.length + ' so far' : (doneN ? doneN + ' of ' + daily.length + ' done' : 'Missed'));
      return { wd: isToday ? 'Today' : this.WD[dt.getUTCDay()], dn: String(dt.getUTCDate()), mon: this.MONTHS[dt.getUTCMonth()], status: 'Day ' + this.chDayNum(c, iso) + ' · ' + status,
        statusColor: doneN === daily.length && daily.length ? cc.c : (doneN || isToday ? '#2B1E24' : single ? '#6E5560' : '#B3261E'),
        fixLabel: isTotal ? 'Add ' + c.unit : 'Catch up this day', dots: single ? [] : daily.map((i) => ({ title: i.title, bg: c.logs.some((l) => l.itemId === i.id && l.date === iso) ? cc.c : '#F3E4EA' })),
        thumbs: ph.slice(0, 2).map((x) => { const a = avOf(x.who); return { src: x.photo, alt: (x.who === 'me' ? 'Your' : this.friendFirst(x.who) + '’s') + ' photo', bg: a.bg, initials: a.initials, open: () => openPh(x.key) }; }),
        hasMore: ph.length > 2, more: '+' + (ph.length - 2), canFix: !info.ended && !isToday && mode !== 'count' && !(doneN === daily.length && daily.length), fix: () => isTotal ? this.openCTotal(c, iso) : this.setState({ chDay: { cid: c.id, iso } }) };
    });
    const people = ['all', 'me'].concat(c.members);
    const whoSel = people.includes(s.chWho) ? s.chWho : 'all';
    const galleryAll = whoSel === 'all' ? allPh : allPh.filter((x) => x.who === whoSel);
    const gallery = galleryAll.slice(0, s.chPhotos).map((x) => { const a = avOf(x.who); return { src: x.photo, alt: (x.who === 'me' ? 'Your' : this.friendFirst(x.who) + '’s') + ' photo, day ' + this.chDayNum(c, x.date), bg: a.bg, initials: a.initials, day: 'Day ' + this.chDayNum(c, x.date), open: () => openPh(x.key, whoSel) }; });
    const tab = s.chTab === 'photos' ? 'photos' : 'days';
    const fin = { eyebrow: '', heading: '', sub: '', podium: [], hasPodium: false, team: [], hasTeam: false, teamPct: '', teamDeg: '0deg', collage: [], hasCollage: false, stats: [], openGallery: () => {} };
    if (info.ended) {
      const endIso = this.isoOf(this.tsOf(c.start) + (c.days - 1) * 86400000);
      const perfectDays = dayList.filter((iso) => { const daily = c.items.filter((i) => i.cadence !== 'Weekly'); return daily.length && daily.every((i) => c.logs.some((l) => l.itemId === i.id && l.date === iso)); }).length;
      fin.collage = this.collage(allPh.map((x) => ({ src: x.photo, alt: (x.who === 'me' ? 'Your' : this.friendFirst(x.who) + '’s') + ' photo' })));
      fin.hasCollage = allPh.length > 0;
      fin.openGallery = () => this.setState({ chTab: 'photos', chWho: 'all' });
      if (c.competitive) {
        const result = this.chResult(c, info);
        const R = info.ranked, top = [R[1], R[0], R[2]].filter(Boolean), H = { 1: '96px', 2: '70px', 3: '50px' };
        fin.podium = top.map((p) => { const pos = p.place; return { av: p.av, name: p.name, pts: isTotal ? this.chBig(p.score) : this.chScore(c, p.score), pos: String(pos), h: H[pos], crown: pos === 1, weight: p.id === 'me' ? 700 : 500,
          bg: pos === 1 ? cc.c : (pos === 2 ? '#B9A2AD' : '#D9C3CC'), ring: p.id === 'me' ? cc.c : '#FFFFFF' }; });
        fin.hasPodium = true;
        Object.assign(fin, { eyebrow: 'Challenge finished · ' + this.shortDate(endIso), heading: result.heading,
          sub: result.sub,
          stats: isTotal ? [{ n: this.chBig(Math.max(0, ...c.logs.map((l) => l.v || 0))), label: 'Your best day' }, { n: this.chNum(Math.round(info.my / c.days)), label: 'Your daily average' }, { n: String(c.logs.length), label: 'Days added' }]
            : single ? [{ n: String(info.my), label: 'Your days' }, { n: this.chNum(Math.round(info.my / (c.days / 7) * 10) / 10), label: 'Your days a week' }, { n: String(allPh.length), label: 'Photos' }]
            : [{ n: String(info.my), label: 'Your points' }, { n: String(perfectDays), label: 'Perfect days' }, { n: String(allPh.length), label: 'Photos' }] });
      } else {
        const pcts = info.people.map((p) => Math.min(1, p.score / info.possible));
        const team = pcts.reduce((a, x) => a + x, 0) / Math.max(1, pcts.length);
        fin.team = info.people.map((p, i) => ({ av: p.av, name: p.name, pct: Math.round(pcts[i] * 100) + '%' }));
        Object.assign(fin, { hasTeam: true, teamPct: Math.round(team * 100) + '%', teamDeg: Math.round(team * 360) + 'deg', eyebrow: 'Challenge finished · ' + this.shortDate(endIso), heading: 'You did it together!',
          sub: c.days + ' days' + (c.members.length ? ' with ' + c.members.map((m) => this.friendFirst(m)).join(' and ') : ''),
          stats: [{ n: String(c.days), label: 'Days' }, { n: String(perfectDays), label: 'Your perfect days' }, { n: String(allPh.length), label: 'Photos' }] });
      }
    }
    const confirming = s.chConfirm === c.id, mine = c.createdBy === 'me';
    return { fin, missing: false, present: true, title: c.title, iconD: this.icon(c.icon), color: cc.c, tint: cc.t,
      chips: [c.competitive ? 'Competitive' : 'Together'].map((t) => ({ label: t })),
      dayText: info.dayText, pctStr: Math.round((info.started ? Math.min(1, info.elapsed / c.days) : 0) * 100) + '%',
      todayText: active && single ? this.chToday(c, info) : active ? doneToday + ' of ' + todayItems.length + ' done today' : (info.ended ? (c.competitive ? this.ordinal(info.rank) + ' of ' + info.people.length : 'Done together') : info.people.length + ' taking part'),
      items, showItems: active, notActive: !active && !info.ended, finished: info.ended,
      viewLabel: this.dayWord(VIEW), viewSub: 'Day ' + this.chDayNum(c, VIEW) + (single ? '' : ' · ' + items.filter((x) => x.checked === 'true').length + ' of ' + items.length + ' done'),
      noPrev: VIEW <= c.start, noNext: VIEW >= lastDay, prevColor: VIEW <= c.start ? '#DCC4CE' : '#2B1E24', nextColor: VIEW >= lastDay ? '#DCC4CE' : '#2B1E24',
      prevDay: () => stepDay(-1), nextDay: () => stepDay(1), notActiveText: info.ended ? (info.won ? 'You won!' : 'Finished') : single ? 'You can start adding on day 1.' : 'Your checklist appears on day 1.',
      competitive: c.competitive, together: !c.competitive, board, boardTitle: c.competitive ? 'Leaderboard' : 'Together',
      photos, hasPhotos: photos.length > 0, noDays: !dayList.length, noDaysText: 'Nothing ticked yet', hasHistory: info.started,
      histTabs: [['days', 'Days'], ['photos', 'Photos · ' + allPh.length]].map(([k, l]) => ({ label: l, on: tab === k ? 'true' : 'false', bg: tab === k ? '#FFFFFF' : 'transparent', pick: () => this.setState({ chTab: k }) })),
      showDays: tab === 'days', showGallery: tab === 'photos', days, canMoreDays: dayList.length > s.chDays, moreDays: () => this.setState((st) => ({ chDays: st.chDays + 7 })), moreDaysLabel: 'Show earlier days',
      whoFilters: people.map((w) => { const on = w === whoSel; const col = w === 'all' ? '#2B1E24' : avOf(w).bg; return { label: w === 'all' ? 'Everyone' : (w === 'me' ? 'You' : this.friendFirst(w)), on: on ? 'true' : 'false', bg: on ? col : '#FFFFFF', fg: on ? '#FFFFFF' : '#2B1E24', border: on ? col : '#E7CCD7', pick: () => this.setState({ chWho: w, chPhotos: 12 }) }; }),
      gallery, noGallery: gallery.length === 0, canMorePhotos: galleryAll.length > s.chPhotos, morePhotos: () => this.setState((st) => ({ chPhotos: st.chPhotos + 12 })),
      rules: single ? [{ title: this.chRule(c), cadence: isTotal ? 'Added daily' : 'Once a day' }] : c.items.map((it) => ({ title: it.title, cadence: it.cadence === 'Weekly' ? 'Weekly' : 'Daily' })),
      invitedText: c.invited.length ? 'Invite sent to ' + c.invited.map((x) => this.friendFirst(x)).join(', ') : '', hasInvited: c.invited.length > 0,
      canEdit: c.createdBy === 'me' && !info.ended, edit: () => this.openEditChallenge(c.id),
      ownerText: c.createdBy === 'me' ? '' : 'Created by ' + this.friendFirst(c.createdBy), hasOwnerText: c.createdBy !== 'me',
      leaveLabel: confirming ? 'Tap again to confirm' : (mine ? 'Delete challenge' : 'Leave challenge'), leave: () => this.leaveChallenge(c.id),
      leaveBg: confirming ? '#B3261E' : '#FFFFFF', leaveFg: confirming ? '#FFFFFF' : '#B3261E' };
  }
  cformVM() {
    const s = this.state, f = s.cform, fc = this.col(f.color);
    const T = this.chTemplates();
    const ec = f.editingId ? s.challenges.find((x) => x.id === f.editingId) : null, isEdit = !!ec;
    const started = !!ec && this.chInfo(ec).started;
    const minDays = started ? this.chInfo(ec).elapsed : 1, mode = f.mode || 'tasks';
    const already = (id) => !!ec && (ec.members.includes(id) || (ec.invited || []).includes(id));
    const picked = Object.keys(f.members).some((k) => f.members[k]) || (!!ec && (ec.members.length + (ec.invited || []).length) > 0);
    return {
      title: f.title, setTitle: (e) => this.setCForm({ title: e.target.value }), iconD: this.icon(f.icon), color: fc.c, tint: fc.t,
      templates: Object.keys(T).map((k) => { const c0 = this.col(T[k].color), on = f.template === k; return { title: T[k].label, iconD: this.icon(k === 'blank' ? 'pen' : T[k].icon), color: c0.c, tint: c0.t, on: on ? 'true' : 'false', bg: on ? c0.t : '#FFFFFF', border: on ? c0.c : '#F0DCE3',
        pick: () => this.setCForm({ template: k, title: T[k].title, icon: T[k].icon, color: T[k].color, days: T[k].days, proof: T[k].proof, competitive: T[k].competitive, mode: T[k].mode || 'tasks', what: T[k].what || '', unit: T[k].unit || '', items: (T[k].items.length ? T[k].items : [{ title: '', cadence: 'Daily' }]).map((it, i) => ({ id: 't' + k + i, title: it.title, cadence: it.cadence })) }) }; }),
      modes: [['tasks', 'Tasks'], ['count', 'Most days'], ['total', 'Highest total']].map(([k, l]) => ({ label: l, on: mode === k ? 'true' : 'false', disabled: started && mode !== k, bg: mode === k ? '#FFFFFF' : 'transparent', fg: started && mode !== k ? '#B9A2AD' : '#2B1E24', pick: () => { if (!started) this.setCForm({ mode: k }); } })),
      modeHelp: { tasks: 'Tick off a list of tasks.', count: 'Tick each day you do it. Most days wins.', total: 'Add a number each day. Highest total wins.' }[mode],
      isTasks: mode === 'tasks', isSingle: mode !== 'tasks', whatLabel: mode === 'total' ? 'What are you adding up?' : 'What counts?', whatPh: mode === 'total' ? 'e.g. steps, km or pages' : 'e.g. Gym session', whatMax: mode === 'total' ? 16 : 50,
      what: mode === 'total' ? f.unit : f.what, setWhat: (e) => this.setCForm({ [mode === 'total' ? 'unit' : 'what']: e.target.value }),
      openStyle: () => this.openStyle('challenge'),
      lengths: (mode === 'tasks' ? ['7', '21', '30', '75'] : ['7', '30', '60', '90']).map((d) => { const on = String(f.days) === d, dis = minDays > +d; return { label: d + ' days', on: on ? 'true' : 'false', disabled: dis, bg: on ? '#FFFFFF' : 'transparent', fg: dis ? '#B9A2AD' : '#2B1E24', pick: () => { if (!dis) this.setCForm({ days: d }); } }; }),
      decDays: () => this.setCForm({ days: String(Math.max(minDays, (parseInt(this.state.cform.days, 10) || 1) - 1)) }), incDays: () => this.setCForm({ days: String(Math.min(365, (parseInt(this.state.cform.days, 10) || 0) + 1)) }),
      noDec: (parseInt(f.days, 10) || 1) <= minDays, noInc: (parseInt(f.days, 10) || 0) >= 365, decColor: (parseInt(f.days, 10) || 1) <= minDays ? '#DCC4CE' : '#2B1E24', incColor: (parseInt(f.days, 10) || 0) >= 365 ? '#DCC4CE' : '#2B1E24',
      endText: /^\d+$/.test(String(f.days)) && +f.days >= 1 && !isNaN(this.tsOf(f.start)) ? 'Ends ' + this.WD[new Date(this.tsOf(f.start) + (+f.days - 1) * 86400000).getUTCDay()] + ' ' + this.shortDate(this.isoOf(this.tsOf(f.start) + (+f.days - 1) * 86400000)) : '',
      days: f.days, setDays: (e) => this.setCForm({ days: String(e.target.value || '').replace(/\D/g, '').slice(0, 3) }),
      start: f.start, setStart: (e) => this.setCForm({ start: e.target.value || '' }),
      items: f.items.map((it, i) => ({ title: it.title, placeholder: 'Task ' + (i + 1), aria: 'Task ' + (i + 1),
        setTitle: (e) => { const v = e.target.value; this.setState((st) => ({ cform: Object.assign({}, st.cform, { error: '', items: st.cform.items.map((x) => x.id === it.id ? Object.assign({}, x, { title: v }) : x) }) })); },
        cadence: it.cadence === 'Weekly' ? 'Weekly' : 'Daily', cadenceAria: 'Change how often, now ' + it.cadence.toLowerCase(),
        toggleCadence: () => this.setState((st) => ({ cform: Object.assign({}, st.cform, { items: st.cform.items.map((x) => x.id === it.id ? Object.assign({}, x, { cadence: x.cadence === 'Weekly' ? 'Daily' : 'Weekly' }) : x) }) })),
        remove: () => this.setState((st) => ({ cform: Object.assign({}, st.cform, { items: st.cform.items.length > 1 ? st.cform.items.filter((x) => x.id !== it.id) : st.cform.items }) })),
        canRemove: f.items.length > 1, removeAria: 'Remove task ' + (i + 1) })),
      addItem: () => { if (this.state.cform.items.length < 12) this.setState((st) => ({ cform: Object.assign({}, st.cform, { items: st.cform.items.concat([{ id: this.newId('i'), title: '', cadence: 'Daily' }]) }) })); },
      canAdd: f.items.length < 12,
      types: [[false, 'Together'], [true, 'Competitive']].map(([v, l]) => ({ label: l, on: f.competitive === v ? 'true' : 'false', disabled: started && f.competitive !== v, bg: f.competitive === v ? '#FFFFFF' : 'transparent', pick: () => { if (!started) this.setCForm({ competitive: v }); } })),
      proofOn: f.proof ? 'true' : 'false', proofTrack: f.proof ? fc.c : '#9A7F8A', proofSide: f.proof ? 'flex-end' : 'flex-start', flipProof: () => this.setCForm({ proof: !this.state.cform.proof }),
      friends: Object.keys(this.FRIENDS).map((id) => { const fr = this.FRIENDS[id], had = already(id), on = had || !!f.members[id];
        return { name: fr.first + (had ? ' ✓' : ''), initials: fr.initials, color: fr.bg, on: on ? 'true' : 'false', disabled: had, bg: on ? '#F8E3EB' : '#FFFFFF', border: on ? '#A8436A' : '#E7CCD7',
          toggle: () => { if (had) return; const m = Object.assign({}, this.state.cform.members, { [id]: !this.state.cform.members[id] }); const any = Object.keys(m).some((k) => m[k]); this.setCForm(Object.assign({ members: m }, any && this.state.cform.vis === 'Only me' ? { vis: 'Members' } : {})); } }; }),
      vis: this.visOptions(f.vis, picked, (v) => this.setCForm({ vis: v })),
      error: f.error, save: () => this.saveChallenge(),
      isEdit, isCreate: !isEdit, heading: isEdit ? 'Edit challenge' : 'New challenge', saveLabel: isEdit ? 'Save changes' : 'Create challenge',
      startLocked: started, editNote: started ? (mode === 'tasks' ? 'Already running: start date and type are fixed. Removing a task removes its ticks.' : 'Already running: the start date and scoring are fixed.') : '',
      del: () => { if (!this.state.cform.confirmDelete) { this.setCForm({ confirmDelete: true }); return; } const id = ec.id; this.setState((st) => ({ challenges: st.challenges.filter((x) => x.id !== id), chConfirm: null, stack: [{ s: 'goals' }], sheet: null, cform: this.blankCForm(st.settings.goalsVis) })); this.toast('Challenge deleted'); },
      delLabel: f.confirmDelete ? 'Tap again to delete' : 'Delete challenge', delBg: f.confirmDelete ? '#B3261E' : '#FFFFFF', delFg: f.confirmDelete ? '#FFFFFF' : '#B3261E'
    };
  }

  celebrationVM() {
    const s = this.state, C = s.celebrate;
    const off = { show: false, bg: '#A8436A', color: '#A8436A', iconD: this.ICONS.trophy, eyebrow: '', heading: '', title: '', stats: [], hasStats: false, confetti: [],
      primaryLabel: '', primary: () => {}, hasPrimary: false, close: () => {}, closeLabel: 'Done', asking: false, collage: [], hasCollage: false, noCollage: true, headSize: '36px', isRing: false, ringOffset: '0', ringBig: '', ringSmall: '', board: [], hasBoard: false, question: '', hasFeedLink: false, feed: () => {}, closeFn: null, setRef: () => {}, setCard: () => {} };
    if (!C) return off;
    const close = () => this.setState({ celebrate: null });
    let vm = null;
    if (C.kind === 'chHalf') {
      const c = s.challenges.find((x) => x.id === C.cid);
      if (!c) return off;
      const cc = this.col(c.color), info = this.chInfo(c), pct = Math.min(1, info.dayN / c.days);
      const board = info.ranked.map((p) => ({ pos: String(p.place), av: p.av, name: p.name, pts: this.chScore(c, p.score), weight: p.id === 'me' ? 700 : 500, bg: p.id === 'me' ? cc.t : '#FCF5F7' }));
      const teamPct = Math.round(info.people.reduce((a, p) => a + Math.min(1, p.score / info.possible), 0) / info.people.length * 100);
      vm = { bg: cc.c, color: cc.c, iconD: this.icon(c.icon), eyebrow: c.title, heading: 'You’re halfway!', headSize: '32px',
        title: info.daysLeft + (info.daysLeft === 1 ? ' day to go' : ' days to go'),
        isRing: true, noCollage: false, ringOffset: (351.86 * (1 - pct)).toFixed(2), ringBig: 'Day ' + info.dayN, ringSmall: 'of ' + c.days,
        stats: c.competitive ? [{ k: info.mode === 'total' ? 'Your ' + c.unit : info.mode === 'count' ? 'Your days' : 'Your points', v: this.chBig(info.my) }, { k: 'Place', v: this.ordinal(info.rank) + ' of ' + info.people.length }] : [{ k: 'Your tasks', v: String(info.my) }, { k: 'Done together', v: teamPct + '%' }],
        board: c.competitive ? board : [], hasBoard: c.competitive,
        primaryLabel: 'See the challenge', primary: () => { this.setState({ celebrate: null }); if (!(this.state.stack[this.state.stack.length - 1].s === 'challenge')) this.go('challenge', c.id); }, closeLabel: 'Keep going' };
    } else if (C.kind === 'chEnd') {
      const c = s.challenges.find((x) => x.id === C.cid);
      if (!c) return off;
      const cc = this.col(c.color), info = this.chInfo(c), R = this.chResult(c, info), pct = (n) => Math.round(Math.min(1, n / info.possible) * 100) + '%', alone = info.people.length === 1;
      const team = info.people.reduce((a, p) => a + Math.min(1, p.score / info.possible), 0) / info.people.length;
      const pics = c.competitive ? [] : this.chPhotoList(c).map((x) => ({ src: x.photo, alt: 'Challenge photo' }));
      vm = { bg: cc.c, color: cc.c, iconD: c.competitive && info.won ? this.ICONS.trophy : this.icon(c.icon), eyebrow: 'Challenge finished', headSize: '32px', plain: c.competitive && !info.won && !alone,
        heading: c.competitive ? R.heading : alone ? 'You finished!' : 'You did it together!', title: c.title + (c.competitive && alone ? ' · ' + R.sub : ''),
        stats: c.competitive ? [] : (alone ? [] : [{ k: 'Done together', v: Math.round(team * 100) + '%' }]).concat([{ k: 'Done by you', v: pct(info.my) }]), collage: this.collage(pics), hasCollage: pics.length > 0, noCollage: !pics.length,
        board: c.competitive && !alone ? info.ranked.slice(0, 5).map((p) => ({ pos: String(p.place), av: p.av, name: p.name, pts: this.chScore(c, p.score), weight: p.id === 'me' ? 700 : 500, bg: p.id === 'me' ? cc.t : '#FCF5F7' })) : [], hasBoard: c.competitive && !alone,
        primaryLabel: 'See the full results', primary: () => { this.setState({ celebrate: null }); const top = this.state.stack[this.state.stack.length - 1]; if (!(top.s === 'challenge' && top.id === c.id)) this.go('challenge', c.id); }, closeLabel: 'Done' };
    } else if (C.kind === 'day') {
      const c = s.challenges.find((x) => x.id === C.cid);
      if (!c) return off;
      const cc = this.col(c.color), info = this.chInfo(c);
      vm = { bg: cc.c, color: cc.c, iconD: this.icon(c.icon), eyebrow: c.title, heading: 'Day ' + info.dayN + ' done!', title: info.daysLeft + (info.daysLeft === 1 ? ' day to go' : ' days to go'),
        stats: c.competitive ? [{ k: 'Place', v: this.ordinal(info.rank) }, { k: 'Points', v: String(info.my) }] : [{ k: 'Tasks today', v: String(info.daily.length) }], primaryLabel: '', primary: close, closeLabel: 'Nice' };
    } else if (C.kind === 'friend') {
      const p = s.posts.find((x) => x.id === C.postId);
      if (!p) return off;
      const c = this.col(p.color);
      vm = { bg: c.c, color: c.c, iconD: this.ICONS.trophy, eyebrow: 'Goal reached', heading: 'Go ' + this.friendFirst(p.who) + '!', title: p.goalTitle,
        stats: p.stat && p.stat !== 'Done' ? [{ k: 'Result', v: p.stat }] : [], primaryLabel: '', primary: close };
    } else {
      const g = s.goals.find((x) => x.id === C.goalId);
      if (!g) return off;
      const c = this.col(g.color), st = this.stats(g);
      const logs = g.entries.filter((e) => e.v != null).length;
      let stats;
      if (g.kind === 'count') stats = [{ k: this.unitLabel(g, g.target), v: st.done + ' / ' + g.target }, { k: logs === 1 ? 'check-in' : 'check-ins', v: String(logs) }];
      else stats = [{ k: 'Started', v: this.fmt(g, g.start) }, { k: 'Best', v: st.best != null ? this.fmt(g, st.best) : '-' }, { k: 'Goal', v: this.fmt(g, g.target) }];
      if (C.kind === 'half') {
        const left = g.kind === 'count' ? (g.target - st.done) + ' to go' : this.fmt(g, Math.abs((st.best != null ? st.best : g.start) - g.target)) + ' to go';
        vm = { bg: c.c, color: c.c, iconD: this.icon(g.icon), eyebrow: Math.round(st.pct * 100) + '% done', heading: 'Halfway there!', title: g.title,
          stats: [{ k: 'Left', v: left }], primaryLabel: '', primary: close, closeLabel: 'Keep going' };
      } else {
        const shared = (g.members || []).length > 0;
        const toFeed = () => { this.setState({ celebrate: null, stack: [{ s: 'feed' }], sheet: null }); };
        const pics = g.entries.filter((e) => e.photo).slice().reverse().map((e) => ({ src: e.photo, alt: 'Progress photo, ' + e.d }));
        vm = { bg: c.c, color: c.c, iconD: this.ICONS.trophy, eyebrow: 'Goal reached', heading: 'You did it!', title: g.title, stats,
          primaryLabel: C.posted ? 'See it in the feed' : '', primary: toFeed, collage: this.collage(pics), hasCollage: pics.length > 0, noCollage: pics.length === 0, headSize: pics.length ? '30px' : '36px' };
        if (C.ask) Object.assign(vm, { asking: true, question: 'What next?',
          primaryLabel: 'Keep tracking', primary: () => this.keepTracking(g.id), closeLabel: 'Move to completed', closeFn: () => this.moveToCompleted(g.id),
          hasFeedLink: !!C.posted, feed: () => { this.keepTracking(g.id); toFeed(); } });
        if (!C.posted && shared) vm.title = g.title + ' · with ' + this.withText(g).replace('With ', '');
      }
    }
    const brights = ['#FFFFFF', '#F7D774', '#F6A5C0', '#A8E0D0', '#FFC59E', '#C9C2F5', '#B9E28C'];
    let seed = (C.key * 9301 + 49297) % 233280;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const confetti = [];
    for (let i = 0; i < 46; i++) {
      const round = rnd() < 0.3, w = round ? 8 : 6 + Math.round(rnd() * 6), h = round ? 8 : 10 + Math.round(rnd() * 8);
      const rot = Math.round(rnd() * 360);
      confetti.push({ x: Math.round(rnd() * 380) + 'px', y: Math.round(rnd() * 830) + 'px', w: w + 'px', h: h + 'px', r: round ? '50%' : '2px', c: brights[i % brights.length], rot: rot + 'deg', rotN: String(rot) });
    }
    vm.closeBorder = vm.asking ? '#E7CCD7' : 'transparent';
    return Object.assign(off, vm, { show: true, confetti: vm.plain ? [] : confetti, hasStats: vm.stats.length > 0, hasPrimary: !!vm.primaryLabel, close: vm.closeFn || close,
      setRef: (el) => { this._confetti = el; }, setCard: (el) => { this._celCard = el; } });
  }

  profileVM() {
    const P = this.state.profile;
    const set = (patch) => this.setState((st) => ({ profile: Object.assign({}, st.profile, { error: '' }, patch) }));
    const handle = (v) => v.toLowerCase().replace(/[^a-z0-9_.]/g, '').slice(0, 24);
    const save = () => {
      const p = this.state.profile, name = p.name.trim();
      if (!name) { set({ error: 'Add your name' }); return; }
      this.setState((st) => ({ me: { name, username: p.username || handle(name), bio: p.bio.trim(), photo: p.photo, done: true }, stack: [{ s: 'goals' }] }));
      this.toast('Welcome, ' + name.split(/\s+/)[0]);
    };
    return { name: P.name, username: P.username, bio: P.bio, error: P.error, save, key: (e) => { if (e.key === 'Enter') save(); },
      av: { initials: P.name.trim() ? this.initials(P.name) : '?', bg: '#2B1E24', photo: P.photo || '', hasPhoto: !!P.photo, noPhoto: !P.photo },
      photoLabel: P.photo ? 'Change photo' : 'Add a photo', onPhoto: (e) => this.readPhoto(e, (src) => set({ photo: src })), removePhoto: () => set({ photo: null }),
      // The username follows the name until it's typed by hand.
      setName: (e) => { const name = e.target.value; set(Object.assign({ name }, this.state.profile.own ? {} : { username: handle(name) })); },
      setUsername: (e) => { const u = handle(e.target.value); set({ username: u, own: !!u }); }, setBio: (e) => set({ bio: e.target.value }), signOut: () => this.signOut() };
  }

  loginVM() {
    const L = this.state.login, stage = L.stage, fresh = stage === 'join' || stage === 'reset';
    const set = (patch) => this.setState((st) => ({ login: Object.assign({}, st.login, { error: '' }, patch) }));
    const go = () => {
      const f = this.state.login, login = f.login.trim();
      if (stage !== 'reset' && !login) { set({ error: stage === 'join' ? 'Choose a sign-in name' : 'Enter your sign-in name' }); return; }
      if (!f.pass) { set({ error: fresh ? 'Choose a passcode' : 'Enter your passcode' }); return; }
      if (fresh && Array.from(f.pass).length < 8) { set({ error: 'Use at least 8 characters' }); return; }
      this.finishLogin(stage === 'signin' ? 'login' : stage, { login, pass: f.pass, code: f.code });
    };
    return {
      heading: stage === 'join' ? 'You’re invited' : stage === 'reset' ? 'New passcode' : 'Shared goals',
      sub: stage === 'join' ? 'Choose a name and passcode. You’ll use them to sign in.' : stage === 'reset' ? 'For ' + L.login : stage === 'wait' ? 'Checking your link…' : '', hasSub: stage !== 'signin',
      isForm: stage !== 'wait', hasLogin: stage !== 'reset', isNew: fresh, isSignIn: stage === 'signin', login: L.login, pass: L.pass, error: L.error,
      loginLabel: 'Sign-in name', passLabel: 'Passcode', passFill: fresh ? 'new-password' : 'current-password', passType: L.peek ? 'text' : 'password', shown: L.peek ? 'true' : 'false', peekLabel: L.peek ? 'Hide passcode' : 'Show passcode',
      setLogin: (e) => set({ login: e.target.value.replace(/\s/g, '') }), setPass: (e) => set({ pass: e.target.value }), peek: () => set({ peek: !L.peek }),
      key: (e) => { if (e.key === 'Enter') go(); }, go, goLabel: stage === 'join' ? 'Join' : stage === 'reset' ? 'Save and sign in' : 'Sign in'
    };
  }

  todoVM() {
    const s = this.state, T = s.todo, day = T.day || this.tsOf(this.today()) / 86400000, DAY = 86400000, TODAY = this.tsOf(this.today()) / DAY;
    const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const setTodo = (patch) => this.setState((st) => ({ todo: Object.assign({}, st.todo, patch) }));
    const utc = (d) => d * DAY, dm = (d) => new Date(d * DAY).getUTCDate(), mon = (d) => new Date(d * DAY).getUTCMonth(), yr = (d) => new Date(d * DAY).getUTCFullYear();
    const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const iso = (d) => this.isoOf(d * DAY);
    const tsOf = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
    const dowOf = (d) => new Date(utc(d)).getUTCDay();
    const shift = (d) => (dowOf(d) + 6) % 7;
    const weekStart = (d) => utc(d) - shift(d) * DAY;
    const todayTs = utc(TODAY);
    const active = s.goals.filter((g) => g.status !== 'completed' && g.remind && g.remind !== 'Off' && !this.isPaused(g));
    // A goal only shows from the period it was made in, or its first log if that's earlier.
    const from0 = (g) => tsOf(g.entries.length && g.entries[0].date < g.createdOn ? g.entries[0].date : g.createdOn) || 0;
    const byCad = (cad, d) => active.filter((g) => g.remind === cad && period(cad, d)[1] > from0(g));
    const period = (cad, d) => cad === 'Daily' ? [utc(d), utc(d) + DAY] : (cad === 'Weekly' ? [weekStart(d), weekStart(d) + 7 * DAY] : [this.monthTs(utc(d), 0), this.monthTs(utc(d), 1)]);
    const dayTitle = (d) => d === TODAY ? 'Today' : LONG[dowOf(d)] + ' ' + dm(d) + ' ' + this.MONTHS[mon(d)];
    const fmtDay = (t) => { const x = new Date(t); return x.getUTCDate() + ' ' + this.MONTHS[x.getUTCMonth()]; };

    const checkItem = (g, cad, d) => {
      const [from, to] = period(cad, d);
      const logs = g.entries.filter((e) => { const t = tsOf(e.date); return t >= from && t < to; });
      const done = logs.length > 0, last = logs[logs.length - 1];
      const future = from > todayTs;
      const c = this.col(g.color);
      const logDay = cad === 'Daily' ? d : (todayTs >= from && todayTs < to ? TODAY : d);
      const cadText = cad === 'Daily' ? 'Every day' : (cad === 'Weekly' ? 'Once a week' : 'Once a month');
      return { isCheck: true, isTask: false, title: g.title, done,
        sub: done ? 'Logged ' + this.entryText(g, last) + (cad !== 'Daily' && last.d ? ' · ' + last.d : '') : (future ? 'Upcoming' : ''),
        iconD: this.icon(g.icon), color: c.c, tint: c.t, checked: done ? 'true' : 'false', disabled: future && !done,
        boxBg: done ? c.c : '#FFFFFF', boxBorder: future && !done ? '#DCC4CE' : c.c, cursor: future && !done ? 'default' : 'pointer',
        strike: 'none', textColor: future && !done ? '#6E5560' : '#2B1E24',
        aria: done ? 'Logged ' + g.title + ', open to edit' : (future ? g.title + ', upcoming' : 'Log ' + g.title),
        toggle: () => { if (done) this.openEntry(g.id, last.id); else if (!future) this.openLog(g.id, iso(Math.min(logDay, TODAY))); },
        remove: () => {}, removeAria: '' };
    };
    const taskItem = (t) => {
      const g = s.goals.find((x) => x.id === t.goalId), c = g ? this.col(g.color) : { c: '#6E5560', t: '#F3E4EA' };
      return { isCheck: false, isTask: true, title: t.title, done: t.done, sub: g ? g.title : 'Task', iconD: '', color: c.c, tint: c.t,
        checked: t.done ? 'true' : 'false', disabled: false, boxBg: t.done ? c.c : '#FFFFFF', boxBorder: c.c, cursor: 'pointer',
        strike: t.done ? 'line-through' : 'none', textColor: t.done ? '#6E5560' : '#2B1E24', aria: t.title,
        toggle: () => this.toggleTask(t.id), remove: () => this.removeTask(t.id), removeAria: 'Remove ' + t.title };
    };
    const planItems = (g, cad, d) => {
      const N = g.times || 1;
      if (N <= 1) { const it = checkItem(g, cad, d); if (g.planText) { it.sub = it.done ? it.sub : g.title; it.title = g.planText; } return [it]; }
      const [from, to] = period(cad, d);
      const logs = g.entries.filter((e) => { const t = tsOf(e.date); return t >= from && t < to; });
      const future = from > todayTs, c = this.col(g.color);
      const logDay = todayTs >= from && todayTs < to ? TODAY : d;
      return Array.from({ length: N }, (_, k) => {
        const e = logs[k], done = !!e;
        return { isCheck: true, isTask: false, title: (g.planText || g.title) + ' · ' + (k + 1) + ' of ' + N, done,
          sub: done ? 'Logged ' + this.entryText(g, e) + (e.d ? ' · ' + e.d : '') : (future ? 'Upcoming' : (g.planText ? g.title : (cad === 'Weekly' ? 'This week' : 'This month'))),
          iconD: this.icon(g.icon), color: c.c, tint: c.t, checked: done ? 'true' : 'false', disabled: future && !done,
          boxBg: done ? c.c : '#FFFFFF', boxBorder: future && !done ? '#DCC4CE' : c.c, cursor: future && !done ? 'default' : 'pointer', strike: 'none', textColor: future && !done ? '#6E5560' : '#2B1E24',
          aria: done ? 'Logged, open to edit' : (future ? 'Upcoming' : 'Log ' + (g.planText || g.title)),
          toggle: () => { if (done) this.openEntry(g.id, e.id); else if (!future) this.openLog(g.id, iso(Math.min(logDay, TODAY))); }, remove: () => {}, removeAria: '' };
      });
    };
    const section = (title, items, keep) => ({ title, items: items.map((x) => Object.assign(x, { hasSub: !!x.sub })), keep: !!keep, isEmpty: items.length === 0, sub: items.length ? items.filter((x) => x.done).length + ' of ' + items.length + ' done' : '' });
    const dayItems = (d) => byCad('Daily', d).map((g) => planItems(g, 'Daily', d)[0]).concat(s.tasks.filter((t) => t.date === iso(d)).map(taskItem));
    const weekTitle = (d) => (todayTs >= weekStart(d) && todayTs < weekStart(d) + 7 * DAY) ? 'This week' : 'Week of ' + fmtDay(weekStart(d));
    const chItems = (c, d) => {
      const info = this.chInfo(c), cc = this.col(c.color);
      const dIdx = Math.floor((utc(d) - this.tsOf(c.start)) / DAY) + 1;
      if (dIdx < 1 || dIdx > c.days || c.status === 'finished') return null;
      const mode = this.chMode(c);
      if (mode === 'count') return null;                 // nobody goes to the gym every day, so it isn't something left to do
      const future = utc(d) > todayTs;
      return { title: c.title + ' · Day ' + dIdx, items: c.items.map((it) => {
        const dateIso = iso(it.cadence === 'Weekly' && future ? TODAY : d);
        const log = this.chLogFor(c, it, iso(d) > iso(TODAY) ? iso(TODAY) : iso(d));
        const wkFuture = it.cadence === 'Weekly' ? weekStart(d) > todayTs : future;
        const done = !!log && !(it.cadence !== 'Weekly' && future);
        return { isCheck: true, isTask: false, title: mode === 'total' ? (done ? this.chScore(c, log.v || 0) : 'Add your ' + c.unit) : it.title, done, iconD: this.icon(c.icon), color: cc.c, tint: cc.t,
          sub: done ? (log.photo ? 'Done · photo added' : 'Done') : (wkFuture ? 'Upcoming' : (c.proof ? 'Photo needed' : (it.cadence === 'Weekly' ? 'Once this week' : c.title))),
          checked: done ? 'true' : 'false', disabled: wkFuture && !done, boxBg: done ? cc.c : '#FFFFFF', boxBorder: wkFuture && !done ? '#DCC4CE' : cc.c, cursor: wkFuture && !done ? 'default' : 'pointer',
          strike: 'none', textColor: wkFuture && !done ? '#6E5560' : '#2B1E24', aria: mode === 'total' ? (done ? 'Change ' : 'Add ') + c.unit : (done ? 'Untick ' : 'Tick off ') + it.title,
          toggle: () => { if (!(wkFuture && !done)) this.toggleCItem(c.id, it.id, it.cadence === 'Weekly' ? (log ? log.date : iso(Math.min(d, TODAY))) : iso(Math.min(d, TODAY))); }, remove: () => {}, removeAria: '' };
      }) };
    };
    const chSections = (d) => s.challenges.map((c) => chItems(c, d)).filter(Boolean).map((x) => section(x.title, x.items));
    const sectionsFor = (d, withDay) => [
      withDay ? section(dayTitle(d), dayItems(d), true) : null,
      ...(withDay ? chSections(d) : []),
      section(weekTitle(d), byCad('Weekly', d).reduce((a, g) => a.concat(planItems(g, 'Weekly', d)), [])),
      section(mon(d) === mon(TODAY) && yr(d) === yr(TODAY) ? 'This month' : FULL[mon(d)], byCad('Monthly', d).reduce((a, g) => a.concat(planItems(g, 'Monthly', d)), []))
    ].filter((x) => x && (x.items.length || x.keep));

    const sections = sectionsFor(day, true);
    const all = sections.reduce((a, x) => a.concat(x.items), []);
    const todayList = sectionsFor(TODAY, true).reduce((a, x) => a.concat(x.items), []);
    const todayLeft = todayList.filter((x) => !x.done && !x.disabled).length, todayAll = todayList.length;
    const allDay = (d) => dayItems(d).concat(chSections(d).reduce((a, x) => a.concat(x.items), []));

    const weekDays = []; for (let i = 0; i < 7; i++) { weekDays.push(day - shift(day) + i); }
    let heading, sub, prev, next, prevDisabled, nextDisabled, prevAria, nextAria;
    if (T.view === 'Day') {
      heading = (day === TODAY ? 'Today' : LONG[dowOf(day)]) + ', ' + dm(day) + ' ' + this.MONTHS[mon(day)];
      sub = all.length ? all.filter((x) => x.done).length + ' of ' + all.length + ' done' : 'Nothing planned';
      prevDisabled = false; nextDisabled = false;
      prev = () => { setTodo({ day: (this.state.todo.day || TODAY) - 1 }); };
      next = () => { setTodo({ day: (this.state.todo.day || TODAY) + 1 }); };
      prevAria = 'Previous day'; nextAria = 'Next day';
    } else if (T.view === 'Week') {
      { const a = weekDays[0], b = weekDays[6]; heading = mon(a) === mon(b) ? dm(a) + '-' + dm(b) + ' ' + FULL[mon(a)] : fmtDay(utc(a)) + ' to ' + fmtDay(utc(b)); }
      const its = weekDays.reduce((a, d) => a.concat(dayItems(d)), []).concat(byCad('Weekly', day).map((g) => checkItem(g, 'Weekly', day)));
      sub = its.filter((x) => x.done).length + ' of ' + its.length + ' done';
      prevDisabled = false; nextDisabled = false;
      prev = () => setTodo({ day: (this.state.todo.day || TODAY) - 7 });
      next = () => setTodo({ day: (this.state.todo.day || TODAY) + 7 });
      prevAria = 'Previous week'; nextAria = 'Next week';
    } else {
      heading = FULL[mon(day)] + ' ' + yr(day);
      sub = '';
      prevDisabled = false; nextDisabled = false;
      prev = () => setTodo({ day: this.monthTs(utc((this.state.todo.day || TODAY)), -1) / DAY }); next = () => setTodo({ day: this.monthTs(utc((this.state.todo.day || TODAY)), 1) / DAY });
      prevAria = 'Previous month'; nextAria = 'Next month';
    }

    const week = weekDays.map((d) => { const its = allDay(d); const done = its.filter((x) => x.done).length;
      return { dow: DOW[dowOf(d)].toUpperCase(), num: String(dm(d)), count: its.length ? done + ' of ' + its.length + ' done' : 'Free day',
        summary: its.map((x) => x.title).join(' · ') || 'Nothing planned', border: d === TODAY ? '#A8436A' : '#F0DCE3', open: () => setTodo({ view: 'Day', day: d }) }; });

    const order = [1, 2, 3, 4, 5, 6, 0];
    const dows = order.map((i) => ({ label: DOW[i][0] }));
    const blank = { isDay: false, isBlank: true, label: '', aria: '', selected: 'false', bg: '', color: '', border: '', weight: 400, mark: '', markBg: '', markColor: '', open: () => {} };
    const cells = [];
    const first = this.monthTs(utc(day), 0) / DAY, end = this.monthTs(utc(day), 1) / DAY;
    for (let i = 0; i < shift(first); i++) cells.push(blank);
    for (let d = first; d < end; d++) {
      const its = allDay(d), pending = its.filter((x) => !x.done).length;
      const sel = d === day, today = d === TODAY;
      const mark = its.length === 0 ? '' : (pending ? String(pending) : '✓');
      cells.push({ isDay: true, isBlank: false, label: String(dm(d)), selected: sel ? 'true' : 'false',
        aria: dm(d) + ' ' + FULL[mon(d)] + ', ' + (its.length === 0 ? 'nothing planned' : (pending ? pending + ' of ' + its.length + ' left' : 'all ' + its.length + ' done')),
        bg: sel ? '#A8436A' : 'transparent', color: sel ? '#FFFFFF' : (d < TODAY ? '#6E5560' : '#2B1E24'), border: today && !sel ? '1.5px solid #A8436A' : 'none', weight: sel || today ? 600 : 400,
        mark, markBg: !mark ? 'transparent' : (sel ? 'rgba(255,255,255,0.25)' : (pending ? '#FBE9D2' : '#F8E3EB')), markColor: sel ? '#FFFFFF' : (pending ? '#8A4B00' : '#A8436A'),
        open: () => setTodo({ day: d }) });
    }
    while (cells.length % 7) cells.push(blank);

    return {
      views: ['Day', 'Week', 'Month'].map((v) => ({ label: v, on: T.view === v ? 'true' : 'false', bg: T.view === v ? '#FFFFFF' : 'transparent', pick: () => setTodo({ view: v }) })),
      isDay: T.view === 'Day', isWeek: T.view === 'Week', isMonth: T.view === 'Month',
      heading, sub, prev, next, prevDisabled, nextDisabled, prevAria, nextAria,
      prevColor: prevDisabled ? '#DCC4CE' : '#2B1E24', nextColor: nextDisabled ? '#DCC4CE' : '#2B1E24', navVis: 'visible',
      sections, showSections: T.view !== 'Week', empty: false,
      weekSections: sectionsFor(day, false), hasWeekSections: sectionsFor(day, false).length > 0,
      week, dows, cells, todayLeft, todayAll,
      openAdd: () => this.setState((st) => ({ sheet: { type: 'task' }, taskForm: { title: '', goalId: null, day: Math.max(st.todo.day, TODAY), error: '' } }))
    };
  }
}
