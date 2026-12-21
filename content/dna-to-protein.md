---
title: "From DNA to Protein"
date: 2023-05-16
---

A protein is a chain built from 20 kinds of amino acid, and the order of the amino acids largely determines how the chain folds and what it can do. DNA is a chain built from only four kinds of nucleotide and contains no amino acids. For each protein that a cell makes, a sequence written with four letters has to specify a sequence written with twenty. In human cells the two are also in different places, since nearly all of the DNA is in the nucleus and proteins are made outside it.

The example is a made-up protein of two amino acids, methionine and alanine. Its DNA sequence, `ATGGCTTAA`, is followed through every step, and the sizes of real genes and genomes come after that. The post assumes some programming but no biology.

## Codons

The four nucleotides of DNA are written A, T, G and C. If each one stood for an amino acid, a sequence could specify only four kinds. Pairs give $4^2 = 16$ combinations, still fewer than 20. Groups of three give $4^3 = 64$, which is enough. The same count in bits: choosing among 20 amino acids and a stop signal takes $\log_2 21 \approx 4.4$ bits, and each nucleotide carries at most 2 bits, so two are too few and three are enough.

Cells do use groups of three, called **codons**. Of the 64 codons, 61 stand for amino acids and three mean stop. Most amino acids therefore have several codons. Alanine, for example, has GCT, GCC, GCA and GCG.

Our sequence splits into `ATG`, `GCT` and `TAA`, which are methionine, alanine and stop. The table of codons fits in two strings:

```python
BASES = "TCAG"
AMINO = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRR" \
        "IIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
CODE = {
    a + b + c: AMINO[16 * i + 4 * j + k]
    for i, a in enumerate(BASES)
    for j, b in enumerate(BASES)
    for k, c in enumerate(BASES)
}  # 64 codons, * is stop

def read(seq, start=0):
    protein = ""
    for i in range(start, len(seq) - 2, 3):
        if CODE[seq[i:i + 3]] == "*":
            break
        protein += CODE[seq[i:i + 3]]
    return protein

for start in range(3):
    print(start, read("ATGGCTTAA", start))
# 0 MA    M is methionine, A is alanine
# 1 WL
# 2 GL
```

There is nothing between the codons to show where one ends, so the result depends on where the reading starts. The three possible starting points are called **reading frames**.

![The sequence ATGGCTTAA read in threes from its first, second and third base, giving Met-Ala-Stop, Trp-Leu and Gly-Leu](files/dna-frames.svg)

*The three reading frames of the example. Faded bases are not part of a complete codon.*

Cells usually start at an ATG, which sets the frame and also adds the first methionine. This works only as long as no base is lost or added. Changing one base affects at most one codon, while inserting one shifts all the codons after it:

| Sequence | Change | Protein |
| --- | --- | --- |
| `ATGGCTTAA` | None | Met-Ala |
| `ATGGCCTAA` | T to C | Met-Ala |
| `ATGGATTAA` | C to A | Met-Asp |
| `ATGGCTTCA` | A to C in the stop codon | Met-Ala-Ser, and no stop |
| `ATGAGCTTAA` | A inserted after ATG | Met-Ser-Leu, and no stop |

## Nucleotides

A sequence also has to be read in the right direction. Backwards, the example is `AATTCGGTA`, which has no ATG. The direction comes from the structure of the nucleotides.

![Structure of a DNA nucleotide: a phosphate bonded through oxygen to the 5 prime carbon of deoxyribose, and adenine on the 1 prime carbon](files/dna-nucleotide.svg)

*A DNA nucleotide with the base adenine. The carbon atoms of the sugar are numbered from 1′ to 5′. Unlabeled corners are carbon atoms, and most hydrogen atoms are left out.*

Each nucleotide has a phosphate, a sugar and a base. In a chain, the phosphate on the 5′ carbon of one nucleotide is bonded to the 3′ carbon of the one before it, through oxygen atoms. All the nucleotides are attached the same way round, so the two ends of the chain are different. One end is called 5′ and the other 3′. Sequences are written from 5′ to 3′, and cells read codons in that direction too.

The sugars and phosphates form a backbone that is the same all along the chain. Only the bases differ, so the sequence is the order of the bases: adenine (A), thymine (T), guanine (G) and cytosine (C).

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases. A and G have two rings, the others have one. The line at the bottom of each is the bond to the 1′ carbon of the sugar.*

RNA is a similar chain. Its sugar is ribose, which has an OH group on the 2′ carbon where deoxyribose has only H, and it has uracil (U) in place of thymine.

## Base pairs

To make a protein without moving the DNA out of the nucleus, a cell needs a copy of the sequence. It makes one by base pairing. The shapes of the bases allow A to form two hydrogen bonds with T (or with U), and G to form three with C. Both pairs combine a two-ring base with a one-ring base, so they have the same width. Two bases with two rings would be too wide for the space between the backbones, and two with one ring would leave a gap.

DNA normally consists of two strands paired in this way and wound around each other, running in opposite directions.

![On the left a double helix 2 nanometres wide. On the right four base pairs drawn flat, with sugar and phosphate backbones running in opposite directions, two hydrogen bonds between A and T and three between G and C](files/dna-strands.svg)

*Left: the double helix. Right: four base pairs drawn flat, with phosphates (P), sugars (pentagons) and hydrogen bonds (dashed). The arrows point from 5′ to 3′.*

The left strand in the flat drawing is `ATGC`. The right strand, also read from 5′ to 3′, is `GCAT`. It is the **reverse complement** of the first: replace each base with its partner and reverse the order.

```python
def reverse_complement(dna):
    return dna.translate(str.maketrans("ACGT", "TGCA"))[::-1]

coding = "ATGGCTTAA"
template = reverse_complement(coding)  # TTAAGCCAT
```

Since each strand can be worked out from the other, either one can serve as a pattern for building its partner. The strands also come apart easily, because hydrogen bonds are much weaker than the bonds in the backbone. Hydrogen bonds are not all that holds the helix together. Much of its stability comes from the stacking of neighboring base pairs.

## Transcription

The enzyme RNA polymerase II makes the RNA copies of protein-coding genes. It separates the two strands over a short stretch and moves along one of them, the **template strand**, from its 3′ end towards its 5′ end. At each base it adds the RNA nucleotide that pairs with it, so the RNA grows from 5′ to 3′. The other strand is called the **coding strand**, because it has the same sequence as the RNA, with T in place of U.

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of the example. The DNA is not changed.*

```python
def transcribe(template):  # written 5' to 3'
    return reverse_complement(template).replace("T", "U")

rna = transcribe(template)          # AUGGCUUAA
read(rna.replace("U", "T"))         # MA
```

Mistakes with strands usually give a wrong sequence and no error message. If `[::-1]` is left out, the RNA comes out backwards. If the wrong strand is used as the template, the RNA is `UUAAGCCAU`, which has no AUG.

The gene can be transcribed again and again, so one gene can give many RNA molecules.

## Splicing

In bacteria an RNA like this can be translated directly. In human cells most genes are interrupted. The first RNA copy, the **pre-mRNA**, contains stretches called **introns** that have to be cut out. The parts that are kept are called **exons**, and joining them is called **splicing**. Suppose our gene had a short intron after its fourth base:

```python
exon1, intron, exon2 = "ATGG", "GTAAGTTTAG", "CTTAA"

read(exon1 + intron + exon2)  # MGKFSL, no stop codon
read(exon1 + exon2)           # MA
```

Without splicing, the intron is read as codons and the frame after it can shift too. A cut that is off by one base has a similar effect. Most human introns start with GT and end with AG, but these pairs of letters are far too common to mark an intron by themselves, and the splicing machinery relies on other signals as well. Real introns are often thousands of bases long.

![A gene with three exons and two introns is transcribed into pre-mRNA, and the introns are removed to give mRNA with a cap and a poly-A tail](files/dna-splicing.svg)

*RNA processing for a gene with three exons. Capping and the addition of the poly-A tail are not drawn separately.*

The ends of the RNA are changed too. A modified G, the cap, is added to the 5′ end, and a tail of A bases, the poly-A tail, to the 3′ end. Both protect the RNA from being broken down and help it to be translated. The result is **messenger RNA** (mRNA), which leaves the nucleus through a nuclear pore.

An mRNA is longer than its codons. It has untranslated regions before the start codon and after the stop codon, and these come from exons as well. Many genes can be spliced in more than one way, so one gene can give several different proteins.

## Translation

An amino acid does not pair with bases, so something has to connect each codon to its amino acid. This is done by **transfer RNA** (tRNA). One end of a tRNA has three bases, the anticodon, which pair with a codon, and the other end carries an amino acid.

The **ribosome**, made of RNA and proteins, moves along the mRNA from 5′ to 3′, one codon at a time. When a tRNA with a matching anticodon is in place, the ribosome joins its amino acid to the chain. At a stop codon, proteins called release factors bind in place of a tRNA, and the chain is released.

![A ribosome holds two tRNAs whose anticodons pair with the codons AUG and GCU, joining methionine to alanine before the stop codon UAA](files/dna-translation.svg)

*Translation of the example. The anticodons are written from 3′ to 5′, so that they line up with the codons.*

The ribosome checks that the anticodon matches the codon, but it does not check the amino acid. The table `CODE` in the Python code is therefore not stored in the ribosome. It depends on enzymes called aminoacyl-tRNA synthetases, which attach each amino acid to the right tRNAs. If one of them attaches the wrong amino acid and does not correct it, the ribosome usually builds it into the protein.

![In the nucleus a gene is transcribed to pre-mRNA and spliced to mRNA, which leaves through a nuclear pore to a ribosome that joins amino acids brought by tRNA into a protein](files/dna-cell-overview.svg)

*The steps in a human cell. The signal can come from outside or inside the cell.*

The Python code leaves out several things that happen in cells. Ribosomes do not always start at the first AUG. Mitochondria have their own DNA and use a slightly different code, in which UGA stands for tryptophan and not for stop. Many proteins are also cut or modified after translation, so the final chain can differ from what the codons say.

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

## Genes in the genome

So far the gene was the whole sequence. Human nuclear DNA has about 3.1 billion base pairs in one set of 23 chromosomes. Most cells have two sets, one from each parent, which makes 46 chromosomes and about 6.3 billion base pairs. At two bits per base, one set takes about 770 MB.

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

In a random sequence of this length, the nine bases of our example would turn up about $3.1 \times 10^9 / 4^9 \approx 12{,}000$ times on each strand, and an ATG about once every 64 bases. The start codon therefore cannot tell a cell where a gene is. A sequence needs at least 17 bases before it is expected less than once by chance in both strands, since $4^{16}$ is less than 6.2 billion and $4^{17}$ is more. The genome is not random and contains many repeats, so in practice even that may not be enough.

Transcription starts at a **promoter**, a stretch of DNA near the start of the gene. The promoter also sets the direction, and so which strand is the template. Proteins called **transcription factors** bind to promoters and to other regulatory DNA. Most of them recognize sequences much shorter than 17 bases, so several usually have to act together. Which factors are present and active differs between cell types, and signals reaching the cell can change it. That is how cells with nearly the same DNA make different proteins.

A **gene** is then a region of DNA that is transcribed into a functional RNA, or into an RNA that is translated into protein. Most human DNA does not code for protein. For the numbered chromosomes a cell has two copies of each gene, one from each parent, and their sequences can differ.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands. One base is different, so the codon GCT (alanine) is GTT (valine) in the other copy.*

The two parental copies are separate molecules, and should not be confused with the two strands of one molecule.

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

## Replication and cell division

Before a cell divides, all of this DNA has to be copied, so that both new cells get every gene. Base pairing is used here too. The two strands separate, and a new DNA partner is built on each. The result is two identical double-stranded molecules, called **sister chromatids** and held together at the centromere.

For the division itself, the chromosomes condense into short, thick bodies that can be seen under a light microscope. The arms of the chromatids can move apart while the centromere still holds them together, which gives the X shape seen in many pictures. Any chromosome can have this shape. It has nothing to do with the X chromosome.

![One chromosome, the same chromosome with two sister chromatids joined at the centromere, its X shape during cell division, and one chromosome in each of two cells](files/dna-replication.svg)

*One chromosome before replication, after replication, during cell division and after it. It is drawn condensed throughout so that it can be seen. The cells contain the other 45 chromosomes too.*

Each chromatid is one long side of the X, running through the centromere, and not one of its four arms. A chromosome with two chromatids still counts as one chromosome:

| Stage | Chromosomes | DNA molecules |
| --- | :-: | :-: |
| Before replication | 46 | 46 |
| After replication | 46 | 92 |
| Each cell after division | 46 | 46 |

## Measuring DNA, RNA and protein

Each of the three can be measured, and each measurement misses something:

| Method | Measures | Does not show |
| --- | --- | --- |
| Genome sequencing | DNA sequence | Which genes are transcribed |
| RNA sequencing | mRNA from each gene | Rates, or the amount of protein |
| Mass spectrometry | Proteins, through their fragments | Many of the rarer proteins |

Protein cannot be copied the way DNA can, so rare proteins are hard to detect. RNA can be converted to DNA and copied, which makes it possible to measure even the small amount in one cell. [[single-cell-rna-sequencing|Single-Cell RNA Sequencing]] describes how that is done.

## References

- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. Chromosomal DNA and its packaging.](https://www.ncbi.nlm.nih.gov/books/NBK26834/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From DNA to RNA.](https://www.ncbi.nlm.nih.gov/books/NBK26887/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From RNA to protein.](https://www.ncbi.nlm.nih.gov/books/NBK26829/)
- [Luger et al. (1997). Crystal structure of the nucleosome core particle at 2.8 Å resolution.](https://doi.org/10.1038/38444)
- [Schwanhäusser et al. (2011). Global quantification of mammalian gene expression control.](https://doi.org/10.1038/nature10098) Measures the rates in the model above for thousands of genes. Its protein numbers were [corrected in 2013](https://doi.org/10.1038/nature11848).
- [Piovesan et al. (2019). On the length, weight and GC content of the human genome.](https://doi.org/10.1186/s13104-019-4137-z)
- [Nurk et al. (2022). The complete sequence of a human genome.](https://doi.org/10.1126/science.abj6987)
- [Genome Reference Consortium. Chromosome lengths in GRCh38.p14.](https://web.archive.org/web/20230131183525/https://www.ncbi.nlm.nih.gov/grc/human/data)
- [UCSC Genome Browser. Chromosome bands for GRCh38, used in the drawing of the chromosomes.](https://hgdownload.soe.ucsc.edu/goldenPath/hg38/database/cytoBand.txt.gz)
