// Shared data for the expert evaluation site.
window.EVAL = {
  experts: {
    khalid:    { name: 'Khalid',    made: 'webook' },
    ammar:     { name: 'Ammar',     made: 'subscribe' },
    abdulelah: { name: 'Abdulelah', made: 'compare' }
  },
  flows: {
    webook: {
      title: 'Webook: booking match tickets',
      short: 'Webook booking',
      task: 1,
      screens: 'W1 event page · W2 choose seats · W3 log in to pay · W4 booking confirmed',
      scenario: 'You are Faisal, a 21-year-old football fan. You want 3 seats in Zone 1 for Al Ahli vs Al Taawoun on Saturday. Check the prices, choose your seats and go through to the booking confirmation. Along the way, try going back a step and changing your mind at least once.',
      goal: 'Reach "Booking confirmed" with Zone 1 × 3 seats.',
      questions: [
        ['Visibility of system status', 'On every screen I could tell which booking step I was on and what I had selected so far.'],
        ['Match between system and the real world', 'Labels such as zone names, "Choose seats" and "Log in to pay" used words I would expect on a ticketing site.'],
        ['User control and freedom', 'I could go back or leave at any step without losing my seat choice.'],
        ['Consistency and standards', 'Buttons, colours and layouts looked and behaved the same way across the four screens.'],
        ['Error prevention', 'The design helped me avoid mistakes, such as choosing the wrong zone or an unreasonable number of seats.'],
        ['Recognition rather than recall', 'The match, zone, seat count and total stayed visible, so I did not have to remember them.'],
        ['Flexibility and efficiency of use', 'I could get to the booking quickly, without logging in before I was ready to pay.'],
        ['Aesthetic and minimalist design', 'Each screen showed only the information needed for that step.'],
        ['Help users recognize, diagnose and recover from errors', 'If something went wrong (for example a zone selling out), I believe the design would tell me clearly how to fix it.'],
        ['Help and documentation', 'Key rules and help (refunds, re-entry, what happens after login) were available when I needed them.']
      ]
    },
    subscribe: {
      title: 'stc: subscribing to a plan online',
      short: 'stc subscribe',
      task: 2,
      screens: 'S0 live plans page · S1 how to subscribe · S2 choose plan · S3 your details · S4 order placed',
      scenario: 'You are Noura, a 34-year-old accountant who prefers websites to apps. Starting from stc\'s plans page, subscribe online to a plan with at least 25GB of data. You want a new number and SIM delivery to Jeddah. Use the name Sara Ahmed and the mobile number 0551234567. Try pressing Continue once before filling in the form.',
      goal: 'Reach "Your order is placed" with a 25GB+ plan and Jeddah delivery.',
      questions: [
        ['Visibility of system status', 'The progress bar and step labels showed where I was in the subscription.'],
        ['Match between system and the real world', 'The options in "How to subscribe" were described in plain words I understood.'],
        ['User control and freedom', 'I could close the pop-up, go back, or change my plan without starting over.'],
        ['Consistency and standards', 'Buttons and plan cards looked and worked the same across screens and fit the rest of stc\'s site.'],
        ['Error prevention', 'The details form helped me avoid mistakes before I pressed Continue.'],
        ['Recognition rather than recall', 'My chosen plan stayed visible while I entered my details.'],
        ['Flexibility and efficiency of use', 'The recommended online path let me subscribe in a few steps.'],
        ['Aesthetic and minimalist design', 'The screens were free of unrelated offers or clutter.'],
        ['Help users recognize, diagnose and recover from errors', 'The form\'s error messages said exactly what was wrong and how to fix it.'],
        ['Help and documentation', 'I understood what would happen after placing the order (delivery, text message).']
      ]
    },
    compare: {
      title: 'stc: comparing plans',
      short: 'stc compare',
      task: 3,
      screens: 'C1 plans with compare ticks · C2 compare hint · C3 compare table · then S3 your details',
      scenario: 'You are Abdullah, 52, and you are not very confident with websites. You want to compare mofawtar 2 lite and mofawtar 2 extra, then start subscribing to the one that gives more minutes to other networks. Try pressing "Compare now" after ticking only one plan.',
      goal: 'Reach "Your details" with mofawtar 2 extra selected.',
      questions: [
        ['Visibility of system status', 'The bottom bar clearly showed which plans I had ticked and whether I could compare yet.'],
        ['Match between system and the real world', 'Plan names and row labels (data, social media, calls) were clear and familiar.'],
        ['User control and freedom', 'I could untick plans or go back to the plan list easily.'],
        ['Consistency and standards', 'Each plan used the same name, rows and order on both the cards and the table.'],
        ['Error prevention', 'The design stopped me from comparing with only one plan.'],
        ['Recognition rather than recall', 'I could compare plans side by side without remembering details from another screen.'],
        ['Flexibility and efficiency of use', 'Going from comparing to subscribing took only a few steps.'],
        ['Aesthetic and minimalist design', 'The cards and the table showed only what is needed to decide, with nothing cut off.'],
        ['Help users recognize, diagnose and recover from errors', 'When I tried to compare too early, the message told me what to do next.'],
        ['Help and documentation', 'It was clear what values such as "Not included" and "Unlimited" mean.']
      ]
    }
  },
  likert: ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'],
  severity: ['0 · Not a problem', '1 · Cosmetic', '2 · Minor', '3 · Major', '4 · Catastrophe'],
  user: {
    // Three task orders (Latin square) so no task always comes first.
    orders: [['webook', 'subscribe', 'compare'], ['subscribe', 'compare', 'webook'], ['compare', 'webook', 'subscribe']],
    tasks: {
      webook: {
        title: 'Book match tickets on Webook',
        text: 'Book 3 seats in Zone 1 for the Al Ahli vs Al Taawoun match. You are finished when you see your booking confirmation.',
        success: s => s.scr === 'W4' && s.zone === 'z1' && s.qty === 3
      },
      subscribe: {
        title: 'Subscribe to an stc plan',
        text: 'Subscribe online to an stc plan with at least 25GB of data. You want a new number, delivered to Jeddah. Use the name Sara Ahmed and the mobile number 0551234567. You are finished when your order is placed.',
        success: s => s.scr === 'S4' && (s.plan === 'l' || s.plan === 'x') && s.city === 'Jeddah' && s.num === 'new'
      },
      compare: {
        title: 'Compare two stc plans',
        text: 'Compare the plans mofawtar 2 lite and mofawtar 2 extra. Pick the one with more minutes to other networks and start subscribing to it. You are finished when you reach the details form.',
        success: s => (s.scr === 'S3' || s.scr === 'S4') && s.plan === 'x'
      }
    },
    seq: ['Very difficult', '', '', 'Neutral', '', '', 'Very easy'],
    sus: [
      'I think that I would like to use this system frequently.',
      'I found the system unnecessarily complex.',
      'I thought the system was easy to use.',
      'I think that I would need the support of a technical person to be able to use this system.',
      'I found the various functions in this system were well integrated.',
      'I thought there was too much inconsistency in this system.',
      'I would imagine that most people would learn to use this system very quickly.',
      'I found the system very cumbersome to use.',
      'I felt very confident using the system.',
      'I needed to learn a lot of things before I could get going with this system.'
    ],
    background: [
      ['age', 'Age', ['18–24', '25–34', '35–44', '45–54', '55+']],
      ['gender', 'Gender', ['Male', 'Female', 'Prefer not to say']],
      ['tickets', 'How often do you book event tickets online?', ['Never', 'A few times a year', 'Monthly', 'Weekly']],
      ['plans', 'How often do you manage a mobile plan online (website or app)?', ['Never', 'A few times a year', 'Monthly', 'Weekly']],
      ['webook', 'Have you used Webook before?', ['Yes', 'No']],
      ['stc', 'Are you an stc customer?', ['Yes', 'No', 'Not sure']]
    ],
    susScore(a) { return a.reduce((s, v, i) => s + (i % 2 === 0 ? v - 1 : 5 - v), 0) * 2.5; }
  },
  allowed(expertId) {
    const e = this.experts[expertId];
    return e ? Object.keys(this.flows).filter(f => f !== e.made) : [];
  },
  doneKey(expertId, flowId) { return `done:${expertId}:${flowId}`; },
  isDone(expertId, flowId) { try { return localStorage.getItem(this.doneKey(expertId, flowId)) === '1'; } catch (e) { return false; } },
  markDone(expertId, flowId) { try { localStorage.setItem(this.doneKey(expertId, flowId), '1'); } catch (e) {} },
  param(name) { try { return new URLSearchParams(location.search).get(name) || ''; } catch (e) { return ''; } },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
};
