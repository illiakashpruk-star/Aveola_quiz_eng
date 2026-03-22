export const CTA_URL = 'https://aveola.live/cab/video-chat/';
export const FREE_COIN_AMOUNT = 40;
const FINAL_IMAGE_OLDER = '/final-images/hero-final.webp';
const FINAL_IMAGE_YOUNG = '/final-images/younger-final.avif';

const heroImage = 'https://images.pexels.com/photos/17767219/pexels-photo-17767219.jpeg?auto=compress&cs=tinysrgb&h=1200';

export const quizContent = {
  heroImage,
  ageQuestion: {
    id: 'age',
    headline: 'You don’t need more confidence. You just need an easier start.',
    subheadline: 'Find where connecting feels easy. It only takes 30 seconds.',
    languageHelper: 'choose lng',
    options: [
      { value: '18-24', label: '18-24' },
      { value: '25-35', label: '25-35' },
      { value: '36-55', label: '36-55' },
      { value: '55+', label: '55+' }
    ]
  },
  scaleQuestion: {
    id: 'scale',
    prompt: 'I sometimes have trouble connecting with women',
    helper: 'How much do you agree?',
    options: [
      { value: 'strongly-agree', label: '✅ Strongly agree' },
      { value: 'agree', label: '👍 Agree' },
      { value: 'not-sure', label: '🤔 Not sure' },
      { value: 'strongly-disagree', label: '👎 Strongly disagree' },
      { value: 'disagree', label: '❌ Disagree' }
    ]
  },
  branches: {
    young: {
      ages: ['18-24', '25-35'],
      interstitial: {
        body: '37 women looking for the same kind of chat are online right now.\nOne more step and you’re in.',
        button: 'Continue'
      },
      looking: {
        id: 'young-looking',
        prompt: 'What are you looking for most right now?',
        options: [
          { value: 'a1-fun-flirty', label: '🎉 Something fun and flirty' },
          { value: 'a1-fresh-connection', label: '✨ A fresh connection that feels exciting' },
          { value: 'a1-more-attention', label: '👀 More attention from women' },
          { value: 'a1-easy-meet', label: '💬 An easy way to meet someone new' },
          { value: 'a1-break-routine', label: '🔄 A better way to break the routine' }
        ]
      },
      extras: [
        {
          id: 'young-friction',
          prompt: 'What usually makes it harder to connect with women?',
          options: [
            { value: 'a3-overthink', label: '💭 I overthink the first message or first move' },
            { value: 'a3-interest-mutual', label: '❓ I’m not always sure the interest is mutual' },
            { value: 'a3-awkward-fast', label: '😬 The conversation feels awkward too fast' },
            { value: 'a3-right-vibe', label: '🎯 It’s hard to find the right vibe' },
            { value: 'a3-lose-momentum', label: '⏳ I lose momentum if it doesn’t click right away' }
          ]
        },
        {
          id: 'young-improve',
          prompt: 'What do you feel would improve this most?',
          options: [
            { value: 'a4-mutual', label: '🔐 Knowing the interest is mutual' },
            { value: 'a4-better-vibe', label: '✨ A better vibe from the start' },
            { value: 'a4-less-awkward', label: '😌 Less awkwardness' },
            { value: 'a4-more-chemistry', label: '⚡ More chemistry, less small talk' },
            { value: 'a4-easy-meet', label: '🧭 An easier way to meet the right person' }
          ]
        }
      ],
      post: [
        {
          id: 'feel-right-today',
          prompt: 'What would feel right for you today?',
          options: [
            { value: 'a-final-mutual', label: '🔐 Knowing the interest is mutual' },
            { value: 'a-final-chemistry', label: '⚡ A conversation with real chemistry' },
            { value: 'a-final-noticed', label: '👀 Feeling noticed right away' },
            { value: 'a-final-easy', label: '😌 An easy start without overthinking' },
            { value: 'a-final-worth', label: '🚀 Something that feels worth trying now' }
          ]
        },
        {
          id: 'move-forward',
          prompt: 'What would make you want to try it now?',
          options: [
            { value: 'a6-fun-low-pressure', label: '🙂 A fun, low-pressure first chat' },
            { value: 'a6-playful', label: '🔥 A more playful, intimate vibe' },
            { value: 'a6-right-vibe', label: '🎯 A space where the vibe feels right' },
            { value: 'a6-direct-attention', label: '👀 A more direct kind of attention' },
            { value: 'a6-reason-now', label: '🚀 A reason to start right now' }
          ],
          supporting: '37 women looking for the same kind of chat are online right now. One more step and you’re in.'
        }
      ]
    },
    mature: {
      ages: ['36-55', '55+'],
      interstitial: {
        body: '37 women are online now for private, personal conversations.\nYou’re one step away from joining them.',
        button: 'Continue'
      },
      looking: {
        id: 'mature-looking',
        prompt: 'What are you looking for most right now?',
        options: [
          { value: 'b1-real-conversation', label: '💬 A real conversation' },
          { value: 'b1-personal-connection', label: '🤝 A more personal connection' },
          { value: 'b1-genuine-attention', label: '👀 Attention that feels genuine' },
          { value: 'b1-easy-meet', label: '🙂 An easy way to meet someone new' },
          { value: 'b1-unwind', label: '😌 A good way to unwind without complications' }
        ]
      },
      extras: [
        {
          id: 'mature-friction',
          prompt: 'What usually makes it harder to connect with women?',
          options: [
            { value: 'b3-genuine', label: '🔎 It’s hard to find someone who feels genuine' },
            { value: 'b3-waste-time', label: '⏳ Most ways of meeting feel like a waste of time' },
            { value: 'b3-not-private', label: '🔒 It doesn’t feel private enough' },
            { value: 'b3-surface', label: '🫥 The conversation stays too surface-level' },
            { value: 'b3-awkward', label: '😬 The start can feel awkward or forced' }
          ]
        },
        {
          id: 'mature-improve',
          prompt: 'What do you feel would improve this most?',
          options: [
            { value: 'b4-personal-setting', label: '🤝 A setting that feels more personal' },
            { value: 'b4-genuine', label: '💬 A conversation that feels more genuine' },
            { value: 'b4-less-pressure', label: '😌 Less pressure from the start' },
            { value: 'b4-personal-attention', label: '👀 A more personal kind of attention' },
            { value: 'b4-better-time', label: '⏱️ A better use of my time' }
          ]
        }
      ],
      post: [
        {
          id: 'feel-right-today',
          prompt: 'What would feel right for you today?',
          options: [
            { value: 'b-final-mutual', label: '🔐 Knowing the interest is mutual' },
            { value: 'b-final-private', label: '🔒 A more private and discreet way to connect' },
            { value: 'b-final-real', label: '💬 A conversation that feels real' },
            { value: 'b-final-wanted', label: '❤️ Feeling genuinely wanted' },
            { value: 'b-final-personal', label: '🤝 Something more personal from the start' }
          ]
        },
        {
          id: 'move-forward',
          prompt: 'What would make you want to try it now?',
          options: [
            { value: 'b6-private', label: '🔒 A private one-on-one conversation' },
            { value: 'b6-playful', label: '🔥 A more playful, intimate vibe' },
            { value: 'b6-worth-time', label: '⏱️ Something that feels worth my time' },
            { value: 'b6-comfortable', label: '😌 A comfortable start without pressure' },
            { value: 'b6-discreet', label: '🕶️ A more discreet way to connect' }
          ],
          supporting: '37 women are online now for private, personal conversations. You’re one step away from joining them.'
        }
      ]
    }
  },
  finalScreens: {
    'a-final-mutual': {
      headline: 'Start where the interest goes both ways.',
      sub: 'Create your account, get 40 free Coins, and step into live chats where the spark can start faster.',
      cta: 'See Who’s Interested',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-chemistry': {
      headline: 'Start with chemistry, not just small talk.',
      sub: 'Create your account, claim 40 free Coins, and jump into live chats with more spark from the start.',
      cta: 'Start With Chemistry',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-noticed': {
      headline: 'Go where attention feels instant.',
      sub: 'Create your account, get 40 free Coins, and step into live chats where the energy starts right away.',
      cta: 'Get Noticed Now',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-easy': {
      headline: 'Don’t overthink it — just start easier.',
      sub: 'Create your account, claim 40 free Coins, and get into live chats without the usual friction.',
      cta: 'Start Easier',
      image: FINAL_IMAGE_YOUNG
    },
    'a-final-worth': {
      headline: 'This feels worth a shot.',
      sub: 'Create your account, get 40 free Coins, and see how quickly one good chat can change the mood.',
      cta: 'Try It Now',
      image: FINAL_IMAGE_YOUNG
    },
    'b-final-mutual': {
      headline: 'Start where the interest feels mutual.',
      sub: 'Create your account, get 40 free Coins, and step into one-on-one chats that feel more direct and intentional.',
      cta: 'Start now with coins',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-private': {
      headline: 'Start privately, one-on-one.',
      sub: 'Create your account, claim 40 free Coins, and explore private conversations at your own pace.',
      cta: 'Start now with coins',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-real': {
      headline: 'Start with a conversation that feels real.',
      sub: 'Create your account, get 40 free Coins, and step into one-on-one chats that feel more personal from the beginning.',
      cta: 'Start now with coins',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-wanted': {
      headline: 'Go where attention feels genuine.',
      sub: 'Create your account, claim 40 free Coins, and explore one-on-one chats that feel warmer, more direct, and more personal.',
      cta: 'Feel Wanted',
      image: FINAL_IMAGE_OLDER
    },
    'b-final-personal': {
      headline: 'Start with something more personal.',
      sub: 'Create your account, get 40 free Coins, and step into private chats that feel more direct from the first minute.',
      cta: 'Start More Personally',
      image: FINAL_IMAGE_OLDER
    },
    default: {
      headline: `${FREE_COIN_AMOUNT} free coins are ready for you`,
      sub: 'Start your first live conversation in seconds. Coins cover your first minutes so it’s zero-risk.',
      cta: 'Start now with coins',
      image: FINAL_IMAGE_OLDER
    }
  }
};
