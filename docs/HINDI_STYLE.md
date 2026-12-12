# Kyun Hindi style guide

Replaces every Hindi instruction in TRANSLATION_BRIEF.md (the "kids aged 8 to 13", children's magazine, तुम and Champak/Chandamama lines are retired). Based on how Dainik Jagran and Dainik Bhaskar write; evidence and file refs in `.local/hindi-style/jagran-bhaskar-analysis.md`. The English pages are final and not being changed.

## 1. Hindi is its own article
Write Hindi as a newspaper-register article from the same facts, not as a translation. You may choose your own opening, your own examples and analogies, and your own subhead wording. Drop an English analogy that reads childish or foreign in Hindi (a school class, a sandwich) and use an Indian civic, household or business example an adult knows, as long as it adds no new claim. Hindi and English framing may differ.

Must stay identical across languages (the frozen list, section 12): facts, numbers, names, sources, `links[].to` and `type`, ids, quiz answer keys and `ok` flags, the number and order of body headings, link/dictionary anchors and embeds. Everything else is the writer's call inside this guide.

## 2. Who we write for
An intelligent adult Hindi reader on a phone: reads Bhaskar or Jagran, UPSC aspirant, shopkeeper, parent, engineer in Indore or Patna. Curious, not an expert, no patience for being talked down to. Keep the wonder, say it plainly and once. Never a children's magazine, never a lecture. Every number has a source (the sources[] field stays English).

## 3. Register
- Standard newspaper Hindi: Sanskrit-origin institutional words and Urdu-origin everyday words mixed freely, the way both papers do (बहुमत, सरकार, जरूरी, ज्यादा, मंजूरी, खबर).
- Plain over pretty: prefer the word the paper prints. If a technical term is needed, Hindi term first, English or acronym in brackets once, then a one-clause gloss with "यानी" (e.g. "रक्ताल्पता (एनीमिया) यानी खून में हीमोग्लोबिन की कमी").
- English words people say in English stay in Devanagari: इंटरनेट, सर्वे, सिस्टम, ड्रोन, सैटेलाइट. Do not coin Sanskrit replacements that readers do not say: "आयात शुल्क" or "टैरिफ", not "प्रशुल्क"; "महंगाई", not "मुद्रास्फीति" in ordinary sentences.
- Calm and factual. No hype (हड़कंप, खुलासा, कारनामा, कमाल), no exclamation marks, no clickbait questions that the text does not answer, no slant, no unsourced "जाहिर है".
- Hedge honestly: "माना जाता है", "अनुमान है", "के मुताबिक", "कथित तौर पर", "अध्ययन बताते हैं". Say who says it.
- Mostly active voice. Avoid chains of "किया जाता है / कहा जाता है / बनाया गया है"; name the actor.

## 4. Address
- Impersonal third person is the default: no "तुम", "तुम्हारा", "सोचो", "देखो", "चलो", ever. No "तू".
- "आप" only where the reader is addressed to do something or choose something (try_this, health or money how-to lines), in polite forms: "करें", "देखें", "आजमाएं", "आप चाहें तो". Use at most a few times per article.
- Invite once, near the top, if at all: "आइए समझते हैं" / "जानते हैं". Not "चलो", not repeated.
- Collective "हम" only in a closing outlook sentence, sparingly ("हम इसे ... कह सकते हैं").
- No school, class, teacher, "बच्चों" or "बड़ों के साथ" frames. A supervision note for a kitchen activity is written as "बड़ों की निगरानी में".

## 5. Vocabulary: prefer / avoid
| Avoid (found in our files) | Prefer |
|---|---|
| मायने रखता/रखती है | अहम है; का असर पड़ता है; महत्व रखता है |
| आँकड़े जो मायने रखते हैं (heading) | जरूरी आंकड़े |
| नन्हे / नन्हे-नन्हे / नन्ही | छोटे; सूक्ष्म (for cells, particles); बारीक |
| ठसाठस भरा | भरा हुआ; से भरपूर |
| ढोता / ढोती है | ले जाता है; पहुंचाता है |
| कमाल का, ग़ज़ब का, मज़ेदार | खास; हैरान करने वाला (once, with the fact); drop it |
| दिलचस्प | उल्लेखनीय; अलग (or just state the fact) |
| बेहद | काफी; बहुत; or the number |
| तुम्हारे लिए इसका मतलब (heading) | आम जिंदगी पर असर; इसका असर क्या होगा |
| शुरुआत कहाँ से हुई (heading) | इसकी शुरुआत कैसे हुई; कब और कैसे शुरू हुआ |
| भारत की कहानी (heading) | भारत में क्या स्थिति है; भारत में यह कैसे चलता है |
| लोग किस बात पर बहस करते हैं | किन बातों पर विवाद है; बहस के मुद्दे |
| भ्रम और गड़बड़ियाँ | आम गलतफहमियां |
| यह काम कैसे करता है | यह कैसे काम करता है (name the thing in the heading) |
| कट-ऑफ़ | सीमा; मानक (WHO threshold: "डब्ल्यूएचओ की सीमा") |
| फ़ोर्टिफ़ाइड किया जा रहा | पोषक तत्व मिलाए जा रहे; संवर्धित (fortified) |
| सोचो / सोचिए (opener) | (cut; start with the fact) |
| क्या तुमने कभी सोचा है | (cut) |
| यह लेख बताता है कि | (cut; end on the fact or the next step) |
| एक तरह की पहेली | उलझा हुआ मामला; पेचीदा सवाल |
| 40 बच्चों की क्लास पिकनिक चुन रही है | an adult case: एक हाउसिंग सोसाइटी की समिति, पंचायत, परिवार का बजट |
| स्कूल का प्रिंसिपल (company board) | कंपनी का प्रबंधन, निदेशक मंडल का रोल in plain terms |
| खेल खेलो / बनाओ (try_this) | आजमाएं; कर के देखें |
| खून | खून is fine in body; in medical contexts "रक्त" (रक्त कोशिकाएं, रक्तदान) |
| ढेर सारा | काफी; बड़ी मात्रा में |
| बस / सिर्फ़ ... ही (filler) | केवल; सिर्फ |
| आसान शब्दों में | (cut; just explain) |
| दुनिया भर में सबसे आम | दुनिया में सबसे आम |
| इस सारी बात में | (cut) |
| बहुत ज़्यादा | काफी ज्यादा; या the number |
| लाखों भारतीयों के साथ यही हो रहा है | देश में लाखों लोग इससे प्रभावित हैं |
| आपको पता है? / दोस्तो | (cut) |
| बनाया गया / किया गया (filler passive) | name who: "सरकार ने ... किया", "वैज्ञानिकों ने ... पाया" |
| सरकार गिर गई एक वोट से (flat) | keep the fact, add the date: "अप्रैल 1999 में ..." |
| अपनी क्लास को कंपनी बना लो | परिवार या दोस्तों के बीच एक छोटा प्रयोग करें |
| स्कूल जाने वाले बच्चे (as the default example) | only if the topic is schools (mid-day meal); otherwise "परिवार", "आम घर" |
| टिकियाँ / गोलियाँ in a kid image | गोलियां (tablets), as in press |
| अब चलिए | (cut) |
| जादू / जादुई (for science) | (cut; state the mechanism) |

(Spelling of the right-hand column follows section 9: no nukta, anusvara.)

## 6. Headlines and titles
- `title`: a real question or a plain claim that a reader would type or ask, 8-16 words. One question at most. Example shape: "भारत में इतने लोगों में खून की कमी क्यों है?" Keep the question; do not tease. Never "जानिए", "चौंकाने वाला".
- `short`: a noun phrase, 1-4 words, the label of the topic ("खून की कमी (एनीमिया)", "मानसून"). No verb, no punctuation.
- `news.headline`: Bhaskar/Jagran news pattern: a full sentence or two linked by a semicolon, active, with the key number or name: "इजराइल की संसद ने ... मंजूरी दी; नेतन्याहू का लंबा राज खत्म". 12-22 words. "%" may be used here.
- Body headings (the count and order are frozen, the wording is yours): short statement or question that names the thing, 3-10 words, specific to the article, not template slots. First heading stays "## छोटा जवाब". Do not reuse "भारत की कहानी" style slots verbatim across articles; one fixed word for the number section ("जरूरी आंकड़े") and one for the origin section ("इसकी शुरुआत कैसे हुई") is fine because readers learn the slots.
- `links[].why`: one complete question or one plain sentence (the reason to click), under 18 words, no तुम.
- No colon-label headlines ("एक्सप्लेनर:") on our pages; that tag is the paper's furniture.

## 7. Openings
Hard fact first: a date, a number or the thing that happened, in the first sentence, then why it matters in the second. No scene-setting, no "क्या तुमने कभी सोचा", no joke, no analogy before the fact. The `hook` is the lede; "## छोटा जवाब" is the nut paragraph: the direct answer in two short paragraphs, then explanation follows.

## 8. Sentences and paragraphs
- Sentences: 12-22 words, one idea each (Bhaskar median 15, Jagran 19). Break any chain of three clauses. Hard max 35.
- Paragraphs: 1-3 sentences, 40-60 words, mobile-friendly. "## छोटा जवाब": two paragraphs, 60-110 words.
- Put the answer to a question heading in the first sentence of its section.
- Counted lists ("तीन वजहें हैं:") when there are 3+ parallel items; introduce with a count line. Each item: claim, then one number or name.
- Use "यानी" to gloss a term, "जैसे" with up to three examples, "लेकिन/हालांकि" for the counter-point, then the verdict.
- Close a section on the next fact, date or open question, never a moral and never a self-reference.

## 9. Numbers, dates, units, spelling
- **Digits only**; never Devanagari numerals. Small round counts in words in running text when idiomatic ("दो बार", "पांच साल"); anything measured, dated or compared in digits.
- **Large numbers:** Indian scale words, not million/billion: "15 लाख किलोमीटर", "1.5 करोड़", "12.93 लाख करोड़ रुपये". Under one lakh, digits with Indian grouping from 5 digits: 4000 (no comma at 4 digits), 12,500, 85,000. For 1 lakh and above prefer "1.5 लाख" to "1,50,000".
- **Currency:** "500 रुपये", "2 करोड़ रुपये", "40 डॉलर". Spell "रुपये" (not रुपए, not ₹ in prose). ₹ allowed only in tables if any.
- **Percent: one choice, "प्रतिशत" in all running text, facts and lists** ("57 प्रतिशत महिलाएं"). The "%" symbol is allowed only in `title` and `news.headline`. Never "फीसदी". Ranges: "40 से 45 प्रतिशत".
- **Dates:** "12 दिसंबर 2026", "अप्रैल 1999 में", "वित्त वर्ष 2024-25". No ordinals as words. Weekday before date: "गुरुवार, 10 दिसंबर 2026" (news).
- **Units:** spell out in running text: किलोमीटर, किलोग्राम, ग्राम, डिग्री सेल्सियस, मीटर. In facts and headlines the short "किमी", "किग्रा", "किमी/घंटा" are allowed. Medical: "ग्राम प्रति डेसीलीटर".
- **Ranges and pairs:** hyphen: भारत-बांग्लादेश, 10वीं-12वीं. Ordinals: "7वीं बार", "17वें".
- **Nukta: dropped, matching both papers.** Write जरूरी, ज्यादा, खबर, कागज, करीब, सफेद, फिर, खास, राज, इलाका, मंजूरी, खत्म, गुस्सा. Keep the dot under ड़ and ढ़ (आंकड़े, पढ़ें, बढ़ना). Use ऑ for the "o" in loanwords (ऑक्सीजन, ऑनलाइन). Retire: ज़, फ़, क़, ख़, ग़ in new Hindi.
- **Anusvara, not chandrabindu:** आंकड़े, पांच, जांच, कंपनी, सांस, हैं, में; chandrabindu only where it changes the meaning (हँस vs हंस if ever needed; avoid in the rest). Plural verbs: "हैं", "करें", "जाएं", "आएं".
- Reduplication ("थके-थके", "नन्हे-नन्हे") only when it is idiom a paper would print; default is cut.
- Punctuation: "।" ends sentences; "?" for question headings and at most one rhetorical question per article; no "!" and no "…"; hyphen for pairs and ranges; colon for label-then-value in facts; single quotes for a coined term or slogan, always followed by "यानी" and the plain meaning; double quotes for direct quotes (rare; prefer indirect speech with "ने बताया").

## 10. Names, abbreviations, glossary
- First use: Hindi name or full form, then the acronym in brackets in Devanagari: "भारतीय आयुर्विज्ञान अनुसंधान परिषद (आईसीएमआर)", "विश्व स्वास्थ्य संगठन (डब्ल्यूएचओ)". Later uses: the acronym alone. Acronyms people say as words stay short: आरबीआई, जीडीपी, एआई is allowed in public-site copy (the "never say AI" rule is for the Phopho and Toto app only).
- Foreign people and places: follow the spelling both papers print, no nukta: बेंजामिन नेतन्याहू, इजराइल, जेरूसलम, वाशिंगटन, न्यूयॉर्क. Keep one entry per name in `docs/HINDI_GLOSSARY.md` (create on first need, columns: English, Hindi, source paper). The glossary wins over this guide; when a name is missing, spell it as Jagran or Bhaskar do and add it.
- Source names, report titles and journal names (sources[]) are never transliterated; in prose a source is named in Hindi with the year ("स्वास्थ्य मंत्रालय के 2026 के सर्वे के मुताबिक").
- Latin letters only for codes that are always Latin (GFD-22, H5N1, WhatsApp is written व्हाट्सऐप). Never a Latin label inside a Hindi subhead.

## 11. What each field should sound like
- **title**: a question or plain claim an adult would search for; see section 6.
- **short**: topic label, 1-4 words.
- **hook**: the lede. One or two sentences, 25-45 words: the date, the number or the event, then why it matters. No "तुम", no teaser one-liners ("और बारिश आ जाती है।" is retired). Newspaper-direct: "अप्रैल 1999 में केंद्र सरकार लोकसभा में सिर्फ एक वोट से गिर गई।"
- **surprising_fact**: one sentence, 20-35 words, the single most striking number or comparison, stated flat with its unit. No "ज़रा सोचिए".
- **certainty_note**: two plain sentences: what is settled, what is estimated, by whom ("पर कितने भारतीय ... इस पर अध्ययन अलग-अलग हैं"). Keep the enum certainty unchanged.
- **facts[]**: keep the "- Label: value" lines. Label a noun phrase, value a number with unit or a short clause, no full sentences containing ": " (quote the value if it must). One fact, one line, under 30 words.
- **links[].why**: question or short sentence, under 18 words, no tag words.
- **news.headline / news.text**: headline as in section 6. Text 150-250 words in 3-5 short paragraphs (not one block): who, what, when in sentence one; numbers; attribution ("के मुताबिक", "ने कहा"); what happens next. Last sentence is a fact or the next date, never "यह लेख बताता है". Date line style: "गुरुवार, 10 दिसंबर 2026 को ...".
- **quiz**: prompt a plain question, options short noun phrases or numbers with units, reveal one or two sentences giving the answer and the reason. No "बताओ".
- **try_this**: heading in the UI stays; text is a polite, neutral activity for "आप": "एक आलू को मोटे और दूसरे को जितना हो सके उतना पतला काटें (बड़ों की निगरानी में) और दोनों को तलें।" 1-3 sentences. If an activity only makes sense for children, rewrite it as an observation adults can make at home or in the market.
- **myth.myth / myth.truth**: myth is the claim as people say it, one sentence, no "लोग सोचते हैं"; truth starts with the correction and the number ("असल में ... "). Not "ग़लत! सही बात यह है".
- **body sections**: the first is "## छोटा जवाब". Then the reasoning, history with years, India's case with numbers, the debate (both sides named, hedged), data, myths. Each section opens with its answer. Bold lead-ins, if any, are phrases, not numbers-as-gimmick. The last section is outlook or a plain takeaway ("आगे क्या"), not "तुम्हारे लिए".
- **image.caption**: noun phrase, what the picture shows and where/when; no "देखिए".

## 12. Frozen fields (never change, in any language)
- `id`, `subject`, `certainty` (the enum), `links[].to`, `links[].type`, quiz keys and the `t` (predict) value, `options[].ok`, every coordinate or number in interactive config.
- `sources[]` and `news.sources[]` (stay English), `news.date`, all dates, the `image` block except `caption`.
- Body markup: `[words](article-id)` ids, `[words](?dictionary-id)` ids, `{{story:id}}` embeds, the number and order of headings, every number, name and claim. You may reword the anchor words inside [..]; never the id in (..).
- Facts keep the "- Label: value" format.

## 13. Six rewrites from our real files
1. `body/anaemia` hook. Now: "हर लाल रक्त कोशिका में लोहे के नन्हे-नन्हे कण होते हैं। ये कम पड़ जाएँ तो तुम थके-थके रहते हो और साँस फूलने लगती है। लाखों भारतीयों के साथ यही हो रहा है।"
   After: "भारत में बड़ी संख्या में लोग खून में हीमोग्लोबिन की कमी, यानी एनीमिया, से जूझ रहे हैं। हीमोग्लोबिन में मौजूद लोहे की कमी से थकान और सांस फूलने की शिकायत होती है।"
   (Impersonal; fact first; "यानी" gloss; no नन्हे, तुम. Add the survey number from the article if the English hook carries one.)
2. `earth/monsoon` hook. Now: "हर साल हवा अपना रुख़ पलट लेती है। और बारिश आ जाती है।"
   After: "हर साल गर्मियों में हवा की दिशा बदलती है और भारत के बड़े हिस्से में बारिश का मौसम शुरू हो जाता है। इसी बदलाव को मानसून कहते हैं।"
   (Teaser one-liner becomes a lede with the mechanism; add dates or counts only from the article.)
3. `people/no-majority` hook. Now: "अप्रैल 1999 में भारत की सरकार सिर्फ़ एक वोट से गिर गई। लोकसभा का बस एक सदस्य दूसरी तरफ़ वोट दे देता, तो सरकार बच जाती।"
   After: "अप्रैल 1999 में केंद्र सरकार लोकसभा में सिर्फ एक वोट से गिर गई। दूसरी तरफ का एक सदस्य भी पाला बदल लेता, तो सरकार बच जाती।"
   (Already fact-first; changes are nukta, "बस", register, "पाला बदलना" as press idiom for crossing sides.)
4. `food/accident-potato-chips` try_this. Now: "किसी बड़े के साथ एक आलू को मोटे टुकड़ों में और एक को जितना हो सके उतने पतले टुकड़ों में काटो, फिर बड़े से कहो कि उ…" (rest unchanged in file).
   After: "बड़ों की निगरानी में एक आलू को मोटे और दूसरे को जितना हो सके उतना पतला काटें, फिर दोनों को एक ही तेल में तलकर देखें कि कौन ज्यादा कुरकुरा बनता है।"
   (Rewrite the tail from the real sentence; keep the activity, not the child frame. तुम-imperative becomes polite आप form.)
5. `people/company-board` heading and try_this. Now heading "## तुम्हारे लिए इसका मतलब"; try_this "खेल-खेल में अपने परिवार या क्लास को एक कंपनी बना लो। हर किसी को काग़ज़ के कुछ "शेयर" दो ..."
   After heading: "## आम निवेशक पर इसका असर"; try_this: "परिवार या दोस्तों के बीच एक छोटी 'कंपनी' बनाकर देख सकते हैं। हर सदस्य को कागज के कुछ 'शेयर' दें, लेकिन किसी को ज्यादा और किसी को कम ..."
   (Heading count and position stay; "स्कूल का प्रिंसिपल" analogy in the same file becomes "निदेशक मंडल कंपनी की बड़ी दिशा तय करता है, रोज का कामकाज प्रबंधन संभालता है"; drop the classroom image.)
6. `body/anaemia` facts and link. Now: "बड़ों में एनीमिया का डब्ल्यूएचओ कट-ऑफ़: पुरुषों के लिए 13 ग्राम प्रति डेसीलीटर से कम, और जो महिलाएँ गर्भवती नहीं हैं उनके लिए 12 से कम (1968 में तय हुआ, ..." and links why "खून देने से पहले उँगली में सुई क्यों चुभोते हैं?"
   After facts: "एनीमिया की डब्ल्यूएचओ सीमा (वयस्क): पुरुषों में 13 ग्राम प्रति डेसीलीटर से कम, गर्भवती न होने वाली महिलाओं में 12 से कम (1968 में तय हुई ...)". After why: "रक्तदान से पहले उंगली में सुई क्यों चुभोई जाती है?"
   (कट-ऑफ़ becomes सीमा; "महिलाएँ" nukta/chandrabindu fixed; label stays a noun phrase; keep the rest of the real sentence's numbers and years untouched.)

## 14. Final checklist (run before handing in a file)
- [ ] No तुम/तू/तुम्हारा/सोचो/देखो/चलो/करो anywhere; आप only in how-to lines.
- [ ] No "बच्चे", class, school, teacher frames unless the topic is schooling.
- [ ] No नन्हे, ठसाठस, ढोता, कमाल, ग़ज़ब, मज़ेदार, मायने रखता, कट-ऑफ़, "यह लेख बताता है".
- [ ] hook opens with a date, number or event; "## छोटा जवाब" answers in two paragraphs.
- [ ] Sentences mostly 12-22 words; paragraphs 1-3 sentences; no ! and no …
- [ ] प्रतिशत in prose and facts (% only in title and news.headline); रुपये; लाख/करोड़; digits only.
- [ ] No nukta (except ड़ ढ़); anusvara not chandrabindu; same spelling of each word throughout.
- [ ] Acronyms: full form with bracket once, then the acronym; names match the glossary.
- [ ] Every claim has its source in sources[]; hedges where the English hedges; no new facts.
- [ ] Frozen list untouched: ids, link targets and types, quiz keys and ok flags, sources, dates, heading count and order, anchors and embeds.
- [ ] Reads like a Bhaskar explainer or Jagran editorial: calm, factual, respectful; no hype, no slant.
