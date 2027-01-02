import { Brain, Moon, DollarSign, Activity, Award } from 'lucide-react';
import { format, subDays } from "date-fns";
import StatsCard from "../components/dashboard/StatsCard"
import ProgressRing from "../components/dashboard/ProgressRing"
import AchievementBadge from "../components/dashboard/AchievementBadge"
import TrendChart from "../components/shared/TrendChart"

export default function Dashboard() {

    // Mock data

    const mockMetrics = [
        {
            id: 1,
            name: "Memory Recall",
            category: "memory",
            current_value: 85,
            baseline_value: 1,
            target_value: 99,
            unit: "%"
        },
        {
            id: 2,
            name: "Sleep Quality",
            category: "sleep",
            current_value: 7.5,
            baseline_value: 7,
            target_value: 8,
            unit: "hrs"
        },
        {
            id: 3,
            name: "Net Worth",
            category: "finance",
            current_value: 35420,
            baseline_value: 10000,
            target_value: 100000,
            unit: "$"
        },
        {
            id: 4,
            name: "Memory Recall",
            category: "memory",
            current_value: 85,
            baseline_value: 70,
            target_value: 99,
            unit: "%"
        },

    ];

    // Mock data for entries
    const mockEntries = Array.from({ length: 45 }, (_, i) => ({
        id: i + 1,
        metric_id: 1,
        value: Math.floor(Math.random() * 20) + 70,
        date: format(subDays(new Date(), i), 'yyyy-MM-dd')
    }));

    // Mock data for achievements
    const mockAchievements = [
        { id: 1, title: "First Step", description: "Logged your first entry", unlocked: true, icon: "🎯"},
        { id: 2, title: "Week Warrior", description: "7-day streak", unlocked: true, icon: "🔥"},
        { id: 3, title: "Month Master", description: "30-day streak", unlocked: true, icon: "💪"},
        { id: 4, title: "Century Club", description: "100 total entries", unlocked: true, icon: "💯"},
        { id: 5, title: "Early Bird", description: "14-day streak of waking up before 8am", unlocked: true, icon: "🌅"},
        { id: 6, title: "Peak Performance", description: "50 days of reaching your daily goals", unlocked: true, icon: "🦉"},
        { id: 7, title: "Finisher", description: "Completed 10 hard goals", unlocked: true, icon: "🌟"}
    ];

    const getMetricsByCategory = (category) => {
        return mockMetrics.filter(m => m.category === category);
    };

    const getRecentEntries = (metricId, days = 7) => {
        return mockEntries
        .filter(e => e.metric_id === metricId)
        .slice(0,days)
        .reverse()
        .map(e => ({
            date: format(new Date(e.date), 'MMM dd'),
            value: e.value
        }));
    };

    const calculateProgress = (metric) => {
        if (!metric.target_value || !metric.baseline_value) return 0;
        const progress = ((metric.current_value - metric.baseline_value) / (metric.target_value - metric.baseline_value)) * 100;
        return Math.min(Math.max(progress, 0), 100);
    };

    const unlockedAchievements = mockAchievements.filter(a => a.unlocked);
    const totalXP = mockEntries.length * 10;
    const currentLevel = Math.floor(totalXP / 100) + 1;
    const currentStreak = 5;

    return (
        <div className="p-4 pb-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Welcome Section */}
                <div className="text-center py-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome Back!</h2>
                    <p className="text-gray-600">Let's make today 1% better</p>
                </div>

                {/* Progress Ring Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                    <div className="flex justify-center mb-4">
                        <ProgressRing
                            progress={Math.min((mockEntries.length / 100) * 100, 100)}
                            size={140}
                            strokeWidth={10}
                            value={`${mockEntries.length}`}
                            label="entries"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900">{currentLevel}</p>
                            <p className="text-xs text-gray-600">Level</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-orange-600">{currentStreak}</p>
                            <p className="text-xs text-gray-600">Day Streak</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">{unlockedAchievements.length}</p>
                            <p className="text-xs text-gray-600">Achievements</p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="space-y-3">
                    {getMetricsByCategory('memory').slice(0,1).map(metric => (
                        <StatsCard
                            key={metric.id}
                            title={metric.name}
                            value={metric.current_value || 0}
                            unit={metric.unit}
                            change={5}
                            icon={Brain}
                            color="from-blue-500 to-cyan-500"
                            progress={calculateProgress(metric)}
                            />
                    ))}
                    
                    {getMetricsByCategory('sleep').slice(0, 1).map(metric => (
                        <StatsCard
                            key={metric.id}
                            title={metric.name}
                            value={metric.current_value || 0}
                            unit={metric.unit}
                            change={3}
                            icon={Moon}
                            color="from-purple-500 to-indigo-500"
                            progress={calculateProgress(metric)}
                            />
                    ))}

                    {getMetricsByCategory('finance').slice(0, 1).map(metric => (
                        <StatsCard
                            key={metric.id}
                            title={metric.name}
                            value={metric.current_value || 0}
                            unit={metric.unit}
                            change={8}
                            icon={DollarSign}
                            color="from-green-500 to-emerald-500"
                            progress={calculateProgress(metric)}
                            />
                    ))}

                    {getMetricsByCategory('fitness').slice(0, 1).map(metric => (
                        <StatsCard
                            key={metric.id}
                            title={metric.name}
                            value={metric.current_value || 0}
                            unit={metric.unit}
                            change={-2}
                            icon={Activity}
                            color="from-orange-500 to-red-500"
                            progress={calculateProgress(metric)}
                            />
                    ))}
                </div>

                {/* Trend Chart */}
                {mockMetrics.length > 0 && (
                    <TrendChart
                    data={getRecentEntries(mockMetrics[0].id)}
                    title="7-Day Progress Trend"
                    color="#a855fd7"
                    />
                )}

                {/* Achievements Section */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                        <Award className="w-5 h-5 text-amber-600" />
                        <h2 className="text-lg font-bold text-gray-900">Achievements</h2>
                    </div>
                    {<div className="grid grid-cols-3 gap-3">
                        {mockAchievements.slice(0, 6).map((achievement, index) => (
                            <AchievementBadge
                            key={achievement.id}
                            achievement={achievement}
                            index={index}
                            />
                        ))} 
                    </div>}
                </div>
            </div>
        </div>
    )
}


// Need to work on moving the app into TestFlight tomorrow (11.07.2025)
// As of 11.07.2025 10:37p, I failed to move the app into TestFlight, next planned date to move it will be 11.09.2025
// As of 11.08.2025 it seems like the process to move this onto iOS app could take 1-2 months, we will begin and see how long it takes and use this as a record
// As of 11.09.2025 it seems like I need to start porting the app from React to Swift UI to get it onto TestFlight
// 11.10.2025 - Today felt like a weekend, woke up early 7:06a but didn't want to jinx the day so went back to bed until 10:30a, got a krispy kreme donut and bunt cake (saw MacGregor)
// 11.11.2025 - Did a decent amount of work, ~4 hrs, for Boosted.AI but need to start on XCode tomorrow on Mac

// Below is imported from index.html from my personal website
//11.05.2025 Todo list: Import Bio Markers into 1%
//11.14.2025 My rate of learning and development in coding is so slow
//11.15.2025 Today is my birthday, and also the first day of the Bay Area Founders Club AI Summit, I think it's an ok conference
//11.20.2025 Today I am visiting HBS, it's an interesting place. I need to get a job where it's helpful for me to come here
//11.21.2025 Still at HBS today, with Section X India
//11.22.2025 Went to Harvard v Yale today, Harvard lost 28 to 45, and saw Angela's Freestyle dance show after
//11.23.2025 Flew back to the Bay from Boston today
//11.24.2025 Friendsgiving at Dave's new house today
//11.25.2025 Return to coding tomorrow to continue building 1% iOS App and the Find Anything iOS App
//11.26.2025 Things to track for personal benchmarking: Finances (Credit Score & Net Worth), Health (Sleep, Strength, Endurance, Weight, Biomarkers from Blood Tests, Gut Test, Skin)
//11.27.2025 Today was mom's birthday and Thanksgiving - I want to find out how to find the joy in coding and how to find ways to enjoy coding and code for hours at a time
//11.28.2025 Had dinner with Angela & Dad today, want to learn more about all the fields of AI (e.g. CoT, RNN, RLHF, etc) and review code base for The Mirror Ring
//11.29.2025 Went shopping for Mom's birthday today and had dinner at VF, goal for tomorrow: wake up at 8a, read Meta casestudy, complete the four different tabs for 1%
//11.30.2025 Last day of November this year, time goes fast; today I woke up at 9a, read the Meta casestudy, but did not complete the four tabs for 1%; tomorrow I will complete the four tabs for 1%
//12.01.2025 Still didn't complete the four tabs today. Do I give up or do I push through?
//12.02.2025 
//12.04.2025 Forgot to push yesterday; I want to write for Contrary and code after work
//12.05.2025 Reached out about Contrary, need to reach out to Kyle Harrison @ Contrary, and still need to create the tabs for the app; how to find the joy in coding? 
//12.07.2025 Another day goes by...
//12.08.2025 Another day...
//12.09.2025 How to deal with tasks and relationships in a high quality, low stress, and fast way?
//12.10.2025 Flip a coin?
//12.12.2025 Need to sign up for Stanford classes and add two more tabs tomorrow
//12.13.2025 Need to sign up for Stanford classes, add two more tabs, and complete five more companies tomorrow
//12.14.2025 Completed five more companies, signed up for Quantum Mechanics for Scientists and Engineers, and still need to complete two more tabs. Tasks tomorrow: complete five more companies and complete two tabs
//12.15.2025 Completed five more companies, still need to complete two tabs
//12.16.2025 Same story again, completed five more companies, still need to complete two tabs
//12.17.2025 Why is it so hard to keep doing things consistently while traveling? Did not complete five company analysis or code today
//12.18.2025 It's very hard to do work on the go, as of today, I owe 10 company analyses and two days of coding
//12.19.2025 As of today I owe 15 company analyses and 3 days of coding
//12.20.2025 As of today I owe 20 company analyses and 4 days of coding
//12.21.2025 As of today I owe 25 company analyses and 5 days of coding
//12.22.2025 As of today I owe 30 company analyses and 6 days of coding
//12.23.2025 As of today I owe 35 company analyses and 7 days of coding
//12.24.2025 It's Christmas Eve today, and I owe 40 company analyses and 8 days of coding
//12.25.2025 It's Christmas day today, and I owe 45 company analyses and 9 days of coding
//12.26.2025 As of today I owe 50 company analyses and 10 days of coding
//12.27.2025 As of today I owe 28 (50-27+5) company analyses
//12.28.2025 As of today I owe 19 (28-14+5) company analyses
//12.29.2025 As of today I owe 9 (19-15+5) company analyses
//12.30.2025 I finished my AI company analyses today, back to coding tomorrow
//12.31.2025 It is New Year's Eve, back to coding today
//01.01.2026 It is a New Year, filling out GSB application today and iterating home tab
//01.02.2026 Iterating GSB app and helped mom - time goes by so fast
//01.03.2026 It is the 3rd already, wow, working on GSB app, will finish writing both essays
//01.04.2026 Finish GSB app
//01.05.2026 Angela's birthday, GSB app in progress still, the WMM most essay is very difficult to write well
//01.06.2026 Super busy day, 5:25a-11:00p, went to HBS breakfast, listed to GSB MSx presentation, finalized accounting for November, cancelled plastic surgery appointment, started Henkel slides, but did not complete the most important task which are the GSB essays
//01.07.2026 Missed the Round 1 GSB deadline
//01.08.2026 Met with Jerry Wu today and reformatted Henkel slides for Boost Engines
//01.09.2026 Need to finish GSB essays, Henkel slides, and think about Halluminate opportunity
//01.10.2026 Completed 70% of Henkel slides
//01.11.2026 Called Iris Duong, met with Shihao Cao, catch up on Henkel presentation, and had Angela's 22nd birthday dinner with dad today
//01.12.2026 Worked on Henkel presentation and got Opzelura prescription finalized (applied and received $0 copay and should arrive on Friday, January 16th)
//01.13.2026 Flying to LA to meet with Henkel
//01.14.2026 Presented to Henkel today
//01.15.2026 Flew back to the Bay today
//01.16.2026 Saw Eric Schmidt, had dinner with Jerry, and met with Sean today
//01.17.2026 Grandpa Merkle passed away today; dropped Angela off at the airport for her final undergraduate semester
//01.18.2026 Shot balls at the range with Sophia, finalized work trial with Jerry, and took redeye to Palm Beach
//01.19.2026 Arrived at Roger's 2026 Founders Summit today, and met with !Athena but Samantha
//01.20.2026 Day two of Roger's conference, learned that I will need to fly to Arizona to help Matt after the conference
//01.21.2026 Day three of Roger's conference, called Maverick and Rob, and had dinner with Kush
//01.22.2026 Crashed at Ross' apartment in Brickell last night and flew to Arizona to help mom and Matt today
//01.23.2026 Second day in Phoenix, it's heartwrenchingly joyous to know that grandpa Merkle lived an incredible life right to the very end and that he was loved by so many
//01.24.2026 Third day in Phoenix, got the UHaul today and packed some of the boxes into the truck, got dinner with John and Diane (very nice people) at Texas Roadhouse, the Prime Rib and Sweet Potato (with Cinnamon and Brown Sugar) was amazing
//01.25.2026 Introduced Sean and Noah yesterday, flew back to the Bay today
//01.26.2026 Starting working with Halluminate today and went to the Quantum Computing Panel at the British Consulate where I saw Jen from Cambridge again
//01.27.2026 Second day at Halluminate, started outreach today to SMEs and strategy docs, got my prescriptions refilled today and completed HBS financial aid calculator
//01.28.2026 Third day at Halluminate: received 13 models from Arielle and helped rank 18 models from Tom; did my blood draw in the morning, helped Matt move and list the extra table, picked up my prescriptions, and had dinner with Ariana
//01.29.2026 Fourth day at Halluminate: called Ryan Diebner for data rooms, learned more about Rob's siblings, and started a short Horizon problem; saw Dean Walsh in the Bay and called David Yun
//01.30.2026 Fifth day at Halluminate, completed first week and did three short Horizon problems today; met Iris Duong for hot chocolate after
//01.31.2026 Last day of January 2026, wow that went by fast, spent a lot of money this month (~4,000) but went to LA, Palm Beach, and Arizona, and started with Halluminate and got my HBS financial aid - next month I need to finish GSB and my ADHD check
//02.01.2026 First day of February: got breakfast @ Country Inn with Matt, called grandma but she was mostly sleeping, sold the 48 inch LG OLED TV, coordinated golf cart sale interaction between John and Joel, set Matt up on Facebook Marketplace, went grocery shopping with mom, ate dinner @ Haidilao with mom
//02.02.2026 Free schedule today, for the first time in a long while, it felt very nice to know that there was no way to fail the day, tomorrow back to the scheduled programming
//02.03.2026 Back to programming today: joined HBS Apartment and Residence Hall Zoom webinars, hung paintings with Matt, called the credit bureaus, and read HBS' Sequoia case study; realized that at home I am being asked to do so many small things mostly by Matt and sometimes by mom that I have no time to do what I need to do for myself, I must leave the house to do that
//02.04.2026 Hung a few paintings today with Matt, reviewed personal accounting and paid off Chase Reserve
//02.05.2026 Went by Davenport beach today and wrote first draft of WMM
//02.06.2026 Spoke with Philip, founder of Absurd AI, today, did 2.5 hours of work for Boosted.AI, and learned about retroactive forbearance and disputing delinquencies
//02.07.2026 Had a no failures day, reviewed and submitted Boosted.ai work, did laundry and set up additional Chase Zelle for Chase account with mom, ate both rounds of Caprylic Acid + Cod Fish Oil supplements along with Apple Cider Vinegar before dinner and night time supplements, had dinner at Senro Sushi (it was not good)
//02.08.2026 Went to the GSB in the morning for a workshop, called grandma but the iPad faced a connection issue where the audio wasn't being transmitted through (I couldn't hear them and they couldn't hear or see me), watched the Super Bowl via Peacock, found an ADHD diagnosis site (Circle Medical), swapped Zelle email for mom's Chase account, and resubscribed to BrailleWear Turbotax using new company Chase debit card
//02.09.2026 Called San Jose City four times with nobody answering the phone so sent them an email about Bonsai Capital's dissolution instead, cancelled Peacock membership, won an ARAM Mayhem as Kalista and clutched an Arena game as Sett with a last minute 67 HP double kill W, and went to the gym with Matt
//02.10.2026 Called San Jose City today and spoke with Esmeralda Ochoa who confirmed that my tax request has been withdrawn, dropped off the waterproof Kodak film camera at Foto Express to be developed, played a Tahm Kench ARAM Mayhem game, took both doses of Caprylic Acid and Cod Liver Oil between meals, Apple Cider Vinegar before dinner, and Magnesium, Cortisol Manager, Probiotic, GlutAloeMine, and Creatine before bed
//02.11.2026 Received the work trial brief from Philip today, he is only offering $50 per hour which will not work given the opportunity cost, called cousins to confirm they received the gifts, watched the Winter Olympics free dance program (one of two dances that comprise the total score for figure skating), and took all supplements as well as Cod Liver Oil, but forgot to push to Git
//02.12.2026 Uneventful day, made Hamburgu steak for dinner
//02.13.2026 Finished Caprylic Acid supplement today, went grocery shopping at Cupertino Whole Foods (~$440), and watched Ilia Malinin place 8th in the 2026 Winter Olympics
//02.14.2026 Valentines day today, had Dim Sum brunch with dad, started 2025 taxes with mom at H&R Block, and got Izumi revolving sushi at Oakridge for dinner with mom and Matt, then watched the Olympics where Jordan Stolz won gold for men's 1000m speed skating
//02.15.2026 Ate oatmeal for the first time today, called grandma, and caught up with Rishi
//02.16.2026 Today is Chinese New Year eve, I emailed 舅爷爷, declogged the HP printhead black ink nozzle, and skinned and cut carrots and celery
//02.17.2026 Today is Chinese New Year, I dropped mom off for work because the BMW i4 needs to charged, Dr. Gignac canceled our naturopathic appointment tomorrow as she is under the weather, purchased and deposit Roth IRA check into Fidelity, and called Luke Ledva
//02.18.2026 Very rainy day today, mom did not have work today, mom and I went to Oakridge to charge the BMW i4 beside Bank of America where it took 30 minutes and cost $40 for 210 miles of range, mom and I then bought some groceries at Ranch 99, called BoostEngine for fundraising and met Boyuan who is an outsourced CFO and moved from San Jose to Newark, Fremont, and made russian stew after dinner
//02.19.2026 Very rainy day again today with a five minute session of hail, returned HP ink cartridges and sprouted potatoes at whole foods, make Russian Cabbage Beef Stew, and called grandma to wish her a happy Chinese New Year (she remembered who I was today and was talkative, the nurse, Cody, was also extremely nice and held the iPad up to her for me), watched the Winter Olympics after mom got home and saw US women's hockey win gold
//02.20.2026 How is it February 20th already? Had lunch at CRV already where we ate Tartine Manufactory and I met Nadine, Ethan, Aarash, and Regina, I then went to work at the Silvercreek Starbucks (like old times) and went home for dinner and watched the Winter Olympics
//02.21.2026 Had a relatively fun day but did not perform well today, arrived at Becca's apartment for CNY potluck at 7:20p (was 20 minutes late) and then arrived at Sean's party at 10:00p (was 1.5 hours late) and then arrived home at 1:00a (was 1 hour late), and forgot to push to Git; lessons learned are to stay vigilant and set alarms on my phone for 15 minutes before I need to depature to stay on time
//02.22.2026 Called grandma (she did not want to chat today) and relaxed
//02.23.2026 Called the Naturopathic office to confirm supplements, did laundry, installed the new HP ink cartridges which had some printing issues at first but then fixed itself after running the printhead cleaning program, installed the new Pentair R50-BB filter for the water running into the house (need to remember to turn off the water first so there isn't an explosion of water to cause a flood), and confirmed with Mrs. Kim the visit at Valley tomorrow
//02.24.2026 Went to Valley today (first time in a year) and spoke at the Incubator class where I saw three companies: Peer-to-Peer Tutoring Platform, Magnetic Key Switch Keyboard, and Agentic Workflow Platform, called David for nearly three hours, scheduled my ADHD diagnostic, continued my 2025 tax return with mom and tallied flights for 2025, and ate Olive Garden for dinner
//02.25.2026 Had a really slow morning today, then faced technical difficulties when trying to join the Circle Medical appointment, picked up Matt's dry cleaning, went to the gym, went in the sauna, and listened to Tyson's TALK today (an incredible talk, conveyed well, told like a story, and revealed a beautiful and related arc about him; we are more similar than I thought)
//02.26.2026 Had my first appointment for my ADHD diagnostic journey today with Dr. Elisa Horta (will have a follow up with her on March 6th), got through all the emails I received today and caught up on the ones I received yesterday, purchased Whoop membership through my Chase Sapphire Reserve card and should get $359 back in credit by March 12th, Ross Johnson landed in the Bay today, and picked up the repaired painting and frame from Willow Glen
//02.27.2026 Went through my emails and news today first thing in the morning (took two hours), and then went to meet Kunal at GSB (he gave very good, real, honest advice), worked out my personal finances in CoHo and met Greg Rodgers, and drove up to Nob Hill to get a drink with Sam Jacob who is now at AfterQuery
//02.28.2026 Went to brunch with Ross (Johnson) today and met Matthew Zhang (founding engineer at Flint), Ross also introduced me to Sam Tigistu (SWE @ Microsoft) who went to Gunderson HS, had SGD Tofu with mom for dinner
//03.01.2026 How is it March already? Got matcha with Santiago Hernandez and Alex Woelkers today which was accompanied by a diverse and fun conversation that went on for three hours, called grandma (she was not in a talkative mood today), and matched my Chase Sapphire Reserve February statement to my expense tracking sheet (had a record low spending month of $469.23)
//03.02.2026 It's Monday again, called GS Health Center today to obtain the wellness report for 2025, measured my Blood Pressure and Heart Rate, and called Manhattan Cardiology to obtain my previous Blood Pressure measurement from January and February 2024, went to the gym and did my laundry
//03.03.2026 Another day has gone by, I feel like everyday goes by so quickly and I get nothing done, woke up in the morning and ate breakfast (~1 hour), then sent release forms to Weill Cornell and Manhattan Cardiology (~1 hour), followed by two League of Legends games (~1 hour) and called Sam of AfterQuery (~30 minutes), then went to the gym and got through my emails (~3.5 hours), then ate dinner (~ 2 hours) and the day is over again, did not do my Harvard tasks or write my essays
//03.04.2026 Spent mom's day off with her, got lunch @ Lee Garden with her Suzhou high school fellow alumnus who are running an end-to-end turnkey QA testing business for integrated hardware products (the names of the alumnus are Mr. Jack Chen, who is the connector, and Mr. Sun, who runs the business), then we went grocery shopping at Whole Foods (spend ~$320), purchased an All-Clad copper core stainless steel pot at William Sonoma, and had dinner at Joey's Valley Fair (it was ok)
//03.05.2026 Semi-productive day today, woke up and ate chia pudding and made eggs, then fixed the filtered and hot water faucets along with the food incinerator (the plug into the outlet came loose and there was a tripped switch on the fuse box), then I watched the HBS New Ventures Competition (~4 teams per track, one $75,000 winner prize and one $25,000 prize per track), did my HBS Economics for Managers and Financial Accounting Diagnostics
//03.06.2026 Finished my HBS diagnostic CORe's today (Manager's Economics, Financial Accounting, and Excel) and scored 15/15, 14/15, and 14/15 respectively, should have gotten 15/15 on all of them, then went and received a Chinese massage treatment for my nasal polyps, had pork rib soup and leftover Russian soup for dinner with mom
//03.07.2026 Met Eric Ding for Philz coffee today (it was nice catching up with him and felt very familial and fun), then went to get HydraFacial and TempSure treatment from Serena, followed by some light grocery shopping (for bamboo shoots and inflammation reducing herbal root mixture) at Marina, and met with Mrs. Kim for coffee (where she was checking on me to see if I was ok), shredded carrots and cut celery, did laundry, and ate dinner with mom
//03.08.2026 Slow Sunday, ate breakfast (steamed eggs with chia pudding), did laundry, took out the trash, finished GSB essays first draft and sent to Tyson, completed two HBS items, emailed Naturopathic doctor (Dr. Caitlin Gignac) and drafted email for Professor Kingra
//03.09.2026 Half completed a lot of tasks today: GS California tax payment (was paid because a California mailing address was put), 401(k) rollover from GS to Fidelity (to be completed at the end of April once the fixed contribution is made), paid Angela for her work for 2025, called Sam Jung @ AfterQuery, tomorrow will work on GSB essays, and Wednesday (03.11.2026) will start HBS financial aid and submit annual checkup to Circle Medical
//03.10.2026 Gave myself the entire day to work on GSB's two essays, went for a 40 minute walk, and had dinner at Miyakko with mom
//03.11.2026 Mom's day off, she will work for the next 17 days straight, we had breakfast in the back porch, I felt a sensation of appreciation for the day for the first time in a long time, we went to the gym after breakfast and had Poke Bowl for lunch, then I took a first pass at Harvard's financial aid application, and had dinner
//03.12.2026 Got through some emails today, went to a session with mom held by Dan Chang (Ameriprise Wealth Manager) and learned about Direct Indexing and Tax Harvesting, tried to fix the WiFi's lag spikes in the evening
//03.13.2026 Really lazy and unproductive day, could not get out of bed, discovered Pocket AI, texted Kunal, had dinner with mom at SGD Tofu House
//03.14.2026 Drafted email to Paul today, cleaned up GSB essays and wrote the short answers, and went to Sophia's birthday party
//03.15.2026 Called Ryaan Aqid, went to my non-invasive acupuncture appointment, followed by TempSure treatment, then did grocery shopping with mom and had dinner at Mian in Cupertino Main Square
//03.16.2026 Scheduled time with Cornell Ombuds, fixed the WiFi on the desktop today (physically reinstalled the ASUS Wireless Adapter and removed the left antenna solved the problem), and filled out HBS FAFSA
//03.17.2026 Did absolutely nothing today, found the remaining tickets and prices for the trips taken in 2025, drafted email to Paul
//03.18.2026 Called Bruce at Cornell Ombuds today (he was very helpful and understood the Cornell system well, we discussed the university Registrar vs each college's registrar and who exactly to contact), then I cooked breakfast outside and cleaned the outside stove, went to the gym and had dinner with mom at Panera Bread
//03.19.2026 Received my ADHD diagnosis and adderall prescription today, also finished my HBS FAFSA, and my 2025 tax return (should be getting $3,155 back from Federal and New York State), charged the BMW with mom and ate dinner at Sanraku, purchased some organic blackberries, blueberries, celery, and bananas at Nob Hill and cut the celery, ended the day by drafting an email to Erin for my transcript
//03.20.2026 Email to Erin Fitzgerald (Cornell SHA Registrar) sent today, drafted emails to Kenneth and Paul today, will submit my HBS financial aid and FAFSA tomorrow alongside my work verification for Goldman and BoostEngines
//03.21.2026 Edited my GSB WMM essay today, then shredded and cut carrots, followed by finishing my laundry, and added my undergraduate student loans to my financial aid application
//03.22.2026 Called grandma today (she was relatively, 5/10, chatty), then emailed Kenneth, and drove to Cupertino for non-invasive acupuncture treatment, followed by exchanging the bruised red mango and avocado oil with a broken seal at Whole Foods (they were very nice about it, did not require a receipt or repurchase), went on a walk with mom and had dinner with mom
//03.23.2026 Called HBS finance office today, scheduled the email to send to Paul, and got through my emails, had dinner with mom and discussed researching asthma cures
//03.24.2026 Fell asleep last night at 6a (did not feel tired until then for some reason), woke up at 10a today (WHOOP shows I slept 2 hrs 4 mins from 6:35a to 9:40a) to revise and email Paul Walker to request the letter of recommendation, took a nap from 12p to 1:30p, woke up and had breakfast then played a game of Arena (I played Soraka and my partner played Zaahen and we won), really started the day at 4p, headed to pick up the Adderall prescription, had In-N-Out for lunch at 5p and arrived at The Plex at 6p, got home at 8p to have dinner with mom
//03.25.2026 Called Harvard University Housing (HUH) today and created my application, called GS HCM and was told to email for pay stubs, had dinner with mom at SGD Tofu House and purchased stool test (arriving March 30th)
//03.26.2026 Spent four hours today trying to figure out the different rewards given during each shopping phase for League of Legends Arena, then called Alex Yang, and called and left a voicemail for Cornell Ombuds, and messaged non-invasive acupuncture therapist, Mr. Wang, for an appointment this weekend
//03.27.2026 Paid off Bilt today, only have Amex to go, walked to Subway for lunch (40 minute round trip), signed Matt's tax return for him based on his email authorization, had dinner with mom at Miyakko
//03.28.2026 Catch up with Brian today (learned a lot about McKinsey comp and benefits, his time at Phia, and the way he looks at the future), the went and worked at the Atherton library patio area, where a hairy caterpillar climbed on my neck and I accidentally swiped it off which killed it, then I went and got gas (it was $5.99 per gallon, but I got a $0.20/gal discount, leading to $91.71 for the entire jeep tank), picked up Poki and dropped it off for mom since she had to work until 9p today
//03.29.2026 Called Fer Cardo (guy from Madrid I met at yacht week) at noon, ate breakfast (chia pudding and steamed eggs), played a game of Arena, went to my non-invasive acupuncture appointment and went grocery shopping at whole foods (three and a half hour round trip), then ate dinner with mom at home
//03.30.2026 Stayed up until 6a to iterate WMM to v3 and wrote the optional short answer, woke up and called Heartland ESCI and Nelnet for my 2023 and 2024 1048-E (Heartland only had 2024 as the Shoemaker loan payments didn't start until January of 2024 and NelNet instructed me to call IRS for previous year forms), then I called Harvard University Housing (HUH) to see if I needed to add siblings and parents (which I do not, unless they plan on living with me full time), ate some foods and took a one and a half hour nap, another long night awaits
//03.31.2026 Called Bruce today and emailed Rhonda Kitch to follow up on the situation, received the stool test in the mail, went to the gym and got through my emails, had dinner with mom at home
//04.01.2026 First day of April, April Fools, didn't do too much today, send mom her living expenses for April and took out the trash and had dinner with mom at home
//04.02.2026 Second day of April, need to email Paul tomorrow to let him know I will apply Round 3 in the fall
//04.03.2026 Had follow up appoint for ADHD today (the next appointment will be in May), checked and suprisingly received EpiPen Payout for Civil Case No. 2:17-md-02785-DDC-TJJ, responded to Aman Garg (founder of Grade Wiz), and tried to call David but he didn't pick up, had a long dinner and chat/debate with mom (started dinner at 9:45p and ended at 11:45p)
//04.04.2026 Woke up and called Andres P. (from Leland) and hopefully he will book a Get Into YC package, finally won with Teemo in Arena today (with a build and augments I did not plan for), replied Tyson (and decided to apply for GSB at Round 1 in the fall), took my first Adderall today (I think it helps me complete tasks with less strain and did not surpress my appetite), went for a walk and basked under the sun, picked up Poki Bowl for dinner and dropped it off for mom
//04.05.2026 Woke up late today (~12p) and washed off the Blue Lagoon mineral mask, then called Grandma for an hour (she was not in a talkative mood), then reviewed my financials for the month of March, before heading to charge the BMW and eat dinner with mom at Sanraku (saw an extremely pretty person there), was supposed to go get groceries after but Whole Foods was closed for Easter Sunday, went home and shredded then cut the carrots
//04.06.2026 Booked primary care appointment today (with Dr. Seethapathy at 9a on May 22nd), found an incredibly accomplished pulmonologist (Dr. Peter Kao, Harvard + Columbia MD/PhD), booked flights to Boston for Angela's graduation with Matt, did my stool test, and receive first order of Locale (which mom and I had for dinner)
//04.07.2026 Stanford Round 3 was due today (but decided to submit for Round 1 in September instead), called Bruce (he will follow up with Rhonda Kitch), then called the acupuncture office (they take United Healthcare but it is out of network), and checked for my GS pay stub (which did not arrived), followed by a call with Kaushik (he is building a hospitality financing platform), ended the day by picking up Poki Bowls for mom and I then ate while watching an episode of The Witcher
//04.08.2026 Catch up with Tanja Gens today and she gave me a tour of GSB (more in notes), then went to Menlo downtown for a quick bite at Peet's Coffee, followed by a work session at the Atherton libray where I helped Matt book his Palm Springs hotel, and then went to the Cambridge reception where I met the new Master, Master Polly Blakesley, and Raymond Nasr, who teaches Entrepreneurship and Venture Capital at Stanford's GSB, then came home and took out the trash (mom got home very late around 11p today)
//04.09.2026 Today was my last day of waking up late, tomorrow will be pre-10a wake ups as Matt is back; started the day with calling Manan (founder of Caelian AI), then played three Arena games (lost them all), then went and got the Jeep oil and engine air filter changes (for $171) at Jiffy Lube where the manager rushed me and did not want to split my order, Matt arrived back around 5:30p (and I helped him move stuff out of the car), followed by a call with Jake Tuckerman (Stanford GSB and HLS candidate, more in notes), and ended the day with dinner with Mom and Matt at Mumu Hot Pot
//04.10.2026 Called Whole Foods Los Gatos to confirm 50% storewide sale for 04.12.2026, called Matt Heiman, scheduled dinner with Gordon, booked my haircut at Her Studios for monday (04.13.2026), sold the Lululemon Mirror, called Angus Woods (HBS, Hebbia), and hung out with Alex and Dave at Dave's
//04.11.2026 Had a very busy but not super productive Saturday, got through my emails and went with Matt to get the new internet set up at Verizon, tried Firehouse Subs for the first time (the brisket sandwich is good), and emptied out the paper shredder and trash can
//04.12.2026 Woke up today and went straight to Los Gatos Whole Foods for the closing store sale (50% off everything in the store), we arrive around 11:30a but all the seafood, meat, eggs, and dairy was already gone (needed to get there at 8a, left the house at 7:30a, woke up at 7a, to get the eggs and meats), then called Sean (we chatted about Applied Compute, Etched, RL market maps, and starting a data business together), then I responded to the email from Michelle, from Tivoli Hotels in Copenhagen, ended the night by finishing the last steak Locale meal with mom
//04.13.2026 Things as picking up now, may God bless me with energy, focus, and endurance, called Professor Bruce (of Cornell Ombuds) today and he talked to Rhonda Kitch about making an exception for me, now I just need to call and email Professor Kingra to have him submit the grade change request in Faculty Center, also met with Dom Ng (Director of Search Funds at GSB) today, then got my haircut at Her Studio Hair Salon (everyone in the store was Chinese), followed by listening to the HBS Partner and Family Life Zoom while shopping at Costco, after which I went to work on my HBS Financial Aid at 7 Leaves, before picking up and getting fruits at Safeway then going home
//04.14.2026 Listened to Allergies, Asthma, and Eczema webinar in the morning, then called Karla M. on Leland where she told me about the Paul and Daisy Soros Fellowship, then scheduled a complimentary consultation with Dr. Zeidlers office, played way too much Arena, and ate a Locale with Matt for dinner, the power went out on the block so we went to bed early at ~10:30p
//04.15.2026 Tried calling professor Kingra today but he didn't pick up (but I got his schedule from the Student Center Office), then did my initial virtual consultation with Bahareh for Dr. Zeidler at Aesthetx (the total cost will be $3,000 to $5,000), then set up the new Wifi box from Xfinity (I will miss the old helpfulcomet642 Wifi password), and ended the day by taking out the trash and picking up and dropping off Poki Bowl for mom
//04.16.2026 Listened to Valley's PBC first round pitches today (Sentient had a great business and team, early detection of fires in data centers, I gave them detailed feedback, let's see how they do), I tried to call Professor Kingra twice with no success (will try him one more time tomorrow and if he doesn't pick up I will email him), had a great call with Connie Liu (who might end up becoming my first coach), ended the night with booking flights to Cabo (ended up leaving one day later on May 24th for cheaper flights) and booked Matt's hotel for Cambridge along with extending the one bedroom suite at Courtyard Boston Natick
//04.17.2026 Woke up quite late today (11a and got out of bed at 12p) to try and reduce my sleep debt from yesterday, then unloaded the dishes and ate breakfast, followed by spending the majority of the day (~2 hours) returning the Verizon WiFi box and grocery shopping, and then another ~2 hours setting up the new Xfinity WiFi at home along with the satellite Orbis, mom was in the top 25% (and top 25 individuals) for output of tax returns at H&R block in the district for this season (for 2025 tax returns) - she did ~$130,000 worth of returns and the number one person did ~$240,000 of returns, mom made dinner and we ate together with Matt to end the day
//04.18.2026 Woke up and started my laundry, then unloaded dish washer and had breakfast, emailed Professor Ilya Strebulaev before I left, followed by going to Serena Shong's clinic for my HydraFacial and TempSure treatments, then went to try a body scrub at the Bay Spa for the first time (it was definitely worth it), before going home for dinner and packing my luggage for working in SF this upcoming week
//04.19.2026 Packed and went to SF today for AfterQuery work trial, then got dinner and caught up with Gordon, ended the day by checking into Hotel Triton and submitted financial aid and scheduled email to professor Kingra
//04.20.2026 Woke up at 8:30a (slept 4 hours) but took me one and a half hour to get out of bed (at 10a) before heading to the office, then started my work trial tasks (three tasks, with three subtasks for five tasks total), emailed back Connie, finished the day at 11:30p, went back to draft email to Professor Kingra and go to bed
//04.21.2026 Second day at AfterQuery, woke up at 9:30a (slept 4 hours again) and took me an hour to get out of bed before heading to the office, then started the day by reading GDPval (interesting paper published by OAI that details the parity between current model output and expert human output, as well as prompting techniques that improve model capability by pushing past default behavior), Professor Kingra replied today and agreed to "take care of [it] today", I followed up with Erin for him which is scheduled to send tomorrow morning at 6:37a, I had an interesting chat with Andy and Drew Marlott, ending the night with finishing Task 2
//04.22.2026 Third day at AfterQuery, starting to get a sense of the culture, only sleeping 4 hours per night but for some reason I'm not feeling drowsy during the day (unsure if it is from adrenaline, the fact that I have slept well prior, my body changing, or the fact that I don't rush out of bed but rather take ~an hour), Sultan finished his presentation today, just me to go, call with Professor Bruce tomorrow morning (hopefully we can get my transcript over the finish line)
//04.23.2026 Finished my work trial today, didn't present my best (5/10 I'd rate it, C+), should have spent more time on Task 2 but I don't regret prioritizing learning and contacting Professor Kingra and working with Professor Bruce, let's see how it goes (I'm not expecting an offer and don't think it's the best fit), ending the night at Somu's (he shared Amari might want to pursue Big Law) and we talked about the two schools of thought on AI performance across long horizon tasks and how the B player and C player will soon be indistinguisable due to AI utilization, I also discovered a new cool consumer product: The Waterdrop
//04.24.2026 Woke up and got coffee at The Coffee Project with Somu (great, minimalistic, boutique coffee shop with high quality teas), went to Fable's office where Dave and Somu works, walked back through Chinatown to get back to Somu's, went to meet Alex and Erik to get advice for Boost Engine from Howie Xu (Greylock EIR), then we went to meet an investor at UpScaleX, before ending the night with dinner and a drink (non-alcoholic) in downtown Mountain View
//04.25.2026 Slept 10 hours last night to catch up on the brutal week of averaging 4.5 hours of sleep each night this past week, played some Arena (lost every game from poor teammates, bad champion rolls, and bad RNG), then went to Warrior Celebration (which is usually called Quest Ball) for Dr. Daugherty's 40 years at VCS (incredible dedication and grit), went back to eat some more with mom at home, now going to sleep early (~11p)
//04.26.2026 Saw Mike today (he came to run a marathon)
//04.27.2026 Woke up at 9:20a to call Timothy (we discussed wealth management services that might be interesting to founders and SpaceX employees), then I fell back asleep at 10a until 12p, woke up and made then ate breakfast until 1p, sent Shyan, from Mercor, my calendar for Boosted.AI to book a session, then spent 4p to 8p eating dinner at Teleferic Barcelona and grocery shopping at Whole Foods, came back to unload the groceries and ended the night with submitting HBS financial aid
//04.28.2026 Today God granted a miracle, Professor Kingra, Erin Fitzgerald, Rhonda Kitch, Cornell SHA Registrar, and Cornell University Registrar approved my grade correction for HADM 3350 (I can't believe it actually happened after three years of fighting), also got brunch with Linhchi, got gas for the jeep, picked up water softener salts, and worked out
//04.30.2026 Today was one of those days where things felt smooth and I felt accomplished (first one in a long while), I called Bruce in the morning to update him with the breakthrough news that my grade for HADM 3350 was sucessfully corrected, then got lunch with Micah at La Taqueria Superior (and was one time), then went to get the Jeep tires and axle aligned to fix the slight left veer, came home and go through all my emails, played a single Arena game and won (this saved ~2 hours), ate dinner, watched Lit Nomad and Philip Johnston, took all my supplements and showered, felt very blessed by God today
//05.01.2026 First day of May today (time is flying), had a really bad prediction today, sent mom money, and it was Dave's housewarming and birthday party
//05.02.2026 Second day of May, played the nine hole course at Pruneridge with Sophia this morning (won the game 3-2, we tied two games), then tried the sushi at Suruki Market in San Mateo (it was ok, 5/10, would not go back), and stopped by Dave's house to drop off Sophia (they went to Dabin at Stanford), then bought groceries at Safeway on the way home, came home and played a game of Arena, then had leftover chicken for dinner at watched an interview with Karen Hao (MIT journalist), and ended the night with logging mileage and completing onboarding for new Mercor role
//05.03.2026 Did Les Artistes onboarding today, drafted email to Kate Walsh, had dinner with Adele, and drafted email to applytech@hbs.edu to inquire about MS/MBA
//05.04.2026 Got my HUS housing lottery assignment today (it is not good, it's for Friday, May 22nd), also booked the storage for the furniture over summer, and began work for Project Natural and Les Artistes (I realize I actually don't do that much activate work each day), I called grandma finally (and she is alive) which was really nice (but didn't feel as nice as I thought, more as a relief, which I don't like)
//05.05.2026 Continued working on Project Lily (formerly Project Naturalness) and Project Les Artistes, then reviewed my financials for the month of April (spent ~$2,500), asked Obi for advice on how best to message CDMX Rolex AD, attended Office Hours for Project Lily and Les Artistes, and realized how ineffecient I am and started questioning if I am depressed
//05.06.2026 Messaged CDMX Rolex AD and messaged Brandon (got his contact from Kayla Kelsall and Ryan Hsieh) and realized I had his number but didn't save his last name, then took out the trash, power went out, had thai food for dinner with mom and Matt, ended the day with shredding carrots
//05.07.2026 Dropped off the Lincoln MKZ in the morning with mom to get the rear view camera and blind spot monitors installed, then called Richie and Sahil where Sahil shared a very interesting idea he is working on, followed by calling five companies for quotes to ship the Jeep from the Bay to Harvard, then picked up the Lincoln around 5:30p, went home and had dinner
//05.08.2026 Saw Dr. Zeidler today but will likely be treated by Dr. Jennifer Cheesborough instead and then went to 2+2 dinner @ Souvla in Dogpatch
//05.09.2026 Made steaks for dinner today, bought house supplies on Amazon, found Em Medvin's meme instagram account (it's very entertaining), drafted materials for HBS scholarships, and submitted quiz for Project Naturalness
//05.10.2026 Called grandma and auntie today for Mother's Day
//05.11.2026 Got the Jeep realigned today, submitted Project Naturalness quiz, and scheduled email to Jeff
//05.12.2026 Flew to Boston today, staying at Harvard, moving furniture and going to Wellesley tomorrow
//05.13.2026 Put all the furniture into storage today ($440 for a four hour move), had lunch at Spangler with mom and Matt, then went to check into Courtyard at Boston Natick, then went to help Angela pack at her dorm in Wellesley, ended the night with dinner at Oleana
//05.14.2026 Went to Angela's STEM Department celebration this morning where we sat next to her Korean classmate who will be doing wet lab research at Stanford and met Li and her parents, then went to Angela's Sigma Xi initiation, followed by Mercor work at Blank Street coffee, then a haircut at SKA Beauty Design salon, before going back to Wellesley where we cancelled dinner with dad because Angela fell sick, ended the night with Sean's interview on X and dinner with Matt
//05.15.2026 Saw Angela graduate (woohoo)!
//05.16.2026 Flew back home today
//05.17.2026 Woke up at ~10a today (got roughly five hours of sleep, thought I would get more), then did laundry from the trip, sent Kush a happy birthday message on WhatsApp, and brainstormed (along with wrote down) questions for Hacienda Encantada with Matt, then went grabbed a sandwich at Firehouse Subs (the brisket sandwich is so good), followed by watching Peter Santenello where he did a video on Bentonville, AR and I actually really liked the town (it was innovative with the Alice Walton Medical School and Walmart headquarters), ended the night by starting my onboarding for Project Docs Conversions
//05.18.2026 Got through my emails today, won my first 3x6 Arena game, dropped off Angela and my dry cleaning items (15 items total for $279), then got Poki Bowl for lunch, and ended the day with an hour of Mercor work
//05.19.2026 Moved desktop and desk out of the office into the second living room today, went for a walk to get Subway for lunch, and started my startups Google Doc
//05.20.2026 Woke up at 5:50a today to view HUH apartments, viewed the different units until ~7:15a and then slept from 7:30a to 8:30a, woke up and steamed three eggs before heading to Serena's for HydraFacial appointment at 9:30a (I was 15 minutes late as it took 45 minutes to get there due to traffic), then went to pick up some Whole Foods groceries afterward and grabbed a cup of Philtered Soul at Philz, came back home to do ADHD follow up meeting with Dr. Horta, then worked on Project Docs Conversion, had chicken soup with beef for lunch and curry for dinner
//05.21.2026 Woek up at 5:45a today to get my Harvard housing (got a west facing one bed one bath in Soldiers Field Park), then went to back to sleep and woke up at noon, ate breakfast, and Naturopathic appointment (my gut inflammation is lower but some bacteria has increased), then got In-N-Out for lunch on the way home, and picked up a spray bottle from Target
//05.22.2026 Established care with Dr. Seethapathy today (she was nice but not super insightful), then went to Valley Fair to check on Datejust (and met Roxanna who was very kind and told me come back next week), followed by numerous calls to ADHD treatment centers, before coming home to work on different tasks for Project Docs Conversion and Les Artistes
//05.23.2026 Slept 10 hours last night (was in bed for 11 hours), woke up and got through my emails, then before I knew it it was time to go to dinner, had a great dinner with dad at Be.Steak.A ($500 for the three of us), stopped by Safeway on the way home and got back at 11p to start packing for Cabo tomorrow
//05.24.2026 Slept two hours last night and flew to Cabo today
//05.25.2026 Met with Encantada sales today (Matt and Kristof) and learned about the resale equity program, then switched a room from the Vista to Hacienda side, followed by lunch at Il Forno and did some chatting back in the new room, ended the day with dinner at Barolo
//05.26.2026 Had lunch at Marea today and lounged at Santa Maria beach, then went to Anima Village after (where I got an original hat), followed by grocery shopping at Fresko's after and mom made dinner back at the casita
//05.27.2026 Worked for three hours today but only finished one of five tasks I had planned, caught up with David Cohen (learned his dad is a lifetime banker, unsure at which bank), then had dinner at El Huerto (my favorite restaurant in Cabo so far), ended the night with a dip in the balcony hot tub, starting work to finish my other tasks which will likely end at 3a
//05.28.2026 Had lunch at Cocina del Mar at Esperanza, then went back and met with Julio at Owner Services to clarify questions (email sent to Matt, mom, and Angela summarizing key parts from the meeting), then worked on my HBS fellowships, and ended the night going out with Angela and her friend Esther
//05.29.2026 Woke up and listed to HBS Educational Loans with Eryn Shultz, then went to meet with Hacienda's sales office (met with Fabian Alvarez), followed by finding Joel Cruz (reservations manager) in his office behind the Starbucks to receive confirmation email for 2br3ba w/ ocean view on Hacienda side for december, then went to check out Four Seasons, followed by a visit to Marina Fiesta and dinner alongside dessert in downtown Cabo San Lucas
//05.30.2026 Checked out of Hacienda in Cabo today and went to the airport, had a layover in LAX and then arrived in SFO around 6p, had korean food for dinner in San Bruno at Minara, then came home, played some League and went to bed
//05.31.2026 No time today, submitted HBS fellowship applications
//06.01.2026 Can't believe it's June already, God made miracles happen today, submitted HBS Forward, RISE, and JA Fellowships, had my first appointment with Dr. Anne Caulley (she can complete the ETS form), picked up dry clean, called Samir, and worked six hours today
//06.02.2026 Woke up at noon today (went to bed late last night to sign the lease and transfer money to mom), paid David today, started putting together my tax returns, catch up with Priscilla at Tastea, it wasn't too productive of a day
//06.03.2026 Lazy day
//06.04.2026 Went to bed yesterday at 11p and fell asleep at midnight, woke up at 6a and couldn't go back to bed until 9a, then slept until 12p, followed up with Bahareh, schedule a visit with the ENT, had dinner at Miyakko with mom and Angela, and submitted 2023, 2024, and 2025 federal tax returns (Form 1040s) to HBS Financial Aid today
//06.05.2026 Woke up at 8a to buy 12 Matcha, then went back to bed and woke up again at 11:30a, had breakfast and went to the gym with mom and Angela, Matt threw a fit about the dishes via text while we were at the gym (he began being in a mood starting yesterday when he skipped dinner at Miyakko), afterward I reviewed my finances for the month of May, and ended the day with dinner with mom, Angela, and Matt
//06.06.2026 Woke up at 1p but got eight hours of sleep from 3:30a to 1:00p, had breakfast and then went to Shradha's going away party where I saw Sumanyu again and met Jadon who works on the Python team at Netflix, then went to game night at Dave's where we played Sleven and I met Queenie
//06.07.2026 Went to church with Angela in Palo Alto this morning, then we stopped by the farmer's market in Evergreen Park before getting Dim Sum with dad, went home for a bit and filed my student loan letters, and then got dinner with Sophia at Pho Ha Noi
//06.08.2026 Had my therapy session with Anne Caulley in the Golf at Santa Teresa Library (we began exploring CBT techniques), then I called David for two hours in the Target parking lot, went to Target in the Cottle Plaza to pick up my prescriptions but found out they were at the CVS in the Target at Oakridge, grabbed lunch at In-N-Out before heading to Oakridge, came home after to do some Mercor work and then had cabbage (that Angela made) and beef daikon soup (that Mom made) for dinner
//06.09.2026 Woke up at noon, had breakfast and went to the gym with Angela, Mom, and Matt, then went home and called UMR and Aesthetx, caught up with Lelina over dinner at Imperial Treasure, then went to the GSB Comedy Club show
//06.10.2026 Woke up at noon (slept nine hours last night), picked up Moderma scar cream, called Dr. Seethapathy's office to schedule sinus CT scan (they have to see me for an appointment first before they can schedule me for a CT scan)
//06.11.2026 Woke up at 11a today (but got out of bed at noon), then ate and did some reading, went to pick up my nasal spray, Angela's polariods from Foto Express, and met Nguyet for a snack (she is in the Bay for her sister's graduation from Stanford), then went back home for dinner (ate from 7:45p to 10:00p)
//06.12.2026 Woke up at 7a today to call HUH but was still led to voicemail, slept until 10a then got up and had breakfast, went to get my sebaceous cyst, Cedric, removed at Aesthetx (it was the best surgical experience I've had so far), and then came home to rest, took a nap from 7:10p to 8:30p and then had dinner, ended the night with a career strategizing session with Mom
//06.13.2026 Woke up at 11:20a today but got out of bed at 1:30p, had breakfast and began doing laundry, first time getting all 194 countries correctly, did some Gdocs Conversion work and played a game of Arena, then had dinner at home and went to bed
//06.14.2026 Second day post-op, went with Matt to Verizon to get refund for the WiFi box we returned on April 17th after I ate breakfast, we had lunch at Firehouse Subs and then stopped by the dispensary to check for sleep aid edibles, went back home after and called UMR and paid HUH for my SFP apartment.
//06.15.2026 Posted SFP unit to MS/MBA chat today, saw Dr. Seethapathy for sinus CT scan, called UMR to confirm plan type (it's a HRA), and called LifeStance for Anne Caulley (she was out of office)
//06.16.2026 Woke up and ate breakfast, then called Yusuf Zafar, followed by calling Hotelbeds.com today and got their email instead, called Stanford Health to schedule sinus CT scan, called LifeStance health to check on accommodations document and will check back on Thursday, caught up with Doug Ford (great conversation as usual)
//06.17.2026 Submitted updated loan statements to HBS Financial Aid, Matt got the Verizon bill refunded, had a great three hour conversation with Kaushik at Academic Coffee by Valley Fair, emailed Hotelbeds.com to verify potential fraud from IBC, read updated instructions for Project Docs Conversion
//06.18.2026 Booked the Ritz for dinner with Tyson on July 23rd, mailed gift box to JiuYeYe, attended Project Les Artistes office hours, cooked tofu dish for dinner
//06.19.2026 Got my sutures removed then hung out with Alex at Valley Fair
//06.20.2026 Didn't do much today, ordered Subway BOGO for lunch, picked up Poki Bowl for dinner, Luca arrived today
//06.21.2026 Went to church in Palo Alto today with the whole family (Mom, Matt, and Angela) and Luca, then got lunch at Dumpling Hours in Palo Alto, walked around Stanford after (oval, quad, bookstore, and engineering quad), then went home (got stuck in major traffic, took 20 minutes to get from Blossom Hill exit to Cottle exit), and ended the day with Father's Day dinner for Matt at Pacific's Edge in Carmel
//06.22.2026 Called Apo for two minutes today (she ended the call by herself lol) and then called Aesthetx to inquire about dermatology appointment, ate dinner and watched the first episode of House of Dragon Season 3, ended the night by playing some Mecca Chameleon with Alex, Dave, Becca, Josh, Christie, Tony, and Drew
//06.23.2026 First day in a long time, since I moved back to the Bay, where time felt like it was passing at a normal rate and that I was able to do things such as make and eat breakfast in a reasonable time (~18 minutes), got through all my emails by 6p even thought I woke up at noon, didn't do too much otherwise, played Mecca Chameleon again
//06.24.2026 Luca left today, I did some work, worked on my Global and Sequoia lists, responded to the Harvard Financial Aid office, and Beth and Sam arrived today
//06.25.2026 Didn't do too much today, got dim sum for brunch with Angela, Beth, Sam, Mom, and Matt, then went to the Apple visitor center, got my Harvard financial aid today and received $86,600 per year (thank you God), watched part of the US vs Turkiye World Cup game (where we lost 2-3 in the last minute of the game), had dinner made by Angela and her friends, and went to bed; it was a good day
//06.26.2026 Had ADHD follow up today, didn't do too much else, learned about the Spokanee tribe, and only got one third of my to do list completed
//06.27.2026 Called Kush today (he no longer wants to progress forward with the company), worked with Matt to cancel his Fox membership, picked up Angela and her friends from Diridon Station after their day in SF
//06.28.2026 Called Sean today and will intro him to John Koelliker tomorrow, tried to call Grandma but the nurse said the iPad was out of power and never called, watched the new House of Dragon episode (S3E2), need to email Tim, Paul, and message Sahil, will be a long night
//06.29.2026 Did five hours of Mercor work today (against a planned nine hours) and got dinner at Jang Su Jang with Angela, Beth, Sam, Mom, and Matt then took a nap when I got home
//06.30.2026 Went and tried to get my sinus CT scan today but it was going to cost $1,478 out of pocket ($8,655 without insurance)
//07.01.2026 July has come, June was a productive and well paced month, Dave S. invite me to his crib in Tahoe today, booked a neuropsych evaluation, scheduled a sinus CT scan at SimonMed, sent David his $1,000 for the month, and took out the trash bins
//07.02.2026 Productive day, went and got sinus CT scan in the morning (it was $347.30 total), then went home and bought some CREDO stock, had lunch and learned about property ownership costs (in Hawaii you can have three recurring costs excluding mortgage: HOA, land lease payment, and property tax), then went to meet Noah at his office (he's building an incredible company), and got stuck in three hours of traffic on the way home (so rescheduled catch up w/ Abhi Agrawal)
//07.03.2026 Caught up on my emails and got dinner with Daniel Huang at SGD Tofu House
//07.04.2026 Woke up at noon and opened the bathroom faucet to some odd noise, turns out one of the pipes broke loose and started leaking water, then Matt and I went to Lowe's to buy a new faucet in the BMW i4, after we came out of the store we realized the BMW got hit on the back left side, we called the police and they told us it might be a wait so we started heading home, on the way back the police called saying they arrived, we met with them and explained the situation and then went home to install the faucet, only to discover we bought the wrong size faucet (we bought a four inch center when we needed and eight inch center), then we went to return it at Lowe's and bought an eight inch center, only to discover the manual and some of the parts were wrong and we were missing the connecting tubes, so then Matt went back to Lowe's (his third visit for the day) to buy the tubes and I went to deliver items to Angela, ended the night with sushi dinner with Angela and Mom
//07.05.2026 Had lunch with Abhi Agrawal in Santana Row today, then tried calling Teddy (he didn't pick up), and then called Grandma for an hour (but she was asleep), then had dinner and went on a walk with Matt and Mom, before ending the night with the new House of Dragon episode (S3E3)
//07.06.2026 Doordashed flowers to Grandma for her birthday today, then called MyFICO and Equifax to dispute ConEd collection, texted Enya and Tejas, worked on startup list, made tofu and had dinner with Mom, made Chrysanthemum and Goji berry team, went for a walk and ended the night learning about Valar Atomics
//07.07.2026 Dropped Matt off at the airport today, then had lunch at Shanghai Bun Dynasty with Mom, followed by grocery shopping at Whole Foods in Cupertino (Noah's company, Instinct, was a great help), and then went home to work on my VC guide and had dinner with Mom
//07.08.2026 Woke up and took out the trash, then drove two hours to SF to catch up with Enya, then went to GSB MSx session at Bain in Salesforce Tower, had dinner at Sweetgreen (where I saw the first automated bowl maker) and went to bed
//07.09.2026 Went to the gym, then went to Poki Bowl, then went to Lowe's to check footage, then went to Safeway for gas, then ate Poki Bowl at home and chat with mom from 6p to 11:30p
//07.10.2026 Really sick today
//07.11.2026 Slept 10 hours last night and feel much better, Angela came back from Menlo today, debated with Mom and Angela for five hours at dinner about the value of going to HBS
//07.12.2026 Slept four hours last night but made it up to go to church with Angela, then had lunch with Dad and Angela, followed by helping Angela unpack and lay her new rugs in her room in Menlo, then worked at Blue Bottle Coffee in Palo Alto and met Jay Kim who is a PhD in AI Diffusion at Harvard, dropped Angela back off at her apartment and went to dinner with Vittorio
//07.13.2026 Got through emails and both phones, called Ashwin Kamlani, finished some work and had dinner with Mom
//07.14.2026 Did almost everything I wanted to get done today: watch the TBPN stream, get through my emails, work for five hours, and called to get car shipment quotes, ended the night with Alex's birthday dinner at Mumu Hot Pot and afters at Dave's
//07.15.2026 Woke up and went to my Naturopathic follow up appointment, then went home and took out the trash, followed by a nap, then a run, and dinner with Mom at Miyakko
//07.16.2026 Stayed home today and had a nice reasonably slow day
//07.17.2026 Woke up at 9a today, worked at home, then had dinner with Angela and Mom at Zatinya in Palo Alt, followed by Whole Foods shopping and then going home
//07.18.2026 Woke up at 9a today, had breakfast then went for a jog, then had lunch followed by a nap, then went to Valley Fair to pick up blue light glasses with mom and got dinner at King's Fish House (it was suprisingly good), then picked up Matt at SJC and went home
//07.19.2026 Worked for a decent amount today (almost five hours), then had dinner and watched the newest Peter Santenello episode of him in Maine
//07.20.2026 Did four hours of work today, took a nap, had dinner with Mom and Matt, went for a walk, and watched the latest House of Dragon episode
//07.21.2026 Went to do my Diamond Glow facial treatment today at Aesthetx, then picked up my sinus CT scan report and CD, followed by a visit to R at Valley Fair where I met Jakob and he was really insightful and helpful (added me onto the list of Datejust Mint Green 41mm Jubilee Smooth and Datejust Mint Green 41mm Oyster Smooth), then went and picked up a sandwhich and job application at Subway, followed by dinner at home with Mom and Matt, and then went to sleep
//07.22.2026 Woke up and went to Labcorp at 11a but they would only do the AM cortisol before 9a, then went to get lunch at Panera Bread along with gas for the Golf before going home and tried to look for Les Artistes work but found none, followed by picking up some McDonald's while taking the Jeep for a wash at the Shell car wash on Bernal, and then went home, embarked on a jog, had dinner with Mom and Matt, and went to bed
//07.23.2026 Went for my post-op checkup today at Aesthetx (it only took 10 minutes and they didn't do anything lol), then went to Palo Alto to pick up Tyson, we went to walk around in Half Moon Bay followed by dinner at the Ritz in Half Moon Bay, dropped Tyson off at his hotel (AC Hotels) after then drove to Safeway to get gas and went home, did a Les Artistes task at home and then went to bed
//07.24.2026 Got the Amex replacement card today, went to do smog test and washed the Golf, had dinner with Angela and Mom in Palo Alto at sushi spot, played two games of ARAM Mayhem with Dave and Alex then went to bed
//07.25.2026 Woke up and had breakfast, then called Sophia and discussed her offer to join FirstSeating, Jessica then messaged via WhatsApp that she had a family emergency so had to cancel the call, then worked with our across the fence neighbor Brad (Debbie's husband) and Matt to clear the vines that are growing into our backyard, followed by a call with Ava Poole where she never showed up, and then stayed home for dinner since Tejas had to send his parents to SFO and moved our dinner to tomorrow, then played some League and did some work and went to bed
//07.26.2026 Woke up and made breakfast for Mom and Matt, then did some Les Artistes Mirror work, and tried to call Grandma but her iPad logged her out of her WeChat, then replied Ewan and gave him feedback on his YC application, before driving to SF to have dinner with Tejas in FiDi, then I came home and wrote emails to Kenneth and Sonali before going to bed
//07.27.2026 Stayed up until 5a last night working on my email to Kenneth, woke up at 11a today and called HCM to confirm 401(k) details (I can keep it under GS for as long as I want), then had breakfast, followed by following up with Jeff, and then called Bella (Annabella Choi), then worked for four hours, had dinner with Mom and Matt, and went to bed quasi early (12a)
//07.28.2026 Didn't do any Les Artistes work today, but got my blood work done (and almost passed out from six vial draws, next time I need to squeeze my glutes and/or lay down during the draw), emailed Paul and sent him the letter of recommendation form for GSB, then scheduled time to meet with Jeff Watson and Sonali at Google and Sequoia next Monday, took a nap mid day from sleeping only five hours last night combined with the blood draw, made burger patties for dinner and ate with Mom and Matt, then ended the night with a walk with Mom
//07.29.2026 Woke up and went to Jeep dealer in Morgan Hill for recall at 9:30a, then went and got breakfast at Mohi Farms with Matt while we waited for the car, got back home around 1p, received my lab results today in myHealth (one day after I did the blood work), then got home and did two hours of Les Artistes work before taking a quick nap, then went for an hour run into the hills nearby, and ended the night eating dinner with Mom and Matt and playing a League game with Dave and Alex
//07.30.2026 Woke up today at 10a (three hours later can the goal), and wished Elisa a happy birthday, then checked my credit score on Credit Sesame and found a falsely reported delinquincy from CRI and filed a dispute, then waived my Harvard Student Health Insurance for the fall semester, before going to eat lunch and play the front nine with Allen, Kristine, and Katherine at Silver Creek, afterward went to eat dinner and watch the Odyssey with Dave and Alex at Valley Fair (mythically crafted folklore tale with a virtuosically brought together ending), before heading home (at 11p) and chatting briefly with Preston and bringing in the trash bins
//07.31.2026 Can't believe it's August, Mom and Matt got into a fight today and Matt went to Sausalito for the weekend, I did two hours of Les Artistes work, went for a run, and went grocery shopping with Mom, then Angela came home and Mom, Angela, and I had dinner and discussed many topics including the situation with Matt, Angela's job, and what I should ask Jeff on Monday
//08.01.2026 Woke up and realized we were out of eggs so went to Nob Hill with Mom, then booked SKA Hair appointment today for August 14th at 6p EST, then called Jason Gelb (Dino) for an hour about his contracting marketplace idea, then Matt came back and we went for dinner at Augustine (the portions were small but every dish was good), before coming home to write a card for Dean Walsh and going to bed
//08.02.2026 Woke up at 9:30a today and had Mom's soy sauce eggs for breakfast before going to church with Angela, then had lunch with Dad and he said he'll pay for half my Harvard tuition, then went to go pick up a Stanford gift pen for Jay 叔叔, before I went to Atherton, Woodside, Portola Valley, Maryknoll, and YC Mountain View, then came home to have dinner with Mom and Matt before going to bed
//08.03.2026 Had a very productive and filled day; woke up and rushed to eat breakfast (chia pudding and steamed eggs), then called Sherpa to get rate estimates for shipping the Jeep, followed by driving to Google to catch up with Jeff Watson, and then going to the Rosewood to get coffee with Sonali Singh, before driving to Atherton to ask people what sectors they built their careers in, and then driving home to call Amaar about neuromorphic computing, followed by ending the day by having dinner with Mom and Matt
//08.04.2026 Stayed home today but didn't do too much, was supposed to install the Ring camera in the backyard but the battery was too old so Matt went to buy a new one, did one Les Artistes task, and texted a lot of people back (Ariana, Alex, Mrs. Kim, Kelly, Tyson, Abhi), then had dinner with Mom and Matt, and watched some videos on gourmet grocerys, failed to set up Airbnb for Mom and Matt
//08.05.2026 Booked the Jeep shipment with Sherpa today, and confirmed the moving time slot with Brian, feels like I wasn't very productive, went for a jog and got pho at the nearby Vietnamese restaurant in the plaza, is human emotion and needing of motivational a weakness? Why do I have to be in certain environments to totally relax?
//08.06.2026 Went to see Dr. David (Dave) Saito the ENT today and we saw that my septum is deviated on both sides and my turbinates are enlarged, then did work in Los Altos downtown, before getting dinner with Rishab and Andy at Zazil in Santana Row
//08.07.2026 Inspiration at home is near zero
//08.08.2026 Installed the Ring camera today, then signed up for Global Entry, went to visit Rishab at his house, and ended the day with Somu and Allen getting dinner at Zareen's and dessert at Makkee
//08.09.2026 Had breakfast with Priscilla in Japantown (also went to a small fair there), then got lunch with Dad at 10 Butchers, before going home and packing, then got dinner with Angela Yang, Mom, and Matt at Oros Thai (I was able to keep pace with her technically surprisingly and she doesn't hold very nuanced or well-backed views regarding other non-transformer architectures), then went with Mom to drop off the milk bottles at Whole Foods and do some minor grocery shopping, before packing up all my clothes into the suitcases and going to bed
//08.10.2026 Showed the Golf to two prospective buyers today, then went to Valley Fair for my appointment with Jakob, and to check up on the JINS blue light glasses and pick up Airtags for the Jeep and mom's wallet, ended the night by getting gas for the Golf and picking up Organic Bananas at Safeway, before eating dinner with Mom and watching a few Youtube property videos with Mom and Matt
//08.11.2026 Washed the Jeep at Classic Car Wash today and got one Full Service pass and four exterior wash passes, then picked up Kleenex at Target on the way back (but bought the wrong size, bought the wide rectangular ones rather than the cubed ones), then finished packing, and installed the toilet flap, before dropping off the Golf at Dad's house and taking the Les Artistes AI-Slop quiz
//08.12.2026 The day has come, flying to Boston today
//08.13.2026 Second day in Boston, saw a hit and run, had a terrible lunch at a Chinese restaurant, moved into Soldiers Field Park, got food poisoning, and ran into issues shipping the Jeep
//08.14.2026 Had breakfast at Spangler, then went to the Soldiers Field Park leasing office (where we met James), before going to the SFP and OWA parking garage and getting a tour from Assad, then Mom and I got out haircuts at SKA Hair Studio with Tammy Zhu (she is going to Flushing on Tuesday and Wednesday), followed by dinner at LiuYiShou Hot Pot, and then we ended the night with a walk to Beacon Hill before taking a Lyft back to Soldiers Field Park
//08.15.2026 Got breakfast at Daily Provisions and got a grocery haul from Whole Foods
//08.16.2026 Tried calling Sherpa today (they are still looking for a carrier), then went to Sweetgreen for lunch and Target for dorm supplies, ended the night watching Peter Santenello and having dinner Mom cooked (hard tofu, chicken soup, and soy sauce mushrooms)
//08.17.2026 Didn't do much today, stayed in the apartment the entire day, called Alex Lopez Vehicle Transport and Active Car Valet but Sherpa pulled through and will be picking up the Jeep on Wednesday or Thursday, also got an email for extra disbursements from Harvard today, hungout with Mom and ate hainan chicken rice for dinner while watching house tours on Youtube
//08.18.2026 Went to check out the Harvard Clinic (in the Smith Campus Center) and purchased gifts (sweater for Matt, two crewnecks for the cousins) and some coasters with a mug, then had dinner at the apartment with Mom and watched videos on penthouse tours and a tour of the Vanderbilt Rhode Island estate
//08.19.2026 Finished HBS Mental Health and Community onboarding modules today, then got dinner with Ross and his mom and dad, also the Jeep finally got picked up by Giorgi today
//08.20.2026 Submitted my immunization records today (obtained from Cornell), then ate dinner at What A Soup (mom did not like it), and did another Whole Foods run
//08.21.2026 Went to Ascend Leader orientation today and made friends from Botswana, Nigeria, and San Diego
//08.22.2026 :)
//08.23.2026 (: START week starts tomorrow
//08.24.2026 Only slept four hours last night, ran into registration issues today with photo, financial payment, and Re Vera verification, then went to eat at The Grille with Mom (we got the sushi bar), before going home and then to the MBA Course Materials to pick up the box of cases after Dana Scalisi cleared me, followed by going to Shad to pick up my Harvard ID from Elina and getting a tour of the gym, then went home to take a nap, ate dinner Mom made, and read the NH Hospital case study
//08.25.2026 Been in Boston for 13 days now (almost two weeks), still need another week or two to fully settle in and get all the small appliance items I need (so one month settle in time is needed), had my section reveal on Canvas this morning (I'm in Section I with Jo Tango miraculously), then had class of 2028 welcome from Jana Kierstead, Tsedal Neeley, Robert Huckman, Dean Srikant Datar, and EC Co-Presidents, met a few MS/MBAs and MD/MBAs, and Mom flew to Toronto today (alone at last), Giorgi dropped off the car at a nearby parking lot (Watertown parking lot 10 minutes away), and I called Obi about his Harvard application
//08.26.2026 Officially been in Boston for two weeks, had discussion this morning with a group of five, followed by another RC welcome in Klarman and then the first case (Keurig) with Jo Tango, afterward I went grabbed lunch at Spangler upstairs (the chicken in the mexican bowl is very tender), before going home for a 30 minute nap, we then had additional section culture discussion at Batten, and ended the academic day with MyTakes from Chitral Gupta (masterclass of a story, better than most presidential speeches) and another lady who was in the military, then I took a long nap from 6:30p to 9:30p before starting to work again
//08.27.2026 Slept 30 minutes last night (Whoop didn't even register it), stayed up all night working on the Boost Engine documents and the Mercor Les Artistes AI Slop Training courses, then went to discussion group at 8a before going to Aldrich for our second case (NH hospital), then got lunch with Abhay, before going to Klarman for Career & Professional Development session, followed by an in section (in Aldrich), and then went home to finish Les Artistes training course (wanted to take a nap) which ended up taking almost four hours, before going to Section I potluck on the Schwartz Pavilion, then submitted the Ascend Leaders EC-RC Collective Form and went to bed
//08.28.2026 Push
//08.29.2026 Caught up with Kev Truong this morning @ Brookline Lunch (waited 30 minutes), then met up with Alex Guzenko to plan the Bhutan trip, before going to Whole Foods to buy groceries and pick up supplies for the Jeep, then got the Jeep washed and filled up with gas, before going home to eat Beef Donburi I doordashed for dinner
//08.30.2026 Paid off all my credit cards today (huge) (including my Amex which I have had a balance for for over a year and had to get on the financial hardship program), then went to R on Newbury street to start building the relationship, then tried to call Grandma but the nurses were busy and said they'd call back around 6:30p / 7:00p (but never did), then Facetimed Mom for a bit, then went for a run and called Sophia to discuss her firm strategy, ended the day by reaching cases for the next day
//08.31.2026 Last day of August, went to discussion group this morning, then printed the Supreme logo and stuck it to my T-shirt before discussing Supreme in Marketing, then went home and took a nap, before heading to discuss On Running in Strategy, then I wired David for the loan and called Tai Tatum, and ended the night driving to walk around Beacon Hill and Piers Park for inspiration
//09.01.2026 (:
//09.02.2026 Had three cases today and discovered FRC is going to be hard, then met with Kev for our Ascend EC-RC group, before going to sign up for way too many clubs at Club Fair, then getting hibachi dinner with Brendan Goldstein and his friends from the Morocco trip
//09.03.2026 Total exhausted now, had FRC and TOM today, picking up, had Masquerave at night
//09.04.2026 Finished first week today, Mutemwa gave his MyTake (first MyTake of the section) during lunch, and drove to Cape Cod with Stefan, Sean, and Bolat
//09.05.2026 Jared's Engagement Party at Cipriani Wall Street today!
//09.06.2026 Got brunch with the gang at 1915 Lanzhou Hand Pulled Noodles, then drove back to Boston and dropped off Sam and Lisa on the way in Greenwich for Wes' birthday, left my suit in Sam's apartment by accident
//09.07.2026 Labor day off today, worked on final GSB application touches (here we go)
//09.08.2026 Had a great chat with Tyson today and he gave me many good phrases to draw from
//09.09.2026 Submitted GSB today (55 minutes late at 4:55p PST / 7:55p EST) and it wasn't my best work, such a tough application to do well; well , maybe next time
//09.10.2026 Saw Kush today and went to La Dolce Vita (The White Party)
//09.11.2026 Hung out with Jorge (got dinner at Lanner Noodles&Bar), then met his MD/PhD friends in front of the restaurant, and met his MD friends before we went to Legacy
//09.12.2026 Drove to AABA Retreat today
//09.13.2026 Drove back to SFP today
//09.14.2026 Didn't have class today, bought belt and Stetson hat for Rodeo tomorrow, got drinks with Kush and his friends, and went to DRF event at Felipe's
//09.15.2026 Charles Wang (HBS Curriculum Chair) and Tsedal Neeley (Chair of the MBA Program) came to talk about why they got rid of FIELD during lunch, then had my writing session intro with Karen Propp, before meeting with Jo, followed by AABA Family pitch night, and then submitted both FIN1 quizzes and went to Midnight Rodeo
//09.16.2026 Went to Automation and Deep Tech Club Rolodex night today
//09.17.2026 Went to the REEF maker space and had dinner with professor Chertavian today
//09.18.2026 Finally made it to Friday, hung out with Kush and Daniel Volshytn, then worked out with Kush and Amay today before doordashing BOGO Subway for dinner
//09.19.2026 Very social Saturday, started the day with Matcha Made in Heaven by Grace Huang and Kelly Franson, then went to the Cookout hosted by Jahlen Brown, before going back home to call Atmaja and Vanessa, then doing laundry and going to Eddie Richardson and Samir Sawhney's joint birthday (also at Verra), and ending the night with Section I at Roxy's
//09.20.2026 Had brunch with Nainika at Krasi, then we went to The Quin where I called Hishaan and then Akshay, before we went to pick up socks at Lululemon, ended the day by calling Mom and Matt and booked Cabo and to / from Boston
//09.21.2026 Messaged Stefan, and responded to Latham Watkins for Instinct, then dropped by Long's, before going to Providence to watch The Odyssey in 70mm, and then called Mom to ask about going on the Bhutan Trek
//09.22.2026 Back to the grind today, had the STRAT case on Zwift and met the founder (Eric Min) in person, then had the Product Diffusion case for MKT, before getting lunch with Eddie Richardson (he knows Alexis from XIG from Harvard undergrad and worked with Morgan Lee at Arctos), then went to Harvard Clinic for an urgent care session (BP was good and doctor said nothing to worry for my left forearm bump, also set up PCP session), before going to CPD Healthcare session and NEA x OpenAI Builder Night, before ending the night doing the TOM Quiz and reading the cases (STRAT and MKT) for tomorrow
//09.23.2026 Had the LEAD Everest simulation today, following by the STRAT case on RyanAir and the MKT case on Bing's Sydney AI, then reviewed our LEAD Everest simulation video, before having a quick chat with Pablo Vidal who is building a hospitality data analysis project, then went to PearX AMA at Emerson hall where I met Harris Stolzenberg (at Pear) and Katie Robinson (senior at Harvard), then went back home to take a nap before calling Armaan about his luxury gym chain he's launching
//09.24.2026 Another three case day with FRC (Heinz Kraft Goodwill) then LEAD (Everest Simulation discussion) then TOM (Cranberry operation), before going to Disability Student Association ice cream social and walking Fulya home, then going to the Hotelie New England get together at Time Out Market (where I met Sarah Kimbell '21, Herb Fuller '68, and saw Liam Tully and Mia Federico), before taking a 90 minute power nap to then wake up and do tomorrow's cases
//09.25.2026 Was the only one who showed up to Discussion Group this morning (I think my group is starting to dislike me), then had LEAD (C&S Wholesale Grocers case) followed by FRC (American Airlines Variable Leases case) then TOM (HSS case), before I went to go pick up mooncakes in Chinatown (at Ho Yuen Bakery and Taiwan Bakery) and tried to drop some off for Peggy (but she is on vacation), and then went to 中秋节 dinner with Lifeng and her friends, before going home to bath and rest
//09.26.2026 Rested and recovered, then picked up mooncakes from Taiwan Bakery, Great Taste Bakery & Restaurant, and Corner Cafe & Bakery, then went to Mid-Autum Festival and Bible Study Dinner
//09.27.2026 Got brunch with Alex Dong, then called Zachary at DRF, and had my first coaching session with Akshay, and then tried to call Grandma, before calling Chris Liang for DRF, and then called Aaron Chin with Nainika, and called Mom and Matt then went to bed
//09.28.2026 Noah became Valley's first billionaire alumni today (and his interview with Patrick O'Shaughnessy dropped on Youtube), also didn't wake up in time for MKT (and didn't submit the poll before class), then went to FIN1 (and made a comment about raiser more debt to fund uses), then we had RCHQ to practice Inquiry based conversation, and then I was able to drop off the mooncakes for Peggy (she was very thankful and said she would share it with her team at Long's), then dropped briefly by Brunello to check out winter coats, before catching the end of Nuclear Club's first meeting, and then went to TOM Office Hours, replied Blake, and worked late into the night with Jorge
//09.29.2026 Our discussion group did not meet this morning and nobody messaged in the chat, then messaged Alex Yang and Xin for the Retail and Luxury Goods Conference (occurring the weekend of October 17th), before going to STRAT (Alterac case about game theory and building additional fiber optic supply), then went to MKT (where we analyzed the Super Bowl ads), and then I had lunch with Kelly Franson (and started the TOM Problem Set 2 with her), before going to FIN1 (where we projected and analyzed the decision to invest in solar panels for a person), then I called the Harvard Clinic to reschedule my visit with my PCP (Dr. Lisa Starobin), before going to drop off a mooncake for Nos and ask about the next steps to apply for a Federal Unsubsidized Loan, then skipped all my evening events (HKS Quantum and Nuclear SMR, Hospitaly and Travel Club Welcome Happy Hour, and Section I AABA dinner) to nap, before finish and submitting my TOM Problem Set 2 after checking with Jorge
//09.30.2026 Slept one hour last night and started with FIN1 (discussed the IRR of Patrimonio Hoy for a family) to start this morning, then had STRAT (where we discussed what the founder of Keroche should do against the govt. allegations and EABL), followed by a resting session at lunch and then TOM (where we examined Toyota's factory operating principles), then had RCHQ on sexual harassment, and then I DM'd Jake Fingert for Rishab on Linkedin (got the number from John Liss), then went to the IWC Schaffhausen event in Back Bay, followed by responding to Johnette and taking a 1.5 hour nap, before calling Anchal for DRF and starting cases for tomorrow
//10.01.2026 First day of October, wow, had FRC (discussed the Twitter case for Stock Based Compensation), then had TOM (discussed the Tessei speed train cleaning case in collaboration with Prof. Ryan Raffaelli), then had Oliver Booth's MyTake (man went to Roxbury Latin, then Eton College, then Oxford PPE, and now HBS), then had RCHQ check in with Jo, before having my second writing session with Karen, going to dinner with Collin Johnson, and ending the night with Brandon Goldstein's birthday party
//10.02.2026 Made it to Friday (incredibly long but rewarding week), chilled today (didn't have a goal to make a comment), started with LEAD (where we discussed the Morgan Stanley case), and then had FRC (where we had the Circular AI Financing case), before Grace's MyTake (her parents were doctors who got investigated by the FBI and moved back to China), and then I took a nap and tried to get through my emails before taking a bath to end the night and going to bed
//10.03.2026 Skipped all social activites today, was very anxious, restless, and careless (forgot Target gift card, kept making small mistakes) today, went to pick up hangers from Muji, hand soap from Lekker Home, and chargers along with kitchenware (plates, bowls, and silverware) from Target, and also called Xin for the Luxury and Retail Goods Conference (which she agreed to come to), then worked on the DRF case
//10.04.2026 Did the DRF Super Day in the morning (I really liked the people, and I'm pretty nervous), then went home and decompressed, called Grandma (she was on a wheelchair today but not very talkative), then called Somu to catch up, and called Mila Escajadillo (she is organizing the Retail and Luxury Goods conference, but she is kind of still and not flexible (?)), then picked up dinner at Aman Palace before going to Whole Foods to get La Croix's, eggs, and fruit, and ended the night calling Mom and Matt
//10.05.2026 Two case day thankfully, started the day with MKT (where we discussed Meta and Digital Advertisement), then had FIN1 (where we modeled the NPV and IRR of Ocean Carriers under US and HK tax jurisdictions), afterward I went back home to take a nap before waking up to go to the Disability Student Association leadership meeting followed by the fireside chat with Mike Doustdar (CEO of Novo Nordisk), and then had a long chat and walk with Jorge (chatting about selling GLP-1 to dialysis patients) and stopping by the AL alumni networking event in Chao, before ending the night the the quantitative MKT quiz
//10.06.2026 Another two case day, started with MKT again (where we discussed the HBS Online Digital Marketing case) and then had FIN1 (where we modeled the projected market cap and stock price of Progyny), then we had Oscar's MyTake (his parents fought over their family business), then went to listen and meet with Hillary Super (CEO of Victoria Secret) and got her contact, before going to chat with Meg Bredemeier (who found me through HBS ClassCards), and then met with Brandon Farwell (GP at XFund who went to Menlo), and tried to get SF WesTrek tickets (but they sold out instantly), and then took a nap before doing the TOM Shad Process Design quiz and FIN1 Online Excercise 1 quiz
//10.07.2026 Had FIN1 today and then got group lunch with Professor Madhav Kumar before the TOM Shad Process Design (which was way harder than I thought it would be, we only got the Cycle Time down to two minutes when the Takt Time is 30 seconds), then went to Atlas' restaurant for Sam and Harshita's birthday drinks
//10.08.2026 Had the TOM Shad Process in the morning (we improved from 16 units made in 24 minutes in the first run to 28 units made in 24 minutes in the second run), then stayed at Shad to do the $10 DEXA scan (I am underweight but have sufficient muscle mass), then went by Audemar Piguet in Back Bay (and met Will who offered me two Code 11:59s and one Royal Oak Offshore), before going to Copley Place and joining the Student Accessibility Advisory Group (SAAG) call and picked up a shirt at John Varvatos, then got back to campus and had a group coffee chat with Professor Kumar (along with Cindy Li and Nick White), before taking a nap and catching up with Kush at his apartment
//10.09.2026 Woke up much earlier than my set alarm today at 10:30a (compared to my expected 1p, but only slept six hours and couldn't sleep more), then listened and watched Kanye's Runaway live performances and music video (it's dark poetry), then picked up my ID from the Aldrich security office (they have no windows), before going to the REEF maker space to check for my High Line water bottle (which they didn't have), and then went to Rimowa to pick up my suitcase (they put an ugly light gray handle on it and I'll have to go back to replace with a black handle), and then went home to catch up with Roger (which was nice but still aren't that close), before driving to Black Bear Lodge on Stratton Mountain in Vermont with Brandon Goldstein and Jackson Wagner (fun fact Brandon mentioned is that Vermont is green mountain in french 'ver' ''mont')
//10.10.2026 Section I retreat at Stratton Mountain in Vermont today, skipped the hike but went to Brewfest, then got dinner and watched the Texas vs Oklahoma game, before hitting the hot tub and then bed
//10.11.2026 Drove back to campus from Vermont today (stopped in Brattleboro with Brandon and Jackson to get lunch at The Works Cafe), then took a nap, before calling Mom, researching different Grand Seiko pieces, and going to bed
//10.12.2026 Went to European Watches in Back Bay, then went to first DRF meeting before briefly going to Manasi's in OWA for a social, and ended the night doing the TOM practice midterm with Cindy
//10.13.2026 Back to classes today, started with STRAT (had the LEGO case) and then had FIN1 (had the music royalties case), before going to Spangler to pick up the McKinsey case and the rest of the TOM cases, then took a nap and rested, before going to the TOM Midterm Review session, followed by dinner with Anthony Vu
//10.15.2026 Had FRC (where we did the Costco case and Kush's FRC professor subbed for George since George had a board meeting he needed to attend), then got cold called for the first time for LEAD (where we discussed the Heidi Roizen case), before taking the TOM midterm (which was pretty difficult), and then going to pick Xin up from the airport, followed by a quick break at home before ending the night going to pick Alex Yang up at the airport
//10.16.2026 Had LEAD (Walmart CISO case), FRC (Indian Saree Cost Attribution Case), and LEAD (Georgia State University case) that Xin sat in on, then introduced Xin to Alex Yang before briefly resting and going to the panelists dinner at Dear annie, and ended the night with doing the FIN1 excercise and going out at My Girl with Jared Vere, Adrianna Beer, and Robin
//10.17.2026 Retail and Luxury Goods Conference today with Xin Shui and Alex Yang
//10.18.2026 Started the day with DRF Big/Little brunch with Manasi, Sreeni, and Jeremy, and then went home to rest for a bit, and then walked the Charles with Sunshine, before walking around Harvard with Xin, then called Luca with Angela, and ended the night getting dessert with Alex Yang and calling Mom and Matt then reaching for MKT and studying for STRAT midterm
//10.19.2026 Had MKT first thing in the morning (discussed the Glossier case and Alex Yang made a comment at the very end of class haha), then studied for STRAT and took the midterm, before going to meet with John Nordin followed by DRF meeting, took a hot bath and called it an early night
//10.20.2026 Had a three case day with STRAT (Baskin Robbins case), MKT (Quartz Shower case), and FIN1 (Pension Portfolio Management case), then had my 4th writing session with Karen (we covered Drowning in Abundance and midterm prep), before going to coffee chat Anchal at Tatte, and ended the night with hotpot with AABA homies
//10.21.2026 Had another three case day with FIN1 (the hospital endowment case), then STRAT (the Disney case), and LEAD (the John Deere diversity case), then went to Dodge & Cox information session, followed by my first Student Accessibility Advisory Group (SAAG) meeting, and watched 12 Angry Men with Section I in Aldrich 011 (not sure why we didn't do it it in our classroom 010), before ending the night at Grafton's (first time) with the fellas (Scott, Tom, Wade, and Nick White)
//10.22.2026 Had LEAD (did the three hour feedback practice class) and then TOM (ReUp AI classifier class), then went to establish care with Dr. Starobin (and learned that her daughter is a PhD at Stanford!), followed by paying a visit to Long's (Peggy wasn't there so met with Pierre) and picked up my suitcase from Rimowa, then went to MIT x HBS x HKS event (and saw Collin and met Angelica), then ended the night at Han for AASU x Canada Club hosted Drake Night
//10.23.2026 Had LEAD (12 Angry Men discussion) followed by a long break (three hours) before TOM (discussed the AI in drug discovery case), also had my Hospitality and Travel Club interview during the break in between classes, and had RCHQ for Section Dues after TOM, then went home to rest for a bit before driving to Newton for dinner with Professor Bussgang and his wife at their home
//10.24.2026 Slept for nine hours last night (much needed), then went to visit Long's (Peggy was on vacation), then picked up some boots at Christian Louboutin and YSL, before getting dinner with Santhosh, Cindy, and Wilma at Izayaka Ittou before studying finance to end the night
//10.25.2026 Started the day getting brunch with Mia Krishnamurthy and DRF gang, then went home to take a nap, before waking up and wasting a lot of time watching YouTube and scrolling Instagram, and finally locked in to begin work at 11:30p, will end the night with MKT midterm writing, FIN1 poll and case reading, and completing the FIN1 practice midterm
//10.26.2026 Started the day with MKT (midterm discussion in class today for Adeo Health case) and FIN1 (discussed the second part of Partners' case), then had group meeting with Professor Raffaelli (and Jenny, Jorge, Brendan, Krtin, Alex Bruner, and Carlos), before going to FRC Midterm Review session (which was hosted by a TA that didn't really know the FRC concepts well), before going to the Prime Culture session with Michael Discenza, and then taking a nap before waking up to finish LEAD post and FIN1 studying
//10.27.2026 Started the day with MKT (Hindustan Lever Limited Shakti Women Distribution case) and then went back home to study for FIN1, then took the FIN1 midterm, and went home for a bit after, followed by attending the In-Q-Tel fireside chat with Andrew Schwab, and ended the night getting dinner at Darling with Philip, Joan, Alexis, and Mary for Hospitality Club
//10.28.2026 Started the day with FRC (case on hospital operation cost breakdown), then had lunch with Professor Kempf in the Chao Center, before going to LEAD (for our three hour midterm), and then resting at home for a bit before going to BCV's event at Source, and ended the night getting dinner with Kush and Krtin then studying for FRC
//10.29.2026 Started the day with LEAD (UAE TelCo to TechCo transformation case), then went home to study for FRC, followed by taking the FRC exam (it was quite hard), and then went home to rest for a bit before going to Gordo fireside chat, then went home for chicken and rice dinner, and ended the day with Gordo at The Spee
//10.30.2026 Drove to the city for Halloween today
//10.31.2026 Slept in the Jeep last night (slept for four hours reasonably well), woke up and then went to Maman to pee, before going to Rolex in Meatpacking (where I met and worked with Esther Strawder and got on the list for a white Datejust 41mm, which should take four to six months of waiting), also stopped by Brunello and Empressa (to see the wolf coat), then went to Abracadabra to look for a fangs and a dracula costume (found and rented one of the two), before going to Saks Fifth Ave to pick up bigger Louboutin Samson (chelsea) boots, stopped by Home Depot for take, and got dinner with Bradley before going out with Pablo and crew
//11.01.2026 Returned the YSL boots, size 40.5 Christian Louboutin boots, and the halloween costume then drove back to Harvard
//11.02.2026 Woke up kind of sick today, started with MKT (discussed the Starbucks $40mm customer service investment decision case) and then had FIN1 (where we discussed the Beta case), followed by an impromptu lunch hang with Jorge (where we ordered Beef Gyu Don bowls and ate under Schwartz Pavillion), before buying tickets for FBS Vose Art Gallery, followed by RCHQ with Jo, and then had another small group chat with Prof. Raffaelli (accidentally signed up for both), then went home and took a 10 minute nap before attending DRF IC for Vector (founded by Evelyn Hsu) vritually (since I'm feeling sick), and ended the night with MKT Quantitative Exercise #2
//11.03.2026 Started with STRAT (where we discussed if Disney should acquire Pixar) then went to MKT (where we did the digital ads simulation), before going home to join the DRF Kickoff Option B Zoom, followed by FIN1 (where we discussed Beta and stock additions to portfolios further), and then went to FIN1 review session followed by HBS & MIT Nuclear Mixer then AI Rolodex, ended the night with a nap and prepping cases for tomorrow
//11.04.2026 Started with LEAD (where we discussed the Coohom Chinese interior design software case and I raised my hand 14 times but didn't get called) and then had STRAT (where we discussed the menstrual undergarments case and I was the first comment of the class), then went ti Chase to shutdown BrailleWear account, followed by office hours with Founder's Collective, and then had the November Disability Student Assocation meeting, before the coffee chat with Mateo (building Attractor), and ended the night having dinner with Kristopher and calling Alex Yang for fundraising
//11.05.2026 Started with FRC (had a sub today and we discussed the swedish bank expansion case) then had LEAD (where we discussed the ecommerce in a family business case) before ending with TOM (where we discussed the IDEO innovation process case), then I met with Melody Na for coffee at Phin (tried the coconut water espresso which was good but made me nauseous), before going to the group coffee chat with Professor Castro-Pires, and ending the day with Family Business Club dinner at Le Voile
//11.06.2026 Started with LEAD (had the JC Penney case) and then went to FRC (had the Nordstorm case) and ended with TOM (with the Google Moonshot X case) and did not get called in any of the classes despite raising my hand 10+ times in each of them, then went to an event hosted by Comma Capital, before going to DRF poker night and ending the night with Lanner Noodles and a bath
//11.07.2026 Picked up Maureen Zhang and drove to Portland Maine and Old Orchard Beach for DRF Retreat today
//11.08.2026 Drove back to campus today, took a nap, then went to dinner with the boys at Maharaja, before calling Alex for Boost Engine fundraising, and then called Mom to end the day
//11.09.2026 Started with MKT (discussed the Longchamp case) and then had FIN1 (where we talked about DraftKing's budget deployment through the lens of adding a stock to a portfolio), and then had Anthropic's S-1 debrief with George, before going to try to return and install a sole protector for my chelsea boots (and failed) while calling Padam in the mall, before going back home and stopping by the Lecture that Last (wasn't very good), and going to SCD to work on the Roblox assessment with Will and Justin, and ending the night wit the FIN1 Exercise #3, LEAD Reflection #3, and FRC Mid-Semester Feedback Poll
//11.10.2026 Started with MKT (discussed the FARM Rio case) and then had Vani's MyTake before FIN1 (continued discussing DraftKing's budget deployment), then caught up with Alexis (talked about XIG), and then swung by Professor Vikram's session on Anthropic, before going home to Zoom with Karen for our writing session, and then went to dinner with Chauncey (GP at XYZ Ventures) before spontaneously going to watch You Can See Everything with Angelina, and then stopping by BSMT and going to Scott's for the afterparty with Sterling, Grace, Galen, Brendan, and Tom
//11.11.2026 No class today (for Veterans Day) and woke up at noon (but only slept seven hours since I went to bed at ~4a), then caught up with Madi about the CoS opportunity for Alfred, followed by DRF sourcing training with Claire Smilow, and then went home to rest for a bit before meeting Leo Cui at Spangler, afterward headed to Newbury to meet with Peggy but she was booked up so I stopped by Ralph Lauren (and picked up the navy bear sweater) before going to David's Instant Shoe Repair (but they were closed) so I stopped by My Girl (which was hosting a Veterans Day private party) and had dinner at JiBei Chuan (very good)
//11.12.2026 Started with FRC (Ball Corporation case discussing Economic Value Added [EVA] metric) and then had LEAD (discussed the Carrol mining case, and had lunch with Carlos, before going to TOM (had Indigo seed adaptation case), followed by a fireside chat with Aryaman Birla, then dropped off my boots at David's Instant Shoe Repair, before going to pick up my Stone Island package at FedEx while listening to DRF SVB training, and washed the Jeep (right after it started raining) and cancelled both Prestige and Classic car wash subscriptions, then went to Vose Galleries, before grabbing dinner with Wade and Emmett at Faccia a Faccia (the steak was very good), and ended the night at Grafton's with the rugby guys
//11.13.2026 Started with LEAD (had the Rakuten English conversion case) and then FRC (had the BMW carbon accounting case) and went to Pura Vida for lunch with Tulsi, Anusha, and Kelly before ending the day with TOM (discussed the Fuyao Glass manufacturing plant case), then called John for his skin AI startup before calling Mark to work on GSB, and ended the night with hot pot (at Da Long Yi) and karaoke with AABA
//11.14.2026 Woke up at noon (slept eight hours) and went to the ETA conference, then went for a jog, before calling Alex for fundraising, and ending the night at Kris & Kev's birthday party and Encore
//11.15.2026 Had my birthday today, got lunch with Xinyi, and then took a nap, before going to dinner with Kush at Contessa
//11.16.2026 Started with MKT (discussed the Japanese Game revenue increase case) and then had FIN1 (discussed the drug royalty case), before having Section I Rolodex Lunch, and then filled out IFC preferences (ranked Japan first after conversation with Mom), before going to fireside chat with Yung Gravy, and headed to Newbury to visit Peggy (and put in a request for a 40mm white gold fluted Landdweller), before going to DRF (heard Boston Square Labs pitch), got Chipotle after with the team, and went home to take a nap before waking up to take MKT Quantitative Exercise #3, and called Alex
//11.17.2026 (:
//11.18.2026 Started with FRC (had the Wells Fargo fraud case) followed by LEAD (where we discussed the success of Netflix), and then I went to lunch with Luis @ Smoot, before going back to campus for TOM (had the Beer Game), and then went to HBS' Shark Tank night (Mansi won), before going to BCG dinner hosted by Hannah and Sterling @ Barcelona Wine Bar, and ended the night chatting with Santhosh
//11.19.2026 Started with FRC (discussed the Alibaba IPO and governance case) then had LEAD (discussed the Lisa Su case), before getting Holidazzle tickets (Krtin pulled through and got me one) and Brielle's MyTake, and then had TOM (discussed the rose producer in Kenya case), and then went to the fireside chat with Vicky Tsai followed by the Vetting Life Science Idea session, and ended the night with dinner in Seaport and The Venetian
//11.20.2026 Ross is visiting!
//11.21.2026 Harvard Yale Game (we lost)
//11.22.2026 Had brunch @ Krasi with Angela's Oxford friends (Sabrina (LEK), Michael (HLS), Luca (Jane Street), and Alex (MS Data Science), then went to get froyo at BerryLine and waffles and Zinneken's, before going home to take a nap and waking up to facetime Mom and do cases
//11.23.2026 Started with MKT (had the Fortis steel straps case and Angela came to visit class) and FIN1 (discussed the Dicerna case on Bain Life Sciences investment), and then had Patrice's MyTake, before my writing session with Karen, and then went to office hours with Jo (he said not to worry about recruiting until spring), and then went to DRF meeting, before getting dinner with Angela, her mentor Sean, and his wife Kaitlyn, before ending the night getting Berryline with Jennifer and Xinyi, and submitting my LEAD Reflection Module 4
//11.24.2026 Free at last!
//11.25.2026 Slept until noon (accidentally fell asleep on the couch) and then relaxed at home until dinner (went to Sanbada with Angela and she treated me for my birthday), before going back home for an early bedtime
//11.26.2026 It's Thanksgiving day, went for Dim Sum in Chinatown for lunch with Angela, before picking up mooncakes and going to Jana's home for Thanksgiving dinner, ended the night calling Dad, Mom, and Matt for Thanksgiving
//11.27.2026 It's Mom's birthday today (I wished her a happy birthday via text), and then went to lunch with Angela at Lanner Noodles in Seaport, before dropping Angela off at the airport, and going to Ralph Lauren where I met Seth to get my tuxedo fitted, and then went and got my haircut at SKA Hair Studio, and ended the night getting dinner with Seth at Yume Ga Akukara in Seaport
//11.28.2026 Woke up at noon and then worked out briefly with Nick White, before going to Back Bay to get fitted for Tuxedo (ended up getting from Suitsupply), before getting dinner with Jorge (at Shojo), and then got Izayaka with Naoki and Jorge, and ended the night doing accounting for my personal finances
//11.29.2026 Woke up 1:30p and then worked on personal accounting until 4:30p before going to Saks to find shoes for Holidazzle, before going to calling Vivaan to catch up on the finance benchmarking project, and then went home, dropped off salt for Michael and Harshita, then jogged to Curry Chapter, before going to CVS to pick up heel cups and protein shakes, then walked home and called Mom to end the night
//11.30.2026 Last day of November (wow) and back to classes today, woke up and read the FIN1 case before going to European Watch Co. to pick up the DJ and was 40 minutes late to class due to a credit card problem, then had lunch and read for STRAT, before going to STRAT (discussed the the McBain AI consulting case, our last case), before going to Suitsupply to try on the tuxedo, and then went to DRF meeting, followed by a chat with Mukesh Loganathan for his company, and ended the night with FIN1 Online Exercise #4
//12.01.2026 First day of December (wow again), had our last STRAT class (had an overall class), followed by a long lunch break where I called Ilay Gabor with Sol and got lunch at Pura Vida with Alex and Elsa, before going to FIN1 (where we discussed the Kerr-Mcgee case further), and then went to a Deep Tech Club chat with Shao Yuan Chew Chia, and then went to FIN1 office hours, before ending the night getting hot pot at Lamei Hotpot in Brookline with AABA people
//12.02.2026 Had FRC (discussed the Lehman Brother's Repo 105 case) and then had LEAD (discussed the HBS BCG and MIT Harvard PhD couple case) before having Michelle's MyTake followed by RCHQ where we got to see our seating chart for next semester (I'm in the Sky Deck), and then went to WSA Review Sessions for TOM and STRAT, before going to Brookline / Chestnut Hills to pick up tuxedo shirt (got an Eton's pleated shirt from Bloomingdale's) and borrowed Seth's loafers, and ended the night getting dinner with Seth at a hand roll restaurant beside his house
//12.03.2026 Started with FRC (discussed the Roblox deferred revenue Robux case) then had LEAD (discussed the Harlem Children's Zone case where the protagonist came and spoke to our section), before getting lunch and listening to David Lee's MyTake, followed by TOM (discussed the Jewish food bank digital platform case, second to last case), then sent to the WSA FRC and MKT review sessions, before going to pick up my tuxedo at Suitsupply (1 minute before they closed), and then went to V11 Poker Night in Kendall Square, and ended the night getting some Joe's, picking up wine, and going to Kevin Zhang's birthday party in the McCulloch lounge
//12.04.2026 Started with LEAD (discussed the alumni profiles and shared our memoires) then had FRC (discussed the SVB case), before lunch (where I met the guy who has been organizing all the VC talks with Santhosh) and printed Michelle's MyTake photo to sign and give to her, then had our last TOM class (gave feedback through the poll and did the professor roast), afterward went to Long's to check out jade pieces, before coming back home to tidy up, nap, and end the night with Holidazzle
//12.05.2026 Woke up around 11a and went to lunch with Kelly at Kava, before hanging out with Santhosh at Boston Common and Beacon Hill, then went to dinner with the Section at JinJee, before ending the night with Iris, Kush, and Santhosh at My Girl
//12.06.2026 Sunday Funday, started the day at 1p where I went to meet Cindy to start studying for Finals, before ordering DoorDash and almost not being able to find it (it was at the Spangler door by the roundabout), and then went home to clean up after the afterparty, before catching the end of the Christmas Concert in The Chapel, and swung by the Section movie night, then FaceTime'd Mom and Angela for a few minutes, and ended the night working on personal finances, cases, and signing up for the Japan Trek
//12.07.2026 Started with our last MKT case today (discussed the fall of Nike) and then had FIN1 (discussed the Peloton stock valuation case), before listening to Kevin Zhang's MyTake and having lunch with Ani, Kush, and Katherine at Si Cara, and then did the FIN1 poll, before going to the WSA Review Sessions for FIN1 and LEAD, and then went to MKT Final Review w/ Professor Kumar, then met with Galen, Michael, and Will to plan the Raffaelli roast, and ended the night stopping by the Colombian Section I+B Mixer and doing the final MKT Online Exercise #4
//12.08.2026 Had a late start today at 11:10a with MKT (discussed the Wrap Up slides, did the feedback survey, and did the section roast), then picked up soup for lunch and listened to Tulsi's MyTake, before having FIN1 (discussed the Wrap Up slides, filled out the Feedback Survey, and did the Section Roast), and then had our STRAT Section Roast, before going to Guided Meditation with Teresa in The Chapel, and then met with Nick Ng for TOM tutorial, and went to STRAT Module 4 to 6 review, before meeting with Galen, Will, Michael, and Harshita to do a dry run for Professor Raffaelli's roast tomorrow, and came home to eat Wonton Noodle Soup, shower, and sleep, feeling so tired, cold, and ill today
//12.09.2026 Started with FRC today (discussed the Letter from Prison case and had George's roast, had our last class) then had a long break (three hours) where I got lunch with Pablo and Galen helped me with the Raffaelli roast script, before going into LEAD (discussed the exam details and had Raffaelli's roast, had our last class), and then stayed for the first 30 minutes of Flag Day Pt. 2, before going home to take a hot bath and sleep (my body was aching and I was shivering), ended the night doing the LEAD and FRC second half case feedback surveys and doing MKT and FIN1's feedbacks
//12.10.2026 Had TOM Final today (submitted 20 minutes late, hopefully it is ok), and then went to Muji to pick up hangers and some other miscallenous items, before going back home to take a nap (still feeling sick and relatively weak, but much better than before), ended the night doing the LEAD evaluation and other administrative tasks (scheduled Quin House interview, did FRC Case Feedback Poll, submitted Hurtigruten case, and signed up Japan Trek early bird)
//12.11.2026 Had STRAT Final today (submitted first version on time without the word count and second version three minutes late with the word count), and went home to rest and nap, before getting dinner with Monica at Iru, and picking up NyQuil at the Harvard Square CVS to stay in, sleep, and recover
//12.12.2026 Woke up at 2p, lounged around and FaceTimed Joshua Dong, then cleaned the apartment before going to Champagne and Shackles with Section D, and ended the night going out at The 'Quin
//12.13.2026 Woke up at 1p (no more shivers, fever, or aches but still congested), layed in bed until 2:30p then went and met Andy Sheng for a coffee snack at Peet's Cafe (the Harvard Square location doesn't have sandwiches), before coming back home to call Grandma, and then did my laundry and took a nap, then FaceTimed Mom to end the night
//12.14.2026 Had FRC Final today, then went home to rest, and took a nap, before meeting Seth for dinner at Tonino's and ended the night preparing for MKT tomorrow
//12.15.2026 Had/gave MKT today, then had lunch with Krtin at Sumiao (very good and diverse menu), before going home to have the second session with Akshay, followed by going to Levi's and the christmas market with Anjeli, and then had Qiao Lin hot pot for dinner with Katherine and Kai, and ended the night getting a drink at Grafton's
//12.16.2026 Had a rest day, went to FIN1 review session, then the HBS holiday party, then ran errands (got toilet paper and paper towels at Target and RX bars at Whole Foods), followed by dinner at B2J, and went to bed
//12.17.2026 Had FIN1 final today (fucked it up bad), and then went to exchange sweater size at The Andover Shop (ended up exchanging color and size, from navy to moss and small to medium), before having dinner at Cafe Sushi, and ended the night going to Grafton's for Caton's Goodbye Drinks and drove home with Jay Huang, and sorted my cases and prepped for LEAD
//12.18.2026 Had LEAD and finished finals today!
//12.19.2026 Flew to San Diego (SJD) today
//12.20.2026 Made it to Cabo today
//12.21.2026 Second day in Cabo, had dinner at Sunset Monalisa (8/10)
//12.22.2026 Third day in Cabo, booked the fishing excursion for Friday (Christmas), and found a very good sushi counter (MeMo Nigiri Bar)
//12.23.2026 Fourth day in Cabo, played pickle ball, and ate tacos in downtown Cabo
//12.24.2026 Fifth day in Cabo, Matt got sick so canceled fishing tomorrow, went to San Jose del Cabo for dinner
//12.25.2026 Sixth day in Cabo, it's Christmas today, hung out on the rooftop pool and got dinner at Toro
//12.26.2026 Seventh and final day in Cabo, flew back to SFO today
//12.27.2026 First day back home, met with Vivaan to begin working on the Finance Benchmark, did my laundry, and played some League and relaxed
//12.28.2026 Went to visit Jakob today at R, think I am catching a cold / getting sick, and counted that I missed 11 days of commits this past year (perfect execution is really hard for even something so simple)
//12.29.2026 Woke up and called Nobita Shu (Leland prospective client, quiet Chinese international student with camera off), then got coffee with Ian at Campbell Philz (ran into Collin and Milan), before going to Best Buy Almaden to pick up a charging pack for my Whoop, and then went home to eat dinner, and sorted out Jennifer's CES ticket and the FinanceBench recruitment messages
//12.30.2026 Woke up and went to pick up Portugese egg tarts today, then went to a very good cafe by downtown San Jose, before going to do my Global Entry interview, followed by dinner with Mom at SiJie, and then got groceries at Whole Foods and went home, also learned we got another BMW today
//12.31.2026 It's New Year's Eve, to a phenomenal 2027.
//01.01.2027 First day of 2027, got coffee with Vivaan and Pastor Dang, picked up dinner for the fam at Miyakko, and went to Somu's to surprise him for his birthday