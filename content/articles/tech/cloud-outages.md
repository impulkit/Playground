---
id: cloud-outages
title: What happens when the cloud goes down?
short: Cloud outages
subject: tech
hook: One small program on computers far away stops working, and hours later a passenger at an Indian airport is holding a boarding pass written by hand. Here is how that happens.
certainty: mixed
certainty_note: How cloud systems are built, and what happened in famous past outages, is well recorded by the companies and by investigators. How much a country should rely on a few big cloud companies, and where its data should be kept, is still argued over by governments, businesses and experts.
surprising_fact: In July 2024, the company CrowdStrike pulled back its faulty update just 78 minutes after sending it. Fixing the computers it had already crashed took days, because many had to be repaired one at a time, by hand.
facts:
- "Share of world spending on rented cloud computers that went to Amazon, Microsoft and Google together: about 63 percent (July to September 2025)"
- "Windows computers crashed by a faulty CrowdStrike update in July 2024: about 8.5 million, under 1 percent of all"
- "Time to pull back that faulty update: 78 minutes. Time to repair every computer: days"
- "IndiGo flights cancelled in India during the July 2024 outage: more than 280"
- "Facebook, Instagram and WhatsApp went dark together in October 2021: for about 6 hours"
- "RBI rule for banks: practise switching their most important systems to a backup site at least once every 6 months (in force from April 2024)"
- "Distance between Microsoft's separate data centre groups in one region: usually several kilometres apart, and usually within 100 km"
links:
- to: cloud-computing
  type: deeper
  why: Where is "the cloud", really?
- to: data-centres
  type: deeper
  why: What keeps a data centre running through a power cut?
- to: airports
  type: home
  why: How does an airport keep hundreds of flights moving every day?
- to: upi-payments
  type: home
  why: How does UPI send money in seconds?
- to: cybersecurity
  type: evidence
  why: How do hackers break in, and how do we stop them?
- to: airline-bust
  type: surprise
  why: Why can an airline with full planes still run out of money?
sources:
- Business Standard, 'What is Microsoft Azure and how its outage disrupted IndiGo flights?', 14 December 2026.
- Deccan Herald (with PTI inputs), 'IndiGo flight cancellations: 51,000 hit by Microsoft Azure outage', 14 December 2026.
- GeekWire, 'Microsoft restores Azure storage after outage disrupts flights, school software and business apps', 13 December 2026.
- Saudi Gazette (Agencies), 'Major Indian airline cancels nearly 300 flights after Microsoft outage', 14 December 2026.
- The Tribune, 'Chaos at airports as Microsoft outage grounds over 280 flights', 20 July 2024.
- ThePrint, 'Microsoft outage disrupts IndiGo operations, nearly 300 flights cancelled, war rooms activated', 19 July 2024.
- IndiGo, press release 'IndiGo working to minimize impact of global cloud software outage on flight operations', 19 July 2024.
- Gulf News, 'Crowdstrike outage: Indigo issues handwritten boarding passes, passenger's post goes viral', 19 July 2024.
- Reserve Bank of India, press release 'Reserve Bank of India clarifies on impact of outage in Microsoft Services on its Regulated Entities', 19 July 2024.
- Business Standard, 'Microsoft outage: Indian flyers impacted, other services largely unaffected', 19 July 2024.
- Free Press Journal, 'Microsoft Global Outage: Indian Financial System Remains Largely Unaffected', 19 July 2024.
- Wikipedia, '2024 CrowdStrike-related IT outages'.
- Wikipedia, '2021 Facebook outage'.
- Meta Engineering, 'More details about the October 4 outage', 5 October 2021.
- ThousandEyes, 'AWS outage analysis: October 20, 2025'.
- TechInsights (Synergy Research Group data), 'Cloud Market Share Trends: Big Three Together Hold 63%', 19 November 2025.
- Microsoft Learn, 'What are availability zones?'.
- Reserve Bank of India, Master Direction on Information Technology Governance, Risk, Controls and Assurance Practices, 7 November 2023.
- Business Standard, 'NPCI meets major banks, UPI apps to discuss recent outages faced by network', 15 April 2025.
- Reserve Bank of India, circular 'Storage of Payment System Data', 6 April 2018.
news:
  date: 2026-12-15
  headline: A global Microsoft cloud outage forced IndiGo to cancel hundreds of flights
  text: On Sunday night, 13 December 2026, a fault in Microsoft's Azure cloud storage hit services around the world and lasted about 11 hours. It knocked out systems that IndiGo, India's largest airline, uses for bookings and check-in. The civil aviation ministry said IndiGo cancelled 287 flights on Monday, about 12 percent of its flights that day. Civil Aviation Minister K. Rammohan Naidu said about 51,000 passengers were affected and about 35,000 were moved to other flights. In its first findings, Microsoft traced the problem to a program called the Host Agent (RDAgent), which looks after servers behind Azure Storage, and said it found no sign of a cyberattack. This entry explains why one fault inside one cloud company can stop planes and apps far away.
  sources:
  - Business Standard, 14 December 2026
  - Deccan Herald (PTI), 14 December 2026
  - GeekWire, 13 December 2026
  - Saudi Gazette, 14 December 2026
quiz:
  t: predict
  prompt: In July 2024, a faulty update crashed millions of computers. The company pulled it back in 78 minutes. How long did it take to fix all the crashed computers?
  options:
  - t: Days, because many had to be fixed one by one, by hand
    ok: true
  - t: 78 minutes, because pulling back the update fixed everything
  - t: A few seconds, because the cloud repaired them automatically
  reveal: Many computers that had already crashed kept crashing every time they started up, so they could not download the fix. Technicians had to restart many of them in a special safe mode and delete one file, machine by machine. That is why airports and offices took days to get back to normal.
try_this: Draw your family's morning as a chain of boxes, for example alarm, water, gas, bus, school. Draw an arrow from each box to every box that needs it. Now cross out one box. Which other boxes stop working? Is there any box with lots of arrows coming out of it? That box is your family's single point of failure. Talk about what your family could do as a backup.
myth:
  myth: When a big website or app goes down, it must have been hacked.
  truth: Most big outages are caused by mistakes, not attacks. A faulty update, a wrong setting or a bug in one program is far more common. In the big outages of 2021 and 2024 described here, the companies said no hackers were involved.
---

## The short answer

Many companies no longer run all their own computers. They rent them from a few giant [cloud](cloud-computing) companies, such as Amazon, Microsoft and Google. That is cheaper and easier, but it means thousands of businesses share the same machines and the same software.

So when something breaks deep inside one cloud company, everything built on top of it can wobble at once. An airline cannot check in passengers. A shop cannot take orders. Nobody has to cut a cable or break in. A single bad line of code is often enough.

## How it works

Think of a big housing society where every flat gets water from one overhead tank. Each family has its own taps, buckets and kitchen. But if the pump for that one tank breaks, every tap in every flat goes dry together.

The cloud works in layers like that. An airline's check-in counter runs an app. The app talks to a booking system. That system runs on rented [servers](?server) in a [data centre](data-centres). Those servers save and read information from a storage system. And the storage system is managed by small helper programs that keep each machine healthy.

If one of those bottom layers fails, every layer above it fails too, even though nothing is wrong with them. Engineers call the hidden weak spot a [single point of failure](?single-point-of-failure).

To avoid this, cloud companies build in [redundancy](?redundancy), meaning spare copies of everything. Microsoft, for example, splits many of its regions into "availability zones": groups of data centres, usually several kilometres apart and within 100 km, each with its own power, cooling and network. If a flood or fire hits one zone, the others carry on.

Spare copies protect you from a broken building. They do not always protect you from broken software. If the same faulty update reaches every copy, all the copies fail in the same way at the same moment.

{{story:cloud-computing}}

## Where it came from

Outages are as old as computers, but shared clouds made them bigger. One fault can now touch thousands of companies at once.

On 4 October 2021, a command run during routine maintenance cut Facebook's data centres off from the rest of the [internet](internet-how). Facebook, Instagram and WhatsApp went dark together for about six hours. Engineers could not fix it from their desks, because their own tools ran on the same broken network. A team went to a data centre in California to reset machines.

On 19 July 2024, the security company CrowdStrike sent a faulty update to its software on Windows computers. About 8.5 million of them crashed, under 1 percent of all Windows machines. But those few machines ran airports, banks and hospitals around the world.

On 20 October 2025, a fault in the system that helps computers find each other by name hit a major Amazon cloud region, in northern Virginia, USA. Apps such as Snapchat and Slack stumbled, and full recovery took more than 15 hours.

After each outage, the company writes a "post-incident review". It explains what went wrong, minute by minute, and what will change so it does not happen again.

## India's story

On 19 July 2024, the CrowdStrike fault reached India's [airports](airports). IndiGo, the country's largest airline, cancelled more than 280 flights. Check-in counters switched to manual mode, and some passengers were handed boarding passes written by hand. IndiGo set up "war rooms" at four big airports to sort out the mess.

Banks mostly held steady. The Reserve Bank of India (RBI) said only 10 banks and finance companies had minor problems. The stock exchanges and the State Bank of India said they were not affected.

India's daily life now runs on IT systems. Train tickets, airline bookings, Aadhaar checks and [UPI payments](upi-payments) all depend on computers talking to each other. In March and April 2025, UPI had four outages in about three weeks. After the last one, NPCI, which runs UPI, met banks and payment apps to work out what went wrong.

{{story:upi-payments}}

Indian rules now ask for backups. Since April 2024, the RBI has told banks to keep a backup computer site far enough away that one disaster cannot hit both. For their most important systems, they must practise switching to it at least every six months, running on the backup for a full working day.

## The numbers that matter

- **About 63 percent**: the share of world spending on rented cloud computers that went to Amazon, Microsoft and Google together in July to September 2025. Roughly six of every ten rupees spent went to just three companies.
- **78 minutes**: how fast CrowdStrike pulled back its faulty update in 2024. Repairing the machines that had already crashed took days.
- **More than 280**: IndiGo flights cancelled in India during that outage.
- **6 months**: the longest an Indian bank may go without practising a switch to its backup site for its most important systems.
- **Within 100 km**: how close Microsoft's separate data centre groups in one region usually are. Close enough to share work quickly, far enough apart to survive a local disaster.

## What people argue about

**A few big companies, or many small ones?** Some experts worry that so much depends on a handful of mostly American companies. One mistake there can hurt airlines, banks and hospitals across many countries at once. Others point out that these companies have more engineers, more backups and better security than most businesses could afford alone, and that outages are still rare.

**One cloud, or two?** Some firms spread their systems across two cloud companies, so one can take over if the other fails. Supporters say it is safer. Critics say it doubles the cost and the work, and can add new ways for things to break.

**Where should data live?** Since 2018, the RBI has required payment companies to store payment data on systems inside India. Some people want more data kept in India, for safety and control. Others say strict rules raise costs and can make it harder to use the best global services. [Cybersecurity](cybersecurity) experts are found on both sides.

## Myths and mix-ups

**"An outage means hackers attacked."** Usually not. Most big outages come from a faulty update, a wrong setting or a bug. In the 2021 and 2024 outages above, the companies said no attack was involved.

**"The internet went down."** The internet itself rarely stops. What fails is one company's service, which many apps happen to rely on. Other websites keep working fine.

**"The cloud keeps copies, so it can never fail."** Copies protect against a broken machine or building. A software fault can copy itself to every backup too.

## What it means for you

When an [outage](?outage) hits, people with a paper or screenshot copy of their ticket and PNR number cope best. A little cash helps if card machines and UPI stop for a while.

If an airline says your flight is cancelled, check its messages before rushing to the airport. Airlines usually offer a refund or a free move to another flight. And if one airline keeps getting into trouble, it helps to know [why airlines can go bust](airline-bust).

Most of all, an outage is a reminder that the cloud is real machines run by real people. When those machines stumble, people fall back on the oldest backup of all: a pen and a piece of paper.
