// Sample content. Replace freely. Rows are [title, text, ...].
const DATA={
programs:[['Cubbies','Preschoolers meet God’s love through play.','🐻','cubbies'],['Sparks','Grades K–2 learn that Jesus saves.','🔥','sparks'],['T&T','Grades 3–6 dig into Truth and Training.','🧭','tnt'],['Trek','Middle schoolers face real questions.','⛰️','trek'],['Journey','High schoolers grow to lead and serve.','🚀','journey']],
events:[['Kickoff Night','Games, snacks and new friends.','Jan 9, 2027','🎈'],['AWANA Grand Prix','Build and race a wooden car.','Feb 20, 2027','🏎️'],['Bible Quiz Day','Show the verses you learned.','Mar 13, 2027','📖'],['Summer Camp','Outdoor adventure and worship.','Apr 17, 2027','🏕️']],
verses:[['John 3:16','For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'],['Psalm 119:105','Thy word is a lamp unto my feet, and a light unto my path.'],['Proverbs 3:5','Trust in the Lord with all thine heart; and lean not unto thine own understanding.']],
gallery:[['Game time','⚽'],['Singing together','🎵'],['Verse awards','🏅'],['Craft corner','🎨']], // optional 3rd value: image path
testimonials:[['Sample parent','My child now shares Bible verses at dinner.','👩'],['Sample clubber','I love the games and my leaders!','🧒'],['Sample parent','Leaders are patient and welcoming.','👨']],
team:[['Sample Name','Commander','🧑‍✈️'],['Sample Name','Secretary','🧑‍💼'],['Sample Name','Cubbies Director','🧑‍🏫'],['Sample Name','Game Leader','🤾']],
resources:['Bible Lessons','Activity Sheets','Parent Guides','Volunteer Materials','Memory Verses'].flatMap(c=>[1,2,3].map(n=>[c+' '+n,'Sample file to replace with your material.',c,'sample.txt'])),
tips:[['Listen first','Ask what your child learned before correcting.'],['Pray together','A short bedtime prayer builds a habit.']],
reading:[['Start with Jesus','Read Luke 2, John 3 and John 10.'],['Wisdom for home','Deuteronomy 6:4–9 and Proverbs 3.']],
faqs:[['What should my child bring?','A Bible, the club handbook and comfy shoes.'],['Can visitors join?','Yes. Please tell a leader on arrival.'],['How do I register?','Use the form on the Clubber Registration page.']],
devotions:[['God made you','Psalm 139:14. Thank God for one thing about each other.'],['Be kind','Ephesians 4:32. Plan one kind act.'],['Do not fear','Isaiah 41:10. Share a worry and pray.']],
news:[['Uniform reminder','Wear your club shirt at the next meeting.'],['Pick-up','Please sign out your child after club.']],
roles:[['Small group leader','Listen to verses and guide discussion.'],['Game leader','Run safe, lively game time.'],['Check-in helper','Welcome families and record attendance.']],
needs:[['Faith and character','Agree with church requirements and set a good example.'],['Child safety','Complete screening and never be alone with a child.']],
orientation:[['Jan 16, 2027','9:00 AM, Fellowship Hall (sample)'],['Feb 13, 2027','1:00 PM, Room 2 (sample)']],
training:[['Leading small groups','Sample 30-minute lesson.'],['Keeping children safe','Sample checklist and discussion.']]};
