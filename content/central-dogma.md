---
title: "How Cells Read the Genome"
date: 2023-05-16
---

The human genome is a string of about 3.1 billion letters from a four-letter alphabet, which takes about 770 MB at two bits per letter. Most cells hold two versions of it, one from each parent. About 20,000 regions of the string, the protein-coding genes, are copied into RNA, which uses nearly the same alphabet. Parts of each copy are cut out. The cell then reads the rest three letters at a time and looks up each triple in a table with 64 entries. The output is a protein, a chain written in a different alphabet, the 20 amino acids.

Copying loses nothing, but the lookup does. Several triples give the same amino acid, so the DNA sequence cannot be recovered from the protein, and no cell is known to have a way of writing a protein sequence back into DNA or RNA. Francis Crick called this one-way flow of sequence information the **central dogma** of molecular biology.

| Step | Input | Operation | Output |
| --- | --- | --- | --- |
| Replication | DNA | Build the complement of each strand | Two copies of the DNA |
| Transcription | A gene, one interval of the DNA | Copy, with U in place of T | RNA |
| Splicing | RNA | Delete some intervals, join the rest | Messenger RNA |
| Translation | Part of the messenger RNA | Look up each group of three | Protein |

## Nucleotides

DNA is a chain of **nucleotides**. Each nucleotide has a phosphate, a sugar and one of four bases: adenine (A), thymine (T), guanine (G) or cytosine (C).

![Structure of a DNA nucleotide: a phosphate bonded through oxygen to the 5 prime carbon of deoxyribose, and adenine on the 1 prime carbon](files/dna-nucleotide.svg)

*A DNA nucleotide with the base adenine. The carbon atoms of the sugar are numbered from 1′ to 5′. Unlabeled corners are carbon atoms, and most hydrogen atoms are left out.*

In a chain, the phosphate on the 5′ carbon of one nucleotide is bonded to the 3′ carbon of the one before it, through oxygen atoms. The sugars and phosphates form a backbone that is the same all along the chain. Only the bases differ, so the sequence is the order of the bases.

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases. A and G have two rings, the others have one. The line at the bottom of each is the bond to the 1′ carbon of the sugar.*

All the nucleotides are attached the same way round, so the two ends of the chain are different. One is called 5′ and the other 3′. This gives the string a direction, and sequences are written from 5′ to 3′.

With four possible letters, each position holds at most $\log_2 4 = 2$ bits. In the double helix, neighboring letters are 0.34 nm apart. A sequence of $n$ letters therefore has

$$
\text{information} \le 2n \text{ bits}, \qquad \text{length} = 0.34\, n \text{ nm}
$$

One millimeter of DNA is about 2.9 million letters, or 735 kB. The information is an upper limit because real sequences contain repeats and other patterns.

RNA is a similar chain. Its sugar is ribose, which has an OH group on the 2′ carbon where deoxyribose has only H, and it has uracil (U) in place of thymine.

## Base pairs

DNA normally consists of two strands wound around each other, running in opposite directions. A pairs with T through two hydrogen bonds, and G pairs with C through three. Both pairs combine a two-ring base with a one-ring base, so they have the same width. Two bases with two rings would be too wide for the space between the backbones, and two with one ring would leave a gap.

![On the left a double helix 2 nanometres wide. On the right four base pairs drawn flat, with sugar and phosphate backbones running in opposite directions, two hydrogen bonds between A and T and three between G and C](files/dna-strands.svg)

*Left: the double helix. Right: four base pairs drawn flat, with phosphates (P), sugars (pentagons) and hydrogen bonds (dashed). The arrows point from 5′ to 3′.*

The left strand in the flat drawing is `ATGC`. The right strand, also read from 5′ to 3′, is `GCAT`. It is the **reverse complement** of the first: replace each base with its partner and reverse the order.

```python
def reverse_complement(dna):
    swap = str.maketrans("ACGT", "TGCA")
    return dna.translate(swap)[::-1]

reverse_complement("ATGC")  # GCAT
```

The second strand adds no information, since it can be computed from the first. It is a backup, which lets a cell repair damage to one strand, and it makes copying possible. The strands come apart easily because hydrogen bonds are much weaker than the bonds in the backbone. Much of the stability of the helix comes from the stacking of neighboring base pairs.

## Genes

A **gene** is a region of DNA that is transcribed into a functional RNA, or into an RNA that is translated into protein. In a computer it is an interval: a chromosome, a start, an end and a strand. A gene can be on either strand, but sequence files store only one of them, called the plus strand.

A protein-coding gene contains more than the code for its protein. Some of it controls when the gene is transcribed, some is copied into RNA and then thrown away, and some stays in the finished RNA without being translated. HBB, the gene for beta-globin, is short enough to draw with all its parts to scale. Beta-globin is a part of hemoglobin, which carries oxygen in the blood.

![The beta-globin gene drawn to scale: a promoter, three exons with coding and untranslated parts, and two introns, with the messenger RNA and the protein below it](files/dna-gene-structure.svg)

*The beta-globin gene, to scale, with its messenger RNA drawn larger. The circles stand for the chain of amino acids and are not counted out. The numbers are explained in the second table.*

The **promoter** lies just before the first transcribed base. The proteins that start transcription bind to it, and it is not copied into the RNA itself. Transcription then copies everything to the right of the arrow, all 1,608 bases, whether they are needed for the protein or not.

The copy consists of **exons** and **introns**. The two introns, with 130 and 850 bases, are cut out. The three exons are joined to make the messenger RNA (mRNA), which has 628 bases.

Exons are not the same as coding sequence. The first 50 bases of exon 1 and the last 134 bases of exon 3 are in the mRNA but are never translated. They are the **untranslated regions**. The **coding sequence** lies between them. It is in three pieces, 92 bases at the end of exon 1, all 223 bases of exon 2 and the first 129 bases of exon 3. Together they make 444 bases, or 148 groups of three: one for each of the 147 amino acids and one for the stop signal. The first piece is not a multiple of three, so intron 1 falls in the middle of a group, and the group is only complete after splicing.

| Region of HBB | Base pairs | In the mRNA | In the protein |
| --- | --: | --- | --- |
| Untranslated, before the code | 50 | Yes | No |
| Coding sequence | 444 | Yes | Yes |
| Introns | 980 | No | No |
| Untranslated, after the code | 134 | Yes | No |
| Whole gene | 1,608 | 628 bases | 147 amino acids |

So 72% of this gene is non-coding, which does not mean that it does nothing. The untranslated regions affect how long the mRNA lasts and how often it is translated. Introns make it possible to join the exons of a gene in different combinations, and some contain sequences that regulate transcription. Other regulatory sequences lie outside the gene. HBB depends on a group of them that is tens of thousands of base pairs away. There are also genes that have no coding sequence at all, because the RNA itself is the product. The RNA in ribosomes, for example, comes from such genes.

The boundaries between these regions are marked by short sequences in the DNA, numbered in the drawing:

| No. | In HBB | Position | Marks |
| --- | --- | --: | --- |
| 1 | `CATAAAA` | −32 | Promoter (TATA box) |
| 2 | `ATG` | 51 | Start codon |
| 3 | `GT` | 143 and 496 | Start of an intron |
| 4 | `AG` | 271 and 1,344 | End of an intron |
| 5 | `TAA` | 1,472 | Stop codon |
| 6 | `AATAAA` | 1,582 | Site for the tail |

The positions count from the first transcribed base. The TATA box helps to place the start of transcription. The coding sequence runs from the start codon to the stop codon, and the introns are not counted in it. Shortly after `AATAAA` the RNA is cut and its tail is added. None of these sequences is enough by itself, since each also turns up in many places where it has no such function, and many genes have no TATA box. The boundaries in annotation files are therefore based mainly on RNA that has been sequenced and matched back to the genome.

In the reference genome GRCh38 (hg38), HBB covers 1,608 base pairs of chromosome 11, on the minus strand:

```python
import json
from urllib.request import urlopen

url = ("https://api.genome.ucsc.edu/getData/sequence"
       "?genome=hg38;chrom=chr11"
       ";start=5225463;end=5227071")
plus = json.load(urlopen(url))["dna"].upper()
gene = reverse_complement(plus)

len(gene)   # 1608
gene[:12]   # ACATTTGCTTCT
```

If the strand is ignored, the code runs without an error but continues with the wrong sequence. Coordinates are another common source of error, because UCSC intervals count from 0 in this format while many other files count from 1.

Genes vary enormously in length, so their distribution is drawn on a logarithmic scale:

![Histograms on a logarithmic scale of the lengths of 19,062 human protein-coding genes, their messenger RNAs and their coding parts, with medians of 22,710, 2,953 and 1,302 bases](files/dna-gene-lengths.svg)

*Lengths of 19,062 human protein-coding genes, one version of each. Each bar is a range in which the longest is 1.8 times the shortest, and all three panels have the same vertical scale.*

| Part | 5% are shorter than | Median | Mean | 5% are longer than |
| --- | --: | --: | --: | --: |
| Whole gene | 1,707 | 22,710 | 59,806 | 232,613 |
| Messenger RNA | 777 | 2,953 | 3,708 | 9,147 |
| Coding part | 366 | 1,302 | 1,745 | 4,497 |

The whole genes are spread much more widely than their coding parts. The difference is almost entirely introns. A median gene has 8 exons, and all exons together make up only 6% of the length of the genes.

The mean length is more than twice the median, because a few genes are extremely long. On the logarithmic scale the histogram is roughly bell-shaped, so the lengths are close to a log-normal distribution. If $\ln x$ has mean $\mu$ and standard deviation $\sigma$, then

$$
\text{median} = e^{\mu}, \qquad \text{mean} = e^{\mu + \sigma^2/2}
$$

For the whole genes $\mu = 9.99$ and $\sigma = 1.47$, which gives a median of 22,000 and a mean of 64,000. Both are close to the measured values. The term $\sigma^2/2$ is what the long genes add. An average gene length is therefore a poor guide to a typical gene.

A few examples across the range:

| Protein | Gene | Base pairs | Stretched out | mRNA bases | Amino acids |
| --- | --- | --: | --: | --: | --: |
| Insulin | INS | 1,431 | 0.49 µm | 465 | 110 |
| Beta-globin | HBB | 1,608 | 0.55 µm | 628 | 147 |
| CD3 delta | CD3D | 3,631 | 1.2 µm | 701 | 171 |
| Titin | TTN | 281,435 | 96 µm | 109,224 | 35,991 |
| Dystrophin | DMD | 2,092,328 | 0.71 mm | 13,992 | 3,685 |

CD3 delta is part of the T-cell receptor complex, and titin and dystrophin are muscle proteins. HBB, at 1,608 base pairs, is shorter than about 95% of the genes. Many genes have several versions. The figures here use the one chosen for each gene in MANE Select, a set agreed on by the two main annotation projects.

## The genome

The genome is all of the DNA. Human nuclear DNA is divided among chromosomes, each with one long double-stranded molecule. One set of 23 has about 3.1 billion base pairs, and most cells have two sets, which makes 46 chromosomes and about 6.3 billion base pairs. Mitochondria have their own small DNA molecule, which is not included here.

![The 24 human chromosomes drawn to scale with their banding patterns, from 249 million base pairs for chromosome 1 to 47 million for chromosome 21](files/dna-chromosome-lengths.svg)

*Human chromosomes drawn to scale, with lengths in millions of base pairs in the reference genome GRCh38. The purple bands are the pattern seen when chromosomes are stained, and the centromere is red.*

> [!note]- Lengths of all chromosomes
> The stretched lengths assume 0.34 nm per base pair. These are lengths in a reference sequence, and those of individual people differ somewhat. GRCh38 also has gaps where the sequence was not known. The first complete sequence of a human genome was published in 2022 (Nurk et al.).
>
> | Chromosome | Base pairs | Stretched out (cm) |
> | --- | --: | --: |
> | 1 | 248,956,422 | 8.46 |
> | 2 | 242,193,529 | 8.23 |
> | 3 | 198,295,559 | 6.74 |
> | 4 | 190,214,555 | 6.47 |
> | 5 | 181,538,259 | 6.17 |
> | 6 | 170,805,979 | 5.81 |
> | 7 | 159,345,973 | 5.42 |
> | 8 | 145,138,636 | 4.93 |
> | 9 | 138,394,717 | 4.71 |
> | 10 | 133,797,422 | 4.55 |
> | 11 | 135,086,622 | 4.59 |
> | 12 | 133,275,309 | 4.53 |
> | 13 | 114,364,328 | 3.89 |
> | 14 | 107,043,718 | 3.64 |
> | 15 | 101,991,189 | 3.47 |
> | 16 | 90,338,345 | 3.07 |
> | 17 | 83,257,441 | 2.83 |
> | 18 | 80,373,285 | 2.73 |
> | 19 | 58,617,616 | 1.99 |
> | 20 | 64,444,167 | 2.19 |
> | 21 | 46,709,983 | 1.59 |
> | 22 | 50,818,468 | 1.73 |
> | X | 156,040,895 | 5.31 |
> | Y | 57,227,415 | 1.95 |

For the numbered chromosomes, a cell has two copies of each gene, one from each parent, and their sequences can differ.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands. One base is different.*

The two parental copies are separate molecules, and should not be confused with the two strands of one molecule.

Most of the genome does not code for protein. The protein-coding genes cover about 37% of it, but their coding parts add up to only 33 million bases, about 1%. The cell has to find the genes in the rest. In a random string of $N$ letters, a given pattern of $k$ letters is expected about

$$
\frac{N}{4^k}
$$

times on each strand. For $k = 9$ and $N = 3.1 \times 10^9$ that is about 12,000. A pattern needs at least 17 letters before it is expected less than once in both strands together, since $4^{16}$ is less than 6.2 billion and $4^{17}$ is more. The real genome is not random and has many repeats, so even 17 may not be enough.

A promoter is therefore not recognized by one short pattern. Proteins called **transcription factors** bind to promoters and to other regulatory DNA. Most of them recognize patterns much shorter than 17 letters, so several usually have to act together. Which of them are present and active differs between cell types. That is how cells with nearly the same DNA make different proteins.

## Packaging

Stretched out, the DNA of one cell would be about 2 m long, and the nucleus is only 5–10 µm across. The volume is not the difficulty. A double helix 2 nm wide and 2 m long takes up about 6 µm³, between 1% and 10% of a nucleus of that size. The difficulty is keeping such a long thread from tangling while leaving the genes accessible.

The DNA is wound around proteins called histones. About 147 base pairs wrap 1.65 times around a core of eight histones, and the DNA together with its core is a **nucleosome**. It is a disc about 11 nm across and 5.5 nm thick.

![One nucleosome drawn to scale from the front and the side: DNA 2 nanometres wide wrapped around eight histone proteins, forming a disc 11 nanometres across and 5.5 nanometres thick](files/dna-nucleosome.svg)

*One nucleosome, drawn to scale. The 11 nm is the width of the whole disc, including the DNA on both sides of the histones.*

A short stretch of DNA leads from each nucleosome to the next, and the chain of nucleosomes is folded further. DNA with its packaging proteins is called **chromatin**.

![DNA drawn at five scales: double helix, nucleosomes, folded chromatin, chromosomes in the nucleus and a condensed X-shaped chromosome](files/dna-packaging.svg)

*DNA at increasing scales. Only seven of the 46 chromosomes are drawn in the nucleus. Not to scale.*

Packaging affects transcription. DNA wound tightly in nucleosomes is harder for transcription factors and RNA polymerase to reach, and cells can loosen or tighten it in particular places. Knowing the sequence is therefore not enough to predict which genes are transcribed.

![Sizes on a scale where each step is ten times the last, from a base pair at 0.34 nanometres to all the DNA of a cell at 2 metres](files/dna-sizes.svg)

*Approximate sizes. Each mark on the scale is ten times the one above it. The pictures themselves are not to scale.*

## Replication

Before a cell divides, both sets of chromosomes have to be copied. The two strands separate, and each is used to build a new partner. Copying starts at places called origins and moves outwards in both directions. If a chromosome has $L$ base pairs and $n$ evenly spaced origins, and each of the two copying machines at an origin moves at speed $v$, the time needed is

$$
t = \frac{L}{2 n v}
$$

In human cells $v$ is about 50 base pairs per second. From a single origin, chromosome 1 with its 249 million base pairs would take 29 days. Copying the whole genome takes a cell about 8 hours, so chromosome 1 needs at least 86 origins. Cells use many more than this minimum, partly because the origins do not all start at the same time.

The result is two identical double-stranded molecules, called **sister chromatids** and held together at the centromere. When the chromosomes condense for the division, the arms of the chromatids can move apart, which gives the X shape seen in many pictures. Any chromosome can have this shape. It has nothing to do with the X chromosome.

![One chromosome, the same chromosome with two sister chromatids joined at the centromere, its X shape during cell division, and one chromosome in each of two cells](files/dna-replication.svg)

*One chromosome before replication, after replication, during cell division and after it. It is drawn condensed throughout so that it can be seen. The cells contain the other 45 chromosomes too.*

Each chromatid is one long side of the X, running through the centromere, and not one of its four arms. A chromosome with two chromatids still counts as one chromosome:

| Stage | Chromosomes | DNA molecules |
| --- | :-: | :-: |
| Before replication | 46 | 46 |
| After replication | 46 | 92 |
| Each cell after division | 46 | 46 |

## Transcription

Replication copies everything. Transcription copies one gene, and can do so again and again. The enzyme RNA polymerase II, which transcribes the protein-coding genes, separates the two strands over a short stretch and moves along one of them, the **template strand**, from its 3′ end towards its 5′ end. At each base it adds the RNA nucleotide that pairs with it, so the RNA grows from 5′ to 3′. The other strand is called the **coding strand**, because it has the same sequence as the RNA, with T in place of U.

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of a made-up gene of nine bases. The DNA is not changed.*

```python
def transcribe(template):  # written 5' to 3'
    return reverse_complement(template).replace("T", "U")

transcribe("TTAAGCCAT")    # AUGGCUUAA

pre_mrna = transcribe(plus)
len(pre_mrna)              # 1608
```

HBB is on the minus strand, so the plus strand is its template.

The time to transcribe a gene is its length divided by the speed of the polymerase. For dystrophin the speed was measured at about 2,400 bases per minute. At that speed HBB takes 40 seconds, a gene of median length 9 minutes, and the 2.09 million bases of DMD take more than 14 hours.

## Splicing

In bacteria the RNA can usually be translated as it is. Most human genes are interrupted. The first RNA copy, the **pre-mRNA**, still contains the introns. Cutting them out and joining the exons is called **splicing**. For HBB:

```python
exons = [(0, 142), (272, 495), (1345, 1608)]
mrna = "".join(pre_mrna[a:b] for a, b in exons)
len(mrna)  # 628
```

Both introns start with GU and end with AG, as most human introns do. These two pairs of letters are much too common to mark an intron by themselves. GU occurs 87 times in this RNA alone. The splicing machinery relies on other signals as well.

![A gene with three exons and two introns is transcribed into pre-mRNA, and the introns are removed to give mRNA with a cap and a poly-A tail](files/dna-splicing.svg)

*RNA processing for a gene with three exons. Capping and the addition of the poly-A tail are not drawn separately.*

The ends of the RNA are changed too. A modified G, the cap, is added to the 5′ end, and a tail of about 200 A bases, the poly-A tail, to the 3′ end. The tail is not in the gene, so it is missing from `mrna` above. The result is the finished mRNA, which leaves the nucleus through a nuclear pore.

Many genes can be spliced in more than one way, so one gene can give several different proteins.

## Codons

An mRNA has 4 letters and a protein has 20. One letter for each amino acid would cover only 4 of them, and pairs give $4^2 = 16$. Groups of three give $4^3 = 64$, which is enough. In bits, choosing among 20 amino acids and a stop signal takes $\log_2 21 \approx 4.4$, and three letters hold up to 6.

These groups of three are called **codons**. Of the 64, 61 stand for amino acids and three mean stop. The whole table fits in two strings:

```python
BASES = "UCAG"
AMINO = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRR" \
        "IIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
CODE = {
    a + b + c: AMINO[16 * i + 4 * j + k]
    for i, a in enumerate(BASES)
    for j, b in enumerate(BASES)
    for k, c in enumerate(BASES)
}  # 64 codons, * is stop

def read(rna, start):
    protein = ""
    for i in range(start, len(rna) - 2, 3):
        amino = CODE[rna[i:i + 3]]
        if amino == "*":
            break
        protein += amino
    return protein

def translate(rna):
    start = rna.find("AUG")
    return read(rna, start) if start >= 0 else ""
```

There is nothing between the codons to show where one ends, so the result depends on where the reading starts. The three possible starting points are called **reading frames**.

![The sequence AUGGCUUAA read in threes from its first, second and third base, giving Met-Ala-Stop, Trp-Leu and Gly-Leu](files/dna-frames.svg)

*The three reading frames of the made-up sequence. Faded bases are not part of a complete codon.*

Translation usually starts at an AUG, which sets the frame and also adds the amino acid methionine. Changing one base affects at most one codon, while inserting one shifts all the codons after it:

| RNA | Change | Protein |
| --- | --- | --- |
| `AUGGCUUAA` | None | Met-Ala |
| `AUGGCCUAA` | U to C | Met-Ala |
| `AUGGAUUAA` | C to A | Met-Asp |
| `AUGGCUUCA` | A to C in the stop codon | Met-Ala-Ser, and no stop |
| `AUGAGCUUAA` | A inserted after AUG | Met-Ser-Leu, and no stop |

For HBB the function returns the 147 amino acids of beta-globin:

```python
mrna.find("AUG")     # 50
protein = translate(mrna)
len(protein)         # 147
protein[:10]         # MVHLTPEEKS
```

The first 50 bases come before the start codon and are not translated. The same is true of the bases after the stop codon. Small mistakes in the earlier steps give a wrong protein and no error message:

```python
translate(pre_mrna)  # introns left in: 61 long
off = [(0, 142), (273, 495), (1345, 1608)]
bad = "".join(pre_mrna[a:b] for a, b in off)
translate(bad)       # one base off: 60 long
```

A change of one base can also matter a great deal. In sickle cell disease, one A in HBB is a T, which turns the codon GAG into GUG and one glutamic acid (E) into valine (V):

```python
sickle = mrna[:69] + "U" + mrna[70:]
translate(sickle)[:10]  # MVHLTPVEKS
```

The table also shows why the flow is one-way. Most amino acids have several codons, and the number of coding sequences for a protein is the product of the numbers for each amino acid. For beta-globin that is about $10^{74}$ sequences, counting the three stop codons.

## Translation

In a cell there is no table to look in. An amino acid does not pair with bases, so something has to connect each codon to its amino acid. This is done by **transfer RNA** (tRNA). One end of a tRNA has three bases, the anticodon, which pair with a codon, and the other end carries an amino acid.

The **ribosome**, made of RNA and proteins, moves along the mRNA from 5′ to 3′, one codon at a time. When a tRNA with a matching anticodon is in place, the ribosome joins its amino acid to the chain. At a stop codon, proteins called release factors bind in place of a tRNA, and the chain is released.

![A ribosome holds two tRNAs whose anticodons pair with the codons AUG and GCU, joining methionine to alanine before the stop codon UAA](files/dna-translation.svg)

*Translation of the made-up sequence. The anticodons are written from 3′ to 5′, so that they line up with the codons.*

The ribosome checks that the anticodon matches the codon, but it does not check the amino acid. `CODE` is really set by enzymes called aminoacyl-tRNA synthetases, which attach each amino acid to the right tRNAs.

A ribosome in a human cell adds about 2 amino acids per second and makes about one mistake in 10,000. With an error rate $e$ for each amino acid, the chance that a protein of $n$ amino acids has no mistakes is

$$
P = (1 - e)^n
$$

| Protein | Amino acids | Time for one ribosome | Chance of no mistakes |
| --- | --: | --: | --: |
| Beta-globin | 147 | 74 seconds | 99% |
| Dystrophin | 3,685 | 31 minutes | 69% |
| Titin | 35,991 | 5 hours | 3% |

Many single mistakes do little harm, but the last column shows what error rate a cell needs to make long proteins at all. At one mistake in 1,000, only 1 dystrophin in 40 would be free of them.

![In the nucleus a gene is transcribed to pre-mRNA and spliced to mRNA, which leaves through a nuclear pore to a ribosome that joins amino acids brought by tRNA into a protein](files/dna-cell-overview.svg)

*The steps in a human cell. The signal can come from outside or inside the cell.*

The chain then folds into a shape that depends on its sequence, sometimes with the help of other proteins. Many proteins are also cut or modified. In finished beta-globin the first methionine has been removed, which leaves 146 amino acids.

## Numbers of mRNA and protein molecules

The sequence of a gene does not say how much protein a cell makes. That depends on how fast the mRNA and the protein are made and broken down. In a simple model, let $m$ be the number of mRNA molecules from one gene and $p$ the number of protein molecules:

$$
\frac{dm}{dt} = k_m - \gamma_m m, \qquad \frac{dp}{dt} = k_p m - \gamma_p p
$$

Here $k_m$ is the number of mRNA molecules made per hour. The term $\gamma_m m$ is the number lost per hour, which grows with $m$ because each molecule has the same chance of being broken down. Without it, $m$ would increase forever. Protein is made at a rate $k_p$ from each mRNA, which is why $m$ appears in the second equation. When production and loss balance,

$$
m = \frac{k_m}{\gamma_m}, \qquad p = \frac{k_p\, m}{\gamma_p}
$$

The rate $\gamma$ is $\ln 2$ divided by the half-life. With made-up values of 2 mRNAs per hour, an mRNA half-life of 10 hours, 100 proteins per mRNA per hour and a protein half-life of 50 hours, this gives about 29 mRNAs and 210,000 proteins.

Only the ratio $k_m / \gamma_m$ appears in the result. A gene that is transcribed twice as fast and one whose mRNA lasts twice as long end up with the same $m$, so counting mRNA cannot tell them apart. In the same way, $m$ alone does not give $p$. The model also assumes constant rates. In real cells many genes are transcribed in bursts, and small numbers of mRNA vary a lot from cell to cell.

## Exceptions and limits

RNA can also be copied back into DNA, by an enzyme called reverse transcriptase that some viruses carry, and some viruses copy RNA into RNA. Neither breaks the central dogma. Crick's claim was that sequence information does not get out of protein once it is there.

The code above is simpler than a cell in several ways. Ribosomes do not always start at the first AUG. Mitochondria use a slightly different table, in which UGA stands for tryptophan and not for stop. Sequence databases usually write mRNA with T instead of U, and then `translate` finds no AUG and returns an empty string.

DNA, RNA and protein can each be measured, and each measurement misses something:

| Method | Measures | Does not show |
| --- | --- | --- |
| Genome sequencing | DNA sequence | Which genes are transcribed |
| RNA sequencing | mRNA from each gene | Rates, or the amount of protein |
| Mass spectrometry | Proteins, through their fragments | Many of the rarer proteins |

Rare proteins are hard to detect because protein cannot be copied. RNA can be, once reverse transcriptase has turned it into DNA, and this makes it possible to measure even the small amount in one cell. [[single-cell-rna-sequencing|Single-Cell RNA Sequencing]] describes how that is done.

## References

- [Crick (1970). Central dogma of molecular biology.](https://doi.org/10.1038/227561a0)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. Chromosomal DNA and its packaging.](https://www.ncbi.nlm.nih.gov/books/NBK26834/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. The initiation and completion of DNA replication in chromosomes.](https://www.ncbi.nlm.nih.gov/books/NBK26826/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From DNA to RNA.](https://www.ncbi.nlm.nih.gov/books/NBK26887/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From RNA to protein.](https://www.ncbi.nlm.nih.gov/books/NBK26829/)
- [Tennyson et al. (1995). The human dystrophin gene requires 16 hours to be transcribed and is cotranscriptionally spliced.](https://doi.org/10.1038/ng0295-184)
- [Morales et al. (2022). A joint NCBI and EMBL-EBI transcript set for clinical genomics and research.](https://doi.org/10.1038/s41586-022-04558-8) The gene lengths are from [release 1.0](https://ftp.ncbi.nlm.nih.gov/refseq/MANE/MANE_human/release_1.0/) of this set.
- [Luger et al. (1997). Crystal structure of the nucleosome core particle at 2.8 Å resolution.](https://doi.org/10.1038/38444)
- [Schwanhäusser et al. (2011). Global quantification of mammalian gene expression control.](https://doi.org/10.1038/nature10098) Measures the rates in the model above for thousands of genes. Its protein numbers were [corrected in 2013](https://doi.org/10.1038/nature11848).
- [Piovesan et al. (2019). On the length, weight and GC content of the human genome.](https://doi.org/10.1186/s13104-019-4137-z)
- [Nurk et al. (2022). The complete sequence of a human genome.](https://doi.org/10.1126/science.abj6987)
- [Genome Reference Consortium. Chromosome lengths in GRCh38.p14.](https://web.archive.org/web/20230131183525/https://www.ncbi.nlm.nih.gov/grc/human/data)
- [UCSC Genome Browser. Chromosome bands for GRCh38, used in the drawing of the chromosomes.](https://hgdownload.soe.ucsc.edu/goldenPath/hg38/database/cytoBand.txt.gz)
