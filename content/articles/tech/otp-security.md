---
id: otp-security
title: How does an OTP protect your money?
short: OTP security
subject: tech
hook: Six digits that vanish in a few minutes stand between a thief and your bank account. Here is why that tiny code works so well, and when it does not.
certainty: mixed
certainty_note: How one-time passwords are made, and the RBI rules on them, are written down in public standards and circulars and are certain. How safe SMS codes are compared with apps, fingerprints or passkeys is still argued over by security experts, banks and regulators.
surprising_fact: With an authenticator app, the 6-digit code is never sent to your phone at all. Your phone and the bank's computer each work out the same code on their own, using a shared secret and the time on the clock.
facts:
- "Usual length of a bank OTP: 6 digits, which allows 10 lakh (1 million) different codes"
- "How often a standard time-based code changes: every 30 seconds (international standard RFC 6238, 2011)"
- "Standard for counter-based codes (HOTP) published: December 2005"
- "First published scheme for one-time computer passwords: Leslie Lamport, 1981"
- "RBI made an extra check, beyond the card details, compulsory for online card payments in India: from 1 August 2009"
- "RBI rules allowing more kinds of second check than the SMS OTP for digital payments: in force from 1 April 2026"
- "Report an unauthorised transaction within 3 working days: zero liability if the fault was elsewhere in the system, under RBI rules from 2017"
- "India's national helpline for cyber fraud: 1930, and the portal cybercrime.gov.in"
links:
- to: passwords
  type: deeper
  why: What makes a good password?
- to: cybersecurity
  type: evidence
  why: How do hackers break in, and how do we stop them?
- to: upi-payments
  type: home
  why: How does UPI send money in seconds?
- to: money-banks
  type: home
  why: What does a bank do with your money?
- to: cryptography-maths
  type: surprise
  why: How does maths keep secrets safe?
- to: biometrics
  type: deeper
  why: Can your face or fingerprint replace a code?
sources:
- Moneylife, 'Bank of Maharashtra OTP system breached; Rs92.5 crore siphoned from accounts including BCCI and state road scheme', 20 December 2026.
- National Herald, 'Hackers breach Bank of Maharashtra OTP system, siphon off Rs 92.5 crore', 20 December 2026.
- The Quint, 'Bank Of Maharashtra Cyber Fraud: ₹92 Crore Stolen From BCCI, State Govt', 20 December 2026.
- Reserve Bank of India, circular 'Credit/Debit Card transactions: Security Issues and Risk mitigation measures', 18 February 2009.
- Reserve Bank of India, press release 'RBI issues Directions on Framework on Authentication Mechanisms for Digital Payment Transactions', 25 September 2025.
- KPMG India, 'Reserve Bank of India (RBI) Authentication Mechanisms for Digital Payment Transactions Directions, 2025', December 2025.
- Reserve Bank of India, circular 'Customer Protection: Limiting Liability of Customers in Unauthorised Electronic Banking Transactions', 6 July 2017.
- Internet Engineering Task Force, RFC 6238 'TOTP: Time-Based One-Time Password Algorithm', May 2011, and RFC 4226 'HOTP', December 2005.
- Leslie Lamport, 'Password Authentication with Insecure Communication', Communications of the ACM, November 1981 (as described in Cornell University course notes, CS 513).
- Adam Shostack, 'Origins of time-sync passwords', 2009.
- US National Institute of Standards and Technology, Digital Identity Guidelines, SP 800-63B-4.
- National Payments Corporation of India, UPI Product Booklet.
- Unique Identification Authority of India, 'About Authentication'.
- Kerala Police, 'National Cyber Crime Reporting Helpline No 1930'.
news:
  date: 2026-12-21
  headline: "Hackers broke into Bank of Maharashtra's OTP system and took about ₹92 crore"
  text: Between 14 and 17 December 2026, hackers broke into the systems of Bank of Maharashtra, a public sector bank based in Pune, and siphoned off about ₹92 crore, according to Pune Police. News reports said the bank's one-time password (OTP) system had been breached. The money taken included about ₹88 crore from the account of the Mukhya Mantri Gram Sadak Yojana, Maharashtra's rural roads scheme, and about ₹3.5 crore from an account of the Board of Control for Cricket in India (BCCI). The BCCI later said the bank had reversed the full amount debited from its account, which it put at ₹3.92 crore. Pune Police registered an FIR at its Cyber police station on the bank's complaint, and Commissioner Amitesh Kumar said investigators were working to trace the accused and recover the money. The bank told the stock exchanges it had faced a cyber security incident that it did not expect to have a material impact on its operations. Police described it as an intrusion into the bank's own system, and this entry explains how an OTP is meant to keep money safe.
  sources:
  - Moneylife, 20 December 2026
  - National Herald, 20 December 2026
  - The Quint, 20 December 2026
quiz:
  t: predict
  prompt: A bank sends you a 6-digit OTP. A thief who does not have your phone tries to guess it. How many different codes are possible?
  options:
  - t: 10 lakh (1 million)
    ok: true
  - t: About 6,000
  - t: 999
  reveal: Each of the 6 places can be any digit from 0 to 9, so there are 10 × 10 × 10 × 10 × 10 × 10 = 10,00,000 codes. Banks also allow only a few wrong tries and make the code expire within minutes. So guessing almost never works. That is why criminals try to trick people into reading out the code instead.
try_this: "Make your own time-based code with a friend. Agree on a secret number, say 37, and tell nobody else. The code is the minute on the clock plus your secret, keeping only the last two digits: at 10:15 it is 15 + 37 = 52. Each of you works out the code alone, then compare. Did you get the same answer without sending it? Wait a minute and try again. Why would a spy who overheard 52 be stuck a minute later?"
myth:
  myth: If someone says they are from your bank and needs your OTP to stop your account being blocked, it is safe to tell them.
  truth: No real bank, police officer or government office will ever ask for your OTP. The code is your signature for one action, and reading it out lets a stranger sign for you. Hang up and call the number printed on your card or passbook.
---

## The short answer

An OTP, or one-time password, is a short code that works only once and only for a few minutes. Banks send it when you log in, pay online or change something important.

It protects you because a thief needs two things, not one. Your card number or password might leak. But the thief also needs the code that just appeared on your phone. A code that dies in minutes is almost useless to anyone who steals it later.

## How it works

Security experts talk about [two-factor authentication](?two-factor-authentication). It means proving who you are in two different ways. One is something you know, like a password or PIN. The other is something you have, like your phone.

Think of a school exam hall. The guard checks your admit card, then asks you to sign a sheet that changes every day. A copy of yesterday's signature sheet will not get anyone in today.

There are two main ways to make the code.

1. **The bank makes it and sends it.** Its computer picks a random code, stores it for a few minutes, and sends it by SMS over the [mobile network](mobile-networks). When you type it back, the computer checks that it matches and has not expired.
2. **Your phone makes it.** An authenticator app and the bank's computer share a secret key. Each one mixes that key with a number using the same [algorithm](?algorithm). In a counter-based code, the number goes up by one with each use. In a time-based code, the number is the current 30-second slot on the clock. Both sides get the same six digits without sending them anywhere. The maths behind this belongs to [cryptography](cryptography-maths), the science of secret codes.

Why expire so fast? Every minute a code stays valid is a minute a thief could use it. Short life plus few allowed tries makes guessing hopeless.

## Where it came from

Computer [passwords](passwords) began in the early 1960s. They had one big weakness: anyone who saw a password once could use it forever.

In 1981, the computer scientist Leslie Lamport published a clever fix. Each password in a long chain was used once and then thrown away. Someone who spied on one could not work out the next.

In the mid-1980s, the American company Security Dynamics built small hand-held gadgets called SecurID tokens. Each showed a number that kept changing with the clock. Pilot systems were sold in 1986, and offices and governments soon used them to guard their computers.

Engineers later wrote these ideas down as open standards that anyone could use. The counter-based method, called HOTP, came in 2005. The time-based method, called TOTP, followed in 2011. Most authenticator apps on phones use these standards.

## India's story

In February 2009, the Reserve Bank of India (RBI) told banks to add an extra check for online card payments. From 1 August 2009, a card number and expiry date were no longer enough. The second check had to use information not printed on the card. Over time, most banks came to use a one-time code sent by SMS.

As India's [digital payments](digital-india) grew, OTPs spread everywhere. [UPI](upi-payments), launched in 2016, ties your account to your phone, then asks for your UPI PIN for each payment. OTPs are often used when you first set up UPI or reset your PIN. [Aadhaar](aadhaar) can confirm who you are with an OTP sent to the mobile number registered with it.

In September 2025, the RBI issued new rules on checks for digital payments. From 1 April 2026, every payment still needs at least two factors, and for most online payments one must change each time. The SMS OTP stayed allowed. But banks could also use other checks, such as app-based codes or [biometrics](biometrics). The rules also make the bank responsible for keeping these checks secure.

{{story:cybersecurity}}

## The numbers that matter

- **10 lakh**: the number of possible 6-digit codes. A random guess has a 1 in 10 lakh chance, and banks allow only a few tries.
- **30 seconds**: how long each code lasts in the standard time-based method. Apps usually show a small timer running down.
- **3 working days**: under RBI rules from 2017, say a fraud was caused by a breach somewhere in the system. If you report it within 3 working days of the bank's alert, you lose nothing. If the bank itself was at fault, you lose nothing whenever you report it.
- **10 working days**: how soon a bank must put the disputed money back in your account while it investigates.
- **1930**: India's national helpline for reporting cyber fraud, open round the clock.

## What people argue about

**Is SMS good enough?** SMS codes work on any phone, even a basic one, with no app or internet. That matters in a country where many people are new to [online banking](money-banks). But an SMS can be caught or redirected. In a [SIM swap](?sim-swap), a criminal tricks a phone company into moving your number to a new SIM, so your codes go to them. US government guidelines now list SMS codes as a "restricted" option for this reason.

**What should replace it?** Some experts prefer authenticator apps, fingerprints or passkeys. Passkeys use [encryption](?encryption) stored on your own device and cannot be read out to a fake caller. Others warn that these need newer phones and more know-how, and could leave out older or poorer users.

**Who should do more?** Much OTP fraud works through [phishing](?phishing): fake calls, messages and websites that trick people into sharing the code. Some say banks should design systems that cannot be fooled this way. Others say customers must be careful too. And when criminals break into a bank's own computers, even the most careful customer cannot stop it.

## Myths and mix-ups

**"Bank staff may ask for your OTP to verify you."** They never do. A bank already knows who you are. Anyone asking for the code wants to use it.

**"An OTP alone can't move money, so sharing it is harmless."** The code is usually the last step. A thief who already has your card details or login is waiting for exactly that code.

**"An OTP makes me 100 percent safe."** It adds a strong lock, but [spam messages](tech-spam-email), fake apps and SIM swaps can get around it. Attackers can also target the bank's own systems, which no customer controls.

## What it means for you

Never share an OTP with anyone, even someone who sounds official. Read the whole SMS before typing the code. It usually says what the code is for, the amount and the shop or app. If the amount is wrong, or you did not start a payment, stop.

Turn on alerts for every transaction. If money leaves your account without your say, call your bank at once and block the card or UPI. Then call 1930 or report it on cybercrime.gov.in. Speed matters, because money can sometimes be frozen before it disappears.

RBI rules also protect you. When the bank or its systems are at fault, you should not lose money. And the bank, not you, has to prove it if it says you were careless. Good habits from [staying safe online](online-safety) still matter, because an OTP works best on top of a strong password.
