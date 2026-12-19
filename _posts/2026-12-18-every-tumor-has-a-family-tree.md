---
layout: post
title: "Every Tumor Has a Family Tree"
subtitle: "How cancers evolve, why treatments stop working, and what we can do about it"
keywords: cancer evolution, tumor heterogeneity, drug resistance, ctDNA, liquid biopsy, adaptive therapy, clonal evolution, precision oncology
excerpt: "The story of one patient, from a single odd cell at 29 to a relapse at 60, and of the evolution that was happening inside her the whole time."
sections:
  - id: lans-tumor
    title: Lan's tumor
  - id: thirty-quiet-years
    title: Thirty quiet years
  - id: a-tree-not-a-lump
    title: A tree, not a lump
  - id: reading-the-tree
    title: Reading the tree
  - id: what-the-blood-knew
    title: What the blood knew
  - id: the-drug-that-worked-until-it-didnt
    title: The drug that worked
  - id: how-to-corner-something-that-evolves
    title: How to corner it
  - id: lan-at-62
    title: Lan at 62
---

When Lan was 29, she had just rented a small room in Saigon, up four flights of stairs, and she was worried about the rent. What she did not know about at that time was that one cell in her colon lost a gene. The cell divided. Nothing hurt, nothing showed, and no test she could have taken would have found it.

The cell's family kept growing as she went through two jobs, a wedding, a daughter and some thirty Tết holidays. It was there at 41, as a small polyp, and at 52, when one of its members lost a second gene and began to outgrow its own relatives. When Lan was 58 she noticed blood in her stool. She blamed hemorrhoids, and for two months she told no one. When she finally went to the hospital, a doctor showed her a picture and used the word *tumor*, as if it were one thing that had just arrived.

It was neither. It was a large, old, quarrelsome family, and it was still changing.

## Lan's tumor

Lan is not a real person, but every step of her story happens to real people. We will follow her from that first cell to her second relapse, because her case raises the question that frustrates so many patients and doctors: if a drug shrinks a tumor, why does it so often stop working?

The short answer is evolution, and not as a metaphor. Evolution needs three things: variation, inheritance and selection. Tumor cells vary, because they keep making mistakes when they copy their DNA. They pass those mistakes on to their descendants. And their surroundings decide who does well: limited space, little oxygen, a hostile immune system and, harshest of all, our drugs. Darwin needed finches and islands to observe evolution, while a tumor does it in a few cubic centimeters.

## Thirty quiet years

The gene Lan's cell lost at 29 was *APC*, a brake on cellular growth, and the one most colon cancers lose first. That sounds like the moment everything went wrong, but the truth is stranger. Healthy tissue is full of cells like that.

When researchers sequenced normal colon tissue, they found likely cancer-driving mutations in about 1 percent of the crypts (the tiny pits that line the colon) of middle-aged people ([Lee-Six et al.](https://www.nature.com/articles/s41586-019-1672-7)). In the healthy esophagus of middle-aged and older donors, cells with a *NOTCH1* mutation covered between 12 and 80 percent of the surface ([Martincorena et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6298579/)). Blood does it too. By middle age we are all patchworks of small mutant families, and nearly all of them come to nothing.

Why? One mutation is rarely enough. A cell usually needs several drivers, one after another in the same line of descendants, and most lines never collect them. Many die out by chance, as the stem cells that renew the tissue keep replacing one another. Others are hemmed in: a mutant cell in the colon can take over its own crypt and then get stuck there. The numbers show how strong this filter is. A colon has at least ten million crypts, so 1 percent means something like 100,000 mutant crypts in one middle-aged person. Yet only about 1 person in 25 in the United States ever gets colorectal cancer ([American Cancer Society](https://www.cancer.org/cancer/types/colon-rectal-cancer/about/key-statistics.html)).

Lan's was one of the few that did not stop.

<figure class="plate">
<iframe class="fig" src="/assets/posts/cancer-evolution/fig1-thirty-years.html" title="Interactive view of mutant cell families growing in colon tissue from age 25 to 58" loading="lazy" style="width:100%;height:620px;border:0"></iframe>
<figcaption><span class="fig-no">Figure 1</span> Thirty years in one patch of tissue. Step through the ages and watch one family take over, then split into branches.</figcaption>
</figure>

Each new driver mutation gave one cell an edge, and its descendants replaced their neighbors. Textbooks describe the usual order in the colon as *APC*, then *KRAS*, then *TP53* or *SMAD4*. Lan's tumor skipped *KRAS*. Remember that, because it decides which drug she gets later, and why it fails.

Losing *TP53* changed the pace. That gene normally stops a cell with damaged DNA from dividing. Without it, cells survived with broken, missing or extra chromosomes, so new variation came faster. This is the dark trick of cancer evolution: some of the mutations that win are the ones that make more mutations.

The timescale is worth a pause. A study of 2,658 tumor genomes found that driver mutations often appear years, and sometimes decades, before diagnosis ([Gerstung et al.](https://www.nature.com/articles/s41586-019-1907-7)). It is why a colonoscopy is so powerful. At 41, the whole family of tumor cells sat in one polyp that could have been snipped off in minutes. But Lan felt fine, nobody around her had ever had a colonoscopy, and it did not occur to anyone to suggest one.

## A tree, not a lump

By diagnosis, Lan's tumor held billions of cells, all descended from that one cell.

Lan's father kept the family's *gia phả*, the book in which many Vietnamese families record their ancestors, generation by generation: who descended from whom, which branch moved south, which line died out. A tumor has one too. Nobody writes it down, but it is there in the DNA, and if you draw it you get a tree.

Mutations in the **trunk** happened early, so every cancer cell carries them. For Lan, those are *APC* and *TP53*. Mutations on the **branches** came later and sit in only part of the tumor: *SMAD4* lost on one side, *PIK3CA* mutated on the other. Each group of cells that shares the same set is called a **clone**, or a subclone if it is a branch.

Not every branch is a triumph of fitness. Some grow large simply because they sat at the edge, where there was room. Location matters as well. Cells far from a blood vessel live with little oxygen, cells near immune cells live with constant attack, and each corner favors different survivors. And some differences are not in the DNA at all: a cell can switch genes on or off and slip into a slow, drug-tolerant state, then slip back.

All this makes a biopsy a risky summary. A needle samples one small spot. In TRACERx, a study that sequenced several regions from each of 100 early lung cancers, more than three quarters of the tumors carried driver changes that were present in some cells but not others ([Jamal-Hanjani et al.](https://www.nejm.org/doi/full/10.1056/NEJMoa1616288)).

<figure class="plate">
<iframe class="fig" src="/assets/posts/cancer-evolution/fig2-family-tree.html" title="Interactive clone tree showing which mutations each biopsy finds" loading="lazy" style="width:100%;height:660px;border:0"></iframe>
<figcaption><span class="fig-no">Figure 2</span> Start with one biopsy and everything it finds looks universal. Sample all three regions and the trunk separates from the branches. The small KRAS twig stays hidden in every case.</figcaption>
</figure>

Lan's report came back "*KRAS* wild type", meaning no *KRAS* mutation found. That was an honest result, and it was also not quite true. Somewhere in those billions, a few cells had one.

## Reading the tree

How does anyone reconstruct thirty years of history from a piece of tissue? Mostly by counting. A mutation found in every cancer cell is probably old. One found in a fifth of them is probably younger. Add several regions and time points, and the order of events begins to show.

The raw material comes from many kinds of measurement, and each sees a different side of the family:

<div class="table-wrap" markdown="1">

| What you measure | What it tells you | Typical methods |
|---|---|---|
| Tumor and normal DNA | Which mutations exist, and which are inherited rather than new | Whole-genome or exome sequencing, gene panels |
| Single cells | Which mutations truly sit together in the same cell | Single-cell DNA and RNA sequencing |
| Gene activity and cell state | Changes in behavior without a change in DNA | RNA-seq, methylation, ATAC-seq |
| Location | Where each clone lives, and beside whom | Sampling several regions, spatial transcriptomics, pathology images |
| Blood | What the whole disease is doing, again and again over time | Circulating tumor DNA (ctDNA) |
| Living models | Whether an evolutionary idea is actually right | Organoids, mouse models, cell lines with DNA barcodes |

</div>

Then the computing starts. The steps build on each other, so an error in the first one spoils all the rest:

<div class="table-wrap" markdown="1">

| Question | Approach | Example tools |
|---|---|---|
| What changed? | Call mutations and copy number, correct for normal cells in the sample | Mutect2, ASCAT, FACETS, PURPLE |
| Who belongs together? | Estimate the share of cancer cells with each mutation, then group them into clones | PyClone-VI, DPClust |
| Who descends from whom? | Build the tree | PairTree, CONIPHER, SCITE |
| When did it happen? | Use mutations that pile up steadily with age as a clock | MutationTimeR |
| Was it selection or luck? | Check whether a gene is hit more often than chance predicts | dNdScv |
| What caused the damage? | Match mutation patterns to causes such as smoking or failed DNA repair | SigProfiler |
| What happens next? | Simulate the growth and competition of clones | Branching processes, evolutionary game theory |

</div>

The last row is the hardest and the most interesting. Rebuilding the past is difficult, but the data exist. Forecasting means betting on which twig grows next. The best study designs help by returning to the same patient at diagnosis, during treatment, at relapse and sometimes, with the family's consent, after death.

One hope for that last row is the **virtual cell**, an AI model meant to predict how a cell will react to a drug or a lost gene before anyone tries it in the lab ([Bunne et al.](https://arxiv.org/abs/2409.11654)). It is early. In a 2025 comparison, none of seven deep learning models beat very simple baselines at predicting what happens when genes are switched off or turned up ([Ahlmann-Eltze et al.](https://www.nature.com/articles/s41592-025-02772-6)), though researchers still argue about how to score them.

Very little of this happens in an ordinary hospital. Most patients who get sequencing at all get a gene panel on a single sample, and in some cases a blood test, to find a mutation that matches a drug; single-cell sequencing, sampling many regions and drawing the tree itself are still mostly research tools.

## What the blood knew

Lan's surgery went well. The tumor came out with clean edges, but it had reached some nearby lymph nodes, which made it stage III. The scan afterward showed nothing.

Her blood disagreed. Dying cells spill fragments of their DNA into the bloodstream, and a sensitive test can look for the fragments that carry a tumor's own mutations. Five weeks after surgery, Lan's test was positive. Cells had left before the surgeon arrived. They may have left long before: one analysis of colorectal cancers that had spread estimated that in about 80 percent of the patients it could evaluate, the spreading began while the original tumor was still too small to detect ([Hu et al.](https://www.nature.com/articles/s41588-019-0423-x)).

A positive test like this is a strong warning. In the DYNAMIC-III trial of stage III colon cancer, 87 percent of patients with a negative test after surgery were alive and free of recurrence at three years, against 49 percent of those with a positive one ([Tie et al.](https://www.nature.com/articles/s41591-025-04030-w)).

It would be lovely to say that the warning saved her. It is more complicated. Lan had chemotherapy, and her blood test turned negative, a good sign. But in the same trial, giving *stronger* chemotherapy to patients with a positive test did not improve their results. Knowing earlier only helps if you have something better to do with the time. It also has a price, and Lan's family paid for much of the testing themselves.

At month 18 the blood test was positive again. The scan was clean. For half a year Lan lived in that odd gap, knowing that something was there and not where. At month 24 the scan found it: several spots in her liver.

<figure class="plate">
<iframe class="fig" src="/assets/posts/cancer-evolution/fig3-blood-and-scans.html" title="Interactive timeline of tumor size, blood tests and scans over 50 months" loading="lazy" style="width:100%;height:680px;border:0"></iframe>
<figcaption><span class="fig-no">Figure 3</span> Lan's next four years, with the part nobody could see at the time. Step through the months and watch the KRAS branch overtake the main tumor.</figcaption>
</figure>

## The drug that worked, until it didn't
{: #the-drug-that-worked-until-it-didnt}

Lan's cancer depended on a growth signal from a protein called EGFR. Cetuximab, an antibody, blocks it. It only helps if *KRAS* is normal, because *KRAS* sits further down the same wire: if it is stuck in the "on" position, blocking the signal above it does nothing. Her report said wild type, so she got cetuximab with chemotherapy.

<figure class="plate">
<iframe class="fig" src="/assets/posts/cancer-evolution/fig4-pathways.html" title="Interactive map of the signaling pathways and driver genes in Lan's tumor" loading="lazy" style="width:100%;height:760px;border:0"></iframe>
<figcaption><span class="fig-no">Figure 4</span> The main wires in a colon cancer cell, with Lan's mutations and other common drivers. Switch from "Cetuximab" to "KRAS escapes" and watch the growth wire come back on below the blocked antenna.</figcaption>
</figure>

It worked beautifully. The spots shrank, she gained weight, and she was back on her motorbike, against her daughter's orders.

At month 34 the blood test picked up a *KRAS* mutation. Two months later the scan showed growth.

It is tempting to say the tumor *learned* to resist the drug. It didn't. Those few *KRAS* cells had been there before the first infusion. The drug did not create them. It removed their competition.

A 2012 study watched this happen. Among 24 patients whose tumors looked *KRAS* normal and who were given a similar antibody on its own, nine developed detectable *KRAS* mutations in their blood, usually five to six months in. Working backward with a mathematical model, the authors concluded that the mutant cells were there before treatment started ([Diaz et al.](https://www.nature.com/articles/nature11219)). This escape route seems to be less common when the antibody is given with chemotherapy from the start, as Lan's was, but it does happen.

The arithmetic makes it almost unavoidable. Suppose any given letter of DNA is miscopied about once in a billion cell divisions. A tumor of a billion cells has been through at least a billion divisions. So for nearly any single-letter change that could defeat a drug, there is a fair chance that some cell already has it.

Existing mutants are only one way out. Some cells survive by going quiet, as those drug-tolerant "persisters", and pick up a mutation later. Some rewire, switching on a parallel signal. Some lung and prostate cancers even change into a different type of cancer that no longer needs the drug's target. Each escape calls for a different next move, which is why testing again at relapse matters so much:

<div class="table-wrap" markdown="1">

| When | What the test is for | Examples |
|---|---|---|
| Before treatment | Pick a drug that fits the tumor | *EGFR* in lung cancer, HER2 in breast cancer, *KRAS* and *BRAF* in colorectal cancer |
| Early in treatment | See whether it is working, before a scan can | ctDNA falling quickly, or failing to |
| At relapse | Find out how the tumor escaped | *EGFR* C797S or *MET* amplification after osimertinib in lung cancer, *ESR1* mutations after hormone therapy in breast cancer |
| After surgery | Look for disease nobody can see | ctDNA tests built around the patient's own mutations |

</div>

Some of these are **companion diagnostics**, tests officially tied to a particular drug. Blood tests are joining that list. In January 2026 the FDA approved one, Guardant360 CDx, to select patients with *BRAF* V600E colorectal cancer for a treatment that includes encorafenib ([CURE](https://www.curetoday.com/view/fda-approves-guardant360-cdx-diagnostic-for-some-with-colorectal-cancer)). But a negative blood test needs care, since some tumors shed very little DNA. When it matters, you go back to the tissue.

## How to corner something that evolves

If resistance is evolution, then it has ingredients, and you can go after each of them: the number of cells, their variety, the pressure you apply and the time you give them.

**Leave fewer cells.** A small tumor has had fewer chances to produce a resistant cell. This is the case for screening, for treating early, and for removing or irradiating the one spot that is growing while a drug still holds the rest.

**Aim for the trunk.** A drug against a branch mutation prunes a branch. A drug against a trunk mutation can reach every cell. The same logic applies to cancer vaccines and cell therapies: pick targets that all the cells share, and preferably more than one.

**Block several exits at once.** If one cell in a billion resists drug A, and one in a billion resists drug B, then only about one in a billion billion resists both. That multiplication is behind much of the success of combination therapy, from HIV to leukemia. The catch is the word *independent*. If a single change defeats both drugs, the second one adds side effects and little else.

**Strike again while it is down.** After a strong first response, the survivors are few and vulnerable. "Extinction therapy" proposes switching then to a second, different treatment, instead of waiting for the relapse. It is a reasonable idea that still needs trials.

**Use the price of resistance.** Being resistant often costs something. A cell that pumps out a drug or rewires its signals may grow more slowly when the drug is gone. So perhaps we should not always try to kill as many cells as possible.

That last thought leads to the strangest strategy here, **adaptive therapy**. Maximum dosing kills the sensitive cells and hands their space to the resistant ones. Adaptive therapy gives enough drug to shrink the tumor, then pauses. Sensitive cells grow back and crowd the resistant ones. Then you treat again. The goal is no longer a cure. It is a long stalemate.

<figure class="plate">
<iframe class="fig" src="/assets/posts/cancer-evolution/fig5-adaptive.html" title="Interactive simulation comparing maximum dose and adaptive dosing" loading="lazy" style="width:100%;height:820px;border:0"></iframe>
<figcaption><span class="fig-no">Figure 5</span> Two ways to treat the same simulated tumor. Raise the share of resistant cells at the start and the advantage of pausing shrinks.</figcaption>
</figure>

Does it work in people? There are hints. In a small pilot study in advanced prostate cancer, 17 men on adaptive dosing went a median of 33.5 months before their disease progressed, against 14.3 months in a comparison group of 16, while being off the drug almost half the time ([Zhang et al.](https://elifesciences.org/articles/76284)). But the groups were not randomized, so something other than the schedule may explain part of the gap. In mice with ovarian cancer, adjusting carboplatin to the tumor's response prolonged survival ([Hockings et al.](https://pubmed.ncbi.nlm.nih.gov/40299825/)), and a randomized trial is under way. In lung cancer, a model fitted to patient data predicted 42.3 months of control instead of 24.8 ([Scientific Reports](https://pmc.ncbi.nlm.nih.gov/articles/PMC12929683/)), but that is a simulation, not a result in patients.

There is also a real danger. Pausing treatment when a cure is possible would be a terrible trade. Adaptive therapy is for situations where a cure is off the table.

**Keep watching.** All of these work better if you can see the tumor change as it happens. ADAPT, a program from the US research agency ARPA-H, aims to build this into trials: track each tumor, predict its next move and adjust the treatment ([Cancer Cell](https://pmc.ncbi.nlm.nih.gov/articles/PMC12912820/)). It is an ambition for now, but it treats cancer as what it is, a moving target.

The same idea, shrunk to one person, is a **digital twin**: a model of a single patient's tumor that is updated with each scan and blood test, so that doctors can try a plan on the model first. Early versions exist. In a small pilot study, an "evolutionary tumor board" used mathematical models of individual patients to suggest treatment strategies, and reported on its first 15 patients in 2023 ([preprint](https://www.medrxiv.org/content/10.1101/2023.01.18.23284628v1)). That study tested whether the process was workable, not whether patients lived longer. And a twin only knows what has been measured. One built on the day of Lan's diagnosis would not have seen her *KRAS* cells either. At best, it would have told her doctors to expect something like them.

## Lan at 62

When the *KRAS* branch took over, Lan's oncologist stopped cetuximab and switched to a different chemotherapy. And then evolution, for once, worked in her favor.

Without the antibody, the *KRAS* mutation was no longer an advantage. Cells without it grew back and diluted the ones that had it. In patients who stop these antibodies, the share of resistant DNA in the blood falls by half about every four months ([Parseghian et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC6657008/)). Lan's fell a little faster than that. After eleven months, the test could not find it.

So they tried the same kind of drug again. In a trial called CHRONOS, which used blood tests to choose patients for exactly this, tumors shrank substantially in 8 of 27 people ([Sartore-Bianchi et al.](https://www.nature.com/articles/s41591-022-01886-0)). Lan was lucky enough to be like the eight. At month 50, her scan was better than it had been in a year.

She is 62. The *KRAS* branch is not gone, only too small to see, and everyone in the room knows it will be back. But they know its name now, and roughly how fast it grows, and what to look for in the next tube of blood.

When she asked her oncologist whether they were winning, the answer took a moment. "We used to play this like a demolition," the oncologist said. "Now it's more like *cờ tướng*," the chess that old men play on the sidewalks all over Saigon. "I can't promise you the game. But I'm finally looking at the whole board."

Lan thought about it. "Then take your time with the next move," she said. "I have to be home for Tết. Someone has to show my daughter how to keep the *gia phả*."

A note on sources. Lan and her oncologist are fictional, and her ages, test results and dates are invented to fit typical patterns; nobody should read a prognosis or a treatment plan into them. Which tests and drugs a patient can actually get, and who pays, varies a lot between countries and hospitals. Figures with a link were checked against the paper's abstract or published report, not always the full text. General biology, the mutation-rate arithmetic, and the tool and test examples come from background knowledge of the field and are simplified. The charts are illustrations or toy models, not patient data.
{: .post-note}
