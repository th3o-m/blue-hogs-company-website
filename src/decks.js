const decks = [
  {
    id: 'profile', title: 'The company profile', category: 'Company book', theme: 'profile',
    pages: [
      { title: 'A company built by young people.', body: 'Blue Hogs is a 100% youth-owned company in Botswana. Our starting point is a familiar one: paying for university life when essential costs arrive at different times.', image: 'hero', alt: 'Illustrative portrait of a university student holding books' },
      { title: 'Our work starts on campus.', body: 'Our current focus is providing student loans to university students. Students can contact us directly to ask about availability, eligibility and the terms that apply to their circumstances.', image: 'campus', alt: 'Students outside a university building' },
      { title: 'Looking beyond university.', body: 'Our ambition is to grow into financial advisory. For now, our attention is on student borrowing and making room for clear conversations about what a loan would mean.', image: 'study', alt: 'A student writing at a library desk' }
    ]
  },
  {
    id: 'loans', title: 'The student loan guide', category: 'Student guide', theme: 'loans',
    pages: [
      { title: 'Start with the expense.', body: 'Write down the amount you need, what it would cover and when payment is due. Separate one-off costs, such as books, from costs that return each month.', image: 'study', alt: 'Student working through notes in a library' },
      { title: 'Ask for the full picture.', body: 'Ask Blue Hogs about current availability, eligibility and required documents. Request the amount you would receive, any interest and fees, total repayment and payment dates in writing.', image: 'campus', alt: 'University buildings on a sunny day' },
      { title: 'Check the timing.', body: 'Compare the proposed repayment dates with the money you expect to have available. Ask what happens if a payment is late and keep a copy of any terms you agree to.', image: 'hero', alt: 'Student carrying books on campus' },
      { title: 'Speak with Blue Hogs.', body: 'Mention the expense and its deadline when you get in touch. The team can explain the next step for your enquiry. Keep identity documents and bank details out of your first message.', image: 'study', alt: 'A student taking notes', contact: true }
    ]
  },
  {
    id: 'planner', title: 'The semester planner', category: 'Planning notes', theme: 'planner',
    pages: [
      { title: 'Map the semester.', body: 'List the dates for fees, accommodation, books and transport. Put the amount beside each date so you can see which weeks will cost the most.', image: 'campus', alt: 'Students walking through campus' },
      { title: 'Find the gap.', body: 'Beside each expense, note the funds you expect to have by that date. The difference shows which costs still need a plan. Keep uncertain income separate from confirmed funds.', image: 'study', alt: 'A notebook open on a library desk' },
      { title: 'Make a weekly check-in.', body: 'Pick one day each week to update expenses and payment dates. If a gap appears, use the student loan guide to prepare the questions you want to ask.', image: 'hero', alt: 'University student outdoors' }
    ]
  }
];
const contact = { email: 'bluerocksgroup@gmail.com', phone: '+26774733582', displayPhone: '+267 74 733 582' };
