---
title: "How Cells Read the Genome"
date: 2023-05-16
---

Almost every cell in the body contains the same DNA, a very long molecule that can be written down as a string of four letters. The human version has about 3.1 billion letters. Stored at two bits per letter, it would take about 770 MB, and most cells hold two versions of it, one from each parent.

One of the main uses of this string is to make proteins. Proteins do most of the work in a cell: they speed up chemical reactions, carry signals and give the cell its structure. Each protein is a chain of smaller molecules called amino acids. There are 20 kinds, and their order largely determines how the chain folds and what it does. The DNA contains no amino acids. It contains stretches, called genes, whose letters specify which amino acid comes next.

The cell does not build a protein directly on the DNA. It first copies the gene into a related molecule, RNA. It then removes parts of the copy, moves the rest out of the nucleus, and reads it three letters at a time. Each group of three letters stands for one amino acid or for the end of the chain, so this last step works like a lookup in a table with 64 entries.

Sequence information passes from DNA to RNA and from RNA to protein, but not back out of protein. This is the **central dogma** of molecular biology, as Francis Crick called it. Each step can be written as an operation on a string:

| Step | Input | Operation | Output |
| --- | --- | --- | --- |
| Replication | DNA | Build the complement of each strand | Two copies of the DNA |
| Transcription | A gene, one interval of the DNA | Copy, with U in place of T | RNA |
| Splicing | RNA | Delete some intervals, join the rest | Messenger RNA |
| Translation | Part of the messenger RNA | Look up each group of three | Protein |

## Nucleotides

DNA is a chain of small units called **nucleotides**. Each one has three parts: a phosphate, a sugar called deoxyribose, and a base. The phosphate and the sugar are the same in every nucleotide. The base is one of four: adenine (A), thymine (T), guanine (G) or cytosine (C). These are the four letters.

![Structure of a DNA nucleotide: a phosphate bonded through oxygen to the 5 prime carbon of deoxyribose, and adenine on the 1 prime carbon](files/dna-nucleotide.svg)

*A DNA nucleotide with the base adenine. Unlabeled corners are carbon atoms, and most hydrogen atoms are left out.*

The sugar has five carbon atoms, numbered 1′ to 5′. The prime mark distinguishes them from the atoms of the base, which have their own numbers. Four of the carbons form a ring together with an oxygen atom, and the fifth, 5′, sticks out of the ring. Three of them matter here. The base is attached to the 1′ carbon, the phosphate to the 5′ carbon, and the 3′ carbon carries an OH group to which the next nucleotide can be attached.

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases. A and G have two rings, the others have one. The line at the bottom of each is the bond to the 1′ carbon of the sugar.*

When nucleotides are joined, the phosphate of one is also bonded to the oxygen on the 3′ carbon of the one before it. The link through the phosphate, from the 3′ oxygen of one sugar to the 5′ oxygen of the next, is called a **phosphodiester bond**. The result is a long **backbone** of alternating sugars and phosphates, with one base sticking out from each sugar. The backbone looks the same everywhere, so the only thing that distinguishes one piece of DNA from another is the order of its bases. That order is the **sequence**.

Every nucleotide is attached the same way round. The two ends of the chain are therefore different. At one end is a 5′ carbon that is not linked to another nucleotide, and at the other end a 3′ carbon. The ends are called 5′ and 3′ after them. This gives the chain a direction, in the way that text has one. Sequences are written from the 5′ end to the 3′ end unless something else is stated, and `ATG` and `GTA` are different sequences.

RNA is built in the same way, with two differences. Its sugar is ribose, which has an OH group on the 2′ carbon where deoxyribose has only a hydrogen atom, and it has the base uracil (U) in place of thymine.

A single nucleotide is roughly 1 nm across. A nanometer (nm) is a billionth of a meter, or a millionth of a millimeter. The length of a whole piece of DNA is easy to work out from its sequence. With four possible letters, each position can hold at most $\log_2 4 = 2$ bits. In the double helix described below, neighboring letters are 0.34 nm apart. A sequence of $n$ letters therefore has

$$
\text{information} \le 2n \text{ bits}, \qquad \text{length} = 0.34\, n \text{ nm}
$$

One millimeter of DNA is about 2.9 million letters, or 735 kB. The information is an upper limit because real sequences contain repeats and other patterns, so they could be compressed.

## Base pairs

DNA normally consists of two chains, called strands, wound around each other. The double helix is 2 nm wide and makes one full turn about every 10.5 base pairs, or 3.6 nm. The bases point inwards and hold the strands together in pairs. A always pairs with T, and G always pairs with C.

The reason is the shape of the bases. A and T can form two hydrogen bonds with each other, and G and C can form three. The widths also have to fit. Each pair combines a base with two rings and a base with one ring, so all pairs are equally wide. Two large bases would not fit between the backbones, and two small ones would leave a gap.

![On the left a double helix 2 nanometres wide. On the right four base pairs drawn flat, with sugar and phosphate backbones running in opposite directions, two hydrogen bonds between A and T and three between G and C](files/dna-strands.svg)

*Left: the double helix. Right: four base pairs drawn flat, with phosphates (P), sugars (pentagons) and hydrogen bonds (dashed). The arrows point from 5′ to 3′.*

The two strands are not identical copies. They are **complementary**: where one has A the other has T, and where one has G the other has C. They also run in opposite directions, so the 5′ end of one lies next to the 3′ end of the other. Written out, the four pairs in the drawing are

```text
5′ A T G C 3′
   | | | |
3′ T A C G 5′
```

The upper strand reads `ATGC`. To write the lower strand in the usual direction, start at its 5′ end, on the right. That gives `GCAT`. This is called the **reverse complement** of the first strand, and it can be computed in two steps. Replace every letter by its partner, then reverse the order:

```python
def reverse_complement(dna):
    swap = str.maketrans("ACGT", "TGCA")
    return dna.translate(swap)[::-1]

reverse_complement("ATGC")  # GCAT
```

Because one strand can always be computed from the other, a sequence file needs to store only one of them. The four base pairs above contain eight nucleotides, but four letters describe them completely.

The second strand still matters to the cell. If one strand is damaged, the other shows what the missing letters were. And if the strands are separated, each one can serve as a **template**, a pattern on which a new partner strand is built. Both the copying of DNA and the making of RNA work this way.

Separating the strands does not break them. The hydrogen bonds between the bases are much weaker than the chemical bonds in the backbone, so the pairs can be pulled apart while both chains stay whole. Hydrogen bonds are not the only thing that holds the helix together. Much of its stability comes from the attraction between neighboring base pairs, which lie on top of each other like a stack of coins.

## Genes

A **gene** is a stretch of DNA that the cell copies into RNA in order to make something from it. For most of the genes discussed here the product is a protein. For others it is the RNA itself.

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

## Genes in a computer

In a data file, a gene is described by a chromosome, a start position, an end position and a strand. The strand is needed because a gene can lie on either of the two strands, while the file with the sequence contains only one, called the plus strand. For a gene on the other strand, the minus strand, the sequence has to be reverse complemented first.

HBB is on the minus strand of chromosome 11. The reference genome GRCh38, also called hg38, is a standard human sequence that others are compared with, and it can be downloaded in pieces:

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

Mistakes here are easy to miss. If the strand is ignored, the code runs without an error but continues with the wrong sequence. Coordinates are another common source of trouble. Some files number the first base of a chromosome 0 and others number it 1, which shifts everything by one letter if the two are mixed up. The addresses used above count from 0.

## Lengths of genes

HBB is an unusually short gene. Human genes range from a few hundred base pairs to more than two million. To show them all in one drawing, the scale has to be logarithmic, so that each step to the right multiplies the length by the same factor:

![Histograms on a logarithmic scale of the lengths of 19,062 human protein-coding genes, their messenger RNAs and their coding parts, with medians of 22,710, 2,953 and 1,302 bases](files/dna-gene-lengths.svg)

*Lengths of 19,062 human protein-coding genes, one version of each. Each bar is a range in which the longest is 1.8 times the shortest, and all three panels have the same vertical scale.*

| Part | 5% are shorter than | Median | Mean | 5% are longer than |
| --- | --: | --: | --: | --: |
| Whole gene | 1,707 | 22,710 | 59,806 | 232,613 |
| Messenger RNA | 777 | 2,953 | 3,708 | 9,147 |
| Coding part | 366 | 1,302 | 1,745 | 4,497 |

The coding parts are all fairly similar in length, most of them between about 400 and 4,500 bases. The whole genes differ far more. This is almost entirely because of the introns, which can be very long. The median gene has 8 exons, and all the exons together make up only 6% of the total length of the genes.

The mean length is more than twice the median, because a few extremely long genes pull it up. The shape of the histogram explains by how much. It is roughly bell-shaped on the logarithmic scale, so the logarithms of the lengths are close to normally distributed, and the lengths themselves are close to **log-normal**. If the logarithm $\ln x$ has mean $\mu$ and standard deviation $\sigma$, then

$$
\text{median} = e^{\mu}, \qquad \text{mean} = e^{\mu + \sigma^2/2}
$$

For the whole genes $\mu = 9.99$ and $\sigma = 1.47$, which gives a median of 22,000 and a mean of 64,000. Both are close to the measured values. Without the term $\sigma^2/2$ the mean and the median would be equal. It grows with the spread of the lengths, and here it makes the mean about three times the median. The median is therefore the better description of a typical gene.

Some examples:

| Protein | Gene | Base pairs | Stretched out | mRNA bases | Amino acids |
| --- | --- | --: | --: | --: | --: |
| Insulin | INS | 1,431 | 0.49 µm | 465 | 110 |
| Beta-globin | HBB | 1,608 | 0.55 µm | 628 | 147 |
| CD3 delta | CD3D | 3,631 | 1.2 µm | 701 | 171 |
| Titin | TTN | 281,435 | 96 µm | 109,224 | 35,991 |
| Dystrophin | DMD | 2,092,328 | 0.71 mm | 13,992 | 3,685 |

CD3 delta is part of the T-cell receptor complex, and titin and dystrophin are muscle proteins. HBB, at 1,608 base pairs, is shorter than about 95% of the genes. Many genes have several versions. The figures here use the one chosen for each gene in MANE Select, a set agreed on by the two main annotation projects.

## The genome

The **genome** is all of the DNA in a cell. In human cells almost all of it is in the nucleus, a compartment enclosed by a membrane. It is not one molecule but is divided among **chromosomes**. Each chromosome is one long double-stranded DNA molecule together with the proteins that package it.

Most human cells have 46 chromosomes, 23 from the mother and 23 from the father. They form pairs. In 22 of the pairs, both members carry the same genes in the same order. These chromosomes are numbered 1 to 22 and called **autosomes**. The last pair are the sex chromosomes, usually XX or XY.

One set of 23 is called **haploid** and has about 3.1 billion base pairs. A cell with both sets is **diploid** and has about 6.3 billion base pairs, or 12.6 billion nucleotides, since each base pair has two. In a program, one set is therefore best thought of as 23 separate strings of different lengths, and a gene as an interval in one of them. The reference genome lists 24 different chromosomes because it includes both X and Y. Mitochondria, the parts of the cell that supply most of its energy, have their own small DNA molecule, which is not included in these numbers.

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

### Two copies of each gene

A cell has two copies of every gene on the autosomes, one on the chromosome from the mother and one on the chromosome from the father. Their sequences are nearly the same but can differ in places.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands. One base is different.*

These two copies are easily confused with the two strands of DNA. The two strands belong to one molecule, are complementary, and contain the same information. The two parental copies are separate molecules, each with two strands of its own, and can contain different information. Both copies are often used, though not always equally, and sometimes one of them is switched off.

### Finding the genes

Most of the genome does not code for protein. The protein-coding genes, introns included, cover about 37% of it, but their coding sequences add up to only 33 million bases, about 1%. The cell needs some way to find where a gene starts.

A short sequence cannot mark the place, because it turns up too often by chance. Suppose the genome were a random string of $N$ letters. A given pattern of $k$ letters has a chance of $1/4^k$ of appearing at any one position, so the expected number of times it appears on each strand is about

$$
\frac{N}{4^k}
$$

The start codon `ATG` has three letters and would appear about once every 64 positions. A pattern of nine letters would still appear about 12,000 times on each strand. Only at 17 letters does the expected number fall below one for both strands together, since $4^{16}$ is less than 6.2 billion and $4^{17}$ is more. The real genome is not random and contains many repeats, so even 17 letters may not be enough.

Cells solve this by combining several short patterns. Proteins called **transcription factors** each recognize a short DNA sequence. They bind to the promoter at the start of a gene and to other regulatory sequences called **enhancers**, which can be far away. Usually several have to be bound before the gene is transcribed. Different types of cell contain different transcription factors, which is how a nerve cell and a liver cell can have nearly the same DNA and make different proteins.

## Packaging

The DNA of one haploid set, stretched out, would be about 1 m long. Both sets together would be about 2 m. This has to fit into a nucleus that is only 5–10 µm across, where a micrometer (µm) is a thousandth of a millimeter.

Volume is not the problem. A double helix is only 2 nm wide, so even 2 m of it takes up about 6 µm³, between 1% and 10% of a nucleus of that size. The problem is to keep such a long, thin thread from tangling, while the cell can still get at the genes it needs.

The DNA is wound around proteins called histones. About 147 base pairs wrap 1.65 times around a core of eight histones, and the DNA together with its core is a **nucleosome**. It is a disc about 11 nm across and 5.5 nm thick.

![One nucleosome drawn to scale from the front and the side: DNA 2 nanometres wide wrapped around eight histone proteins, forming a disc 11 nanometres across and 5.5 nanometres thick](files/dna-nucleosome.svg)

*One nucleosome, drawn to scale. The 11 nm is the width of the whole disc, including the DNA on both sides of the histones.*

A short stretch of DNA leads from each nucleosome to the next, like the thread between beads on a string, and the chain of nucleosomes is folded further. DNA with its packaging proteins is called **chromatin**.

![DNA drawn at five scales: double helix, nucleosomes, folded chromatin, chromosomes in the nucleus and a condensed X-shaped chromosome](files/dna-packaging.svg)

*DNA at increasing scales. Only seven of the 46 chromosomes are drawn in the nucleus. Not to scale.*

Between cell divisions the chromosomes are long and loosely folded, and each stays mostly in its own region of the nucleus. The short, thick bodies seen in most pictures of chromosomes exist only around the time a cell divides.

Packaging also affects which genes are used. DNA wound tightly in nucleosomes is harder for transcription factors to reach, and cells can loosen or tighten particular regions. Knowing the sequence is therefore not enough to predict which genes are transcribed.

![Sizes on a scale where each step is ten times the last, from a base pair at 0.34 nanometres to all the DNA of a cell at 2 metres](files/dna-sizes.svg)

*Approximate sizes. Each mark on the scale is ten times the one above it. The pictures themselves are not to scale.*

## Replication

When a cell divides, each of the two new cells needs the whole genome, so all the DNA has to be copied first. This is **replication**. The two strands are separated, and a new partner is built on each of them by base pairing. The result is two double-stranded molecules with the same sequence, each with one old strand and one new one.

Copying starts at many places along a chromosome, called origins, and moves away from each origin in both directions. Suppose a chromosome has $L$ base pairs and $n$ evenly spaced origins, and that copying moves at a speed $v$. Each origin has two points of copying, one in each direction, so there are $2n$ of them sharing the work:

$$
t = \frac{L}{2 n v}
$$

In human cells $v$ is about 50 base pairs per second. From a single origin, chromosome 1 with its 249 million base pairs would take 29 days. Cells copy the whole genome in about 8 hours, a period called the **S phase**, so chromosome 1 needs at least 86 origins. The real number is much higher, partly because the origins do not all start at the same time.

### Chromosomes during cell division

After replication, the two copies of a chromosome stay attached to each other at a region called the **centromere**. While they are attached they are called **sister chromatids**, and together they still count as one chromosome. When the cell is about to divide, the chromatids condense into short, thick bodies. Their arms can move apart while the centromere holds them together, and the chromosome then looks like an X. In the division of the nucleus, called **mitosis**, the sister chromatids are pulled apart, and one goes to each new cell.

![One chromosome, the same chromosome with two sister chromatids joined at the centromere, its X shape during cell division, and one chromosome in each of two cells](files/dna-replication.svg)

*One chromosome before replication, after replication, during cell division and after it. It is drawn condensed throughout so that it can be seen. The cells contain the other 45 chromosomes too.*

Each chromatid is one long side of the X, running through the centromere, and not one of its four arms. The shape has nothing to do with the X chromosome, and any chromosome can have it. Sister chromatids are also not the same thing as the copies from the mother and the father. Sister chromatids are made by copying one molecule and are normally identical.

The numbers for a human cell are:

| Stage | Chromosomes | DNA molecules |
| --- | :-: | :-: |
| Before replication | 46 | 46 |
| After replication | 46 | 92 |
| Each cell after division | 46 | 46 |

## Transcription

Replication copies the whole genome once. **Transcription** copies one gene into RNA, and can do so again and again. For protein-coding genes the work is done by an enzyme called **RNA polymerase II**.

The polymerase binds at the promoter, separates the two DNA strands over a short stretch, and moves along the gene. It reads only one of the two strands, the **template strand**. For each base it passes, it takes a loose RNA building block with the matching base from its surroundings and adds it to the end of the growing RNA. These building blocks are nucleotides with three phosphates, called ribonucleoside triphosphates. Opposite an A in the DNA it adds a U. The DNA closes again behind it and is not changed.

The polymerase reads the template from its 3′ end towards its 5′ end, and the RNA is built from its 5′ end to its 3′ end. For a made-up gene of nine bases:

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of the made-up gene.*

The RNA is complementary to the template strand, so it has the same sequence as the other strand, with U in place of T. That is why the other strand is called the **coding strand**, although it is not the one that is read.

If the polymerase read the other strand instead, it would have to move in the opposite direction, and the RNA would be `UUAAGCCAU`. This is a different sequence, and in this case it has no start codon.

![The upper strand of the made-up gene used as the template. RNA polymerase moves from right to left and the RNA reads UUAAGCCAU from its 5 prime end](files/dna-other-strand.svg)

*The same gene with the other strand as the template.*

The cell does not pick a strand at random. The promoter determines where the polymerase starts and which way it faces, and so which strand is the template. Different genes on the same chromosome can have their templates on different strands.

```python
def transcribe(template):  # written 5' to 3'
    return reverse_complement(template).replace("T", "U")

transcribe("TTAAGCCAT")    # AUGGCUUAA

pre_mrna = transcribe(plus)
len(pre_mrna)              # 1608
```

HBB is on the minus strand, so the plus strand is its template and goes into the function directly.

The time to transcribe a gene is its length divided by the speed of the polymerase. For dystrophin the speed was measured at about 2,400 bases per minute. At that speed HBB takes 40 seconds and a gene of median length takes 9 minutes. The 2.09 million bases of the dystrophin gene take more than 14 hours.

## RNA processing

In human cells the RNA is not ready to use when it comes off the DNA. The first copy of a protein-coding gene is called **pre-mRNA**, and three changes turn it into messenger RNA. Much of this happens while the rest of the gene is still being transcribed.

- A modified G, called the **cap**, is added to the 5′ end.
- The introns are cut out and the exons are joined, which is called **splicing**. This is done by the **spliceosome**, a large complex of RNA and proteins.
- The 3′ end is cut, and a tail of about 200 A bases, the **poly-A tail**, is added.

The cap and the tail protect the RNA from being broken down and help it to be translated.

![DNA with three exons and two introns is transcribed by RNA polymerase II into pre-mRNA. The spliceosome removes the introns, and the mature mRNA with a 5 prime cap and a poly-A tail leaves through a nuclear pore complex into the cytoplasm](files/dna-splicing.svg)

*From DNA to a finished mRNA, for a gene with three exons.*

In code, splicing keeps some intervals of the string and joins them. For HBB:

```python
exons = [(0, 142), (272, 495), (1345, 1608)]
mrna = "".join(pre_mrna[a:b] for a, b in exons)
len(mrna)  # 628
```

The poly-A tail is not part of the gene, so it is missing from `mrna`.

Splicing changes only the RNA. The gene in the DNA keeps all of its 1,608 base pairs, introns included, and can be transcribed again.

### Recognizing introns

Introns are not fixed separators, like the special tokens that mark the beginning and end of a sentence in a language model. They are stretches of sequence, as exons are, and they differ in length and in content from one to the next. No fixed word marks where an intron begins or ends. The spliceosome recognizes them by several short signals together:

![An intron in RNA begins with GU, contains a branch point A followed by a stretch rich in U and C, and ends with AG](files/dna-intron-signals.svg)

*The signals in a typical human intron. The distances are not to scale.*

Most human introns begin with GU and end with AG. Somewhat before the end is an A called the **branch point**, to which the front end of the intron is joined while it is being cut out. Between the branch point and the final AG there is usually a stretch made up mostly of U and C. In the two introns of HBB, 16 and 17 of the 20 bases just before the final AG are U or C.

GU and AG alone would be useless as markers, because they are everywhere:

```python
starts = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "GU"]
ends = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "AG"]

len(starts), len(ends)                              # (87, 81)
sum(e - s >= 60 for s in starts for e in ends)      # 3114
```

Counting only pairs that are at least 60 bases apart, there are 3,114 ways to choose a GU and a later AG in this one RNA, and two of them are the real introns. The other signals, the bases around them and proteins that bind to the exons narrow the choice down. The signals also vary from one intron to the next, so finding introns is closer to recognizing a statistical pattern than to searching for a word.

### Differences between exons and introns

Exons and introns also differ on average, which a program can use to tell them apart. The clearest difference is length:

![Histograms on a logarithmic scale of the lengths of human exons and introns. Exons cluster around a median of 133 bases, introns are spread widely around a median of 1,554](files/dna-exon-intron-lengths.svg)

*Lengths of the 201,090 exons and 182,028 introns in the same set of 19,062 genes. The heights show the share of exons or introns in each interval.*

Nearly 80% of exons are between 50 and 250 bases long. Introns are spread from under a hundred bases to more than a million, and 61% are longer than 1,000. A typical gene is therefore mostly intron. If a gene had five exons of 200 bases and four introns of 5,000, its first RNA copy would have 21,000 bases and its mRNA, before the tail is added, only 1,000.

The composition differs too. In HBB, 51% of the bases in the exons are G or C, but only 33% of those in the introns. Coding sequence also has a pattern that repeats every three bases, because it is read in groups of three and some of these groups are used more often than others. Introns do not have this pattern.

None of these differences is reliable for a single stretch of sequence, since the two groups overlap. Saying whether a given stretch looks more like an exon or an intron is also the easier problem. Finding the exact base where one ends and the other begins is harder, and an error of a single base there can ruin the protein, as the section on codons shows.

### Alternative splicing and exceptions

Many genes can be spliced in more than one way. An exon may be included in one mRNA and left out of another, so one gene can give several different proteins. There are exceptions in the other direction too. About 5% of the genes in the set above have no introns, and some RNAs never become mRNA because the RNA itself is the product.

The finished mRNA leaves the nucleus through a **nuclear pore**, a channel in the membrane around the nucleus. From here on everything happens outside the nucleus.

## Codons

An mRNA is written with 4 letters and a protein with 20. If each letter stood for one amino acid, only 4 amino acids could be used. Pairs of letters give $4^2 = 16$ combinations, which is still not enough. Groups of three give $4^3 = 64$, which is more than enough. The same comparison can be made in bits. Choosing among 20 amino acids and a stop signal takes $\log_2 21 \approx 4.4$ bits, and three letters can hold up to 6.

Cells use groups of three, called **codons**. Of the 64 codons, 61 stand for amino acids and three, UAA, UAG and UGA, mean stop. Because there are more codons than amino acids, most amino acids have several. Alanine, for example, has GCU, GCC, GCA and GCG. The table that gives the amino acid for each codon is the **genetic code**, and it is nearly the same in all living things.

In the code below, each amino acid is written as one letter, as is usual in protein sequences. `M` is methionine, for example, and `A` is alanine:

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

### Reading frames

An mRNA has no spaces or commas between codons, so the result depends on where the reading starts. There are three possible starting points, called **reading frames**, and they give completely different proteins.

![The sequence AUGGCUUAA read in threes from its first, second and third base, giving Met-Ala-Stop, Trp-Leu and Gly-Leu](files/dna-frames.svg)

*The three reading frames of the made-up sequence. Faded bases are not part of a complete codon.*

The **start codon**, AUG, solves this. The ribosome usually attaches near the cap and moves along the untranslated region until it meets an AUG. Translation starts there, and this fixes how all the following letters are divided into groups. AUG also stands for methionine, so new proteins start with methionine.

The reading frame explains why some mutations do more harm than others. Changing one letter affects one codon at most, and sometimes the new codon even stands for the same amino acid. Inserting or deleting one letter shifts the frame and changes every codon after it:

| RNA | Change | Protein |
| --- | --- | --- |
| `AUGGCUUAA` | None | Met-Ala |
| `AUGGCCUAA` | U to C | Met-Ala |
| `AUGGAUUAA` | C to A | Met-Asp |
| `AUGGCUUCA` | A to C in the stop codon | Met-Ala-Ser, and no stop |
| `AUGAGCUUAA` | A inserted after AUG | Met-Ser-Leu, and no stop |

### The protein from HBB

For HBB, the first AUG comes after the 50 untranslated bases, and the function returns the 147 amino acids of beta-globin:

```python
mrna.find("AUG")     # 50
protein = translate(mrna)
len(protein)         # 147
protein[:10]         # MVHLTPEEKS
```

The numbers can be checked against each other. A protein of 147 amino acids needs $3 \times 147 = 441$ bases, plus 3 for the stop codon, which gives the 444 bases of coding sequence. The mRNA has 628 because it also contains the untranslated regions. In the same way, a protein of 900 amino acids needs 2,700 bases plus 3 for the stop codon, and its mRNA is longer still.

Small mistakes in the earlier steps give a wrong protein, and again no error message:

```python
translate(pre_mrna)  # introns left in: 61 long
off = [(0, 142), (273, 495), (1345, 1608)]
bad = "".join(pre_mrna[a:b] for a, b in off)
translate(bad)       # one base off: 60 long
```

A change of a single letter in the DNA can have serious effects. In sickle cell disease, one A in HBB is replaced by T. The codon GAG becomes GUG, and beta-globin has valine (V) in place of one glutamic acid (E):

```python
sickle = mrna[:69] + "U" + mrna[70:]
translate(sickle)[:10]  # MVHLTPVEKS
```

The code also shows why the DNA sequence cannot be worked out from the protein. Since most amino acids have several codons, many different sequences give the same protein. Multiplying the number of codons for each of the 147 amino acids, and by three for the stop codons, gives about $10^{74}$ sequences that all code for beta-globin.

## Translation

In the program, the genetic code is a table in memory. In a cell there is no such table, and an amino acid cannot recognize a codon by itself. The connection is made by a small RNA molecule called **transfer RNA** (tRNA). One end of it has three bases, the **anticodon**, that pair with a codon. The other end carries the amino acid that belongs to that codon.

The mRNA is read by a **ribosome**, a large machine made of proteins and its own kind of RNA, ribosomal RNA. It works in a cycle:

1. The ribosome starts at the start codon, with a tRNA that carries methionine.
2. A tRNA whose anticodon pairs with the next codon binds next to it.
3. The ribosome joins the growing chain to the new amino acid with a **peptide bond**, and moves on by one codon towards the 3′ end.
4. Steps 2 and 3 repeat until a stop codon is reached. No tRNA pairs with it. A protein called a release factor binds instead, and the finished chain is let go.

![A ribosome holds two tRNAs whose anticodons pair with the codons AUG and GCU, joining methionine to alanine before the stop codon UAA](files/dna-translation.svg)

*Translation of the made-up sequence. The anticodons are written from 3′ to 5′, so that they line up with the codons.*

The next drawing shows the same events in order of time, from top to bottom. Each vertical line is one of the molecules involved, and each arrow shows what one of them passes to or does to another. A **charged** tRNA is one that carries its amino acid.

![Sequence diagram of translation with the participants mRNA, ribosome, charged tRNA and release factor, for the mRNA AUG GCU UAA](files/dna-translation-sequence.svg)

*Sequence diagram of the translation of the made-up mRNA, AUG GCU UAA.*

The ribosome checks whether the anticodon fits the codon, but not whether the tRNA carries the right amino acid. That is decided earlier, by enzymes called **aminoacyl-tRNA synthetases**. They recognize both an amino acid and the tRNAs that belong to it, and join them, using energy from ATP. These enzymes are what the table in the program stands for. If one of them makes a mistake that is not corrected, the ribosome builds the wrong amino acid into the protein.

One mRNA is normally translated many times, often by several ribosomes at once, one behind the other.

### Speed and mistakes

A ribosome in a human cell adds about 2 amino acids per second. It makes about one mistake in every 10,000 amino acids. If $e$ is the chance of a mistake at each position, the chance that all $n$ positions of a protein are right is

$$
P = (1 - e)^n
$$

| Protein | Amino acids | Time for one ribosome | Chance of no mistakes |
| --- | --: | --: | --: |
| Beta-globin | 147 | 74 seconds | 99% |
| Dystrophin | 3,685 | 31 minutes | 69% |
| Titin | 35,991 | 5 hours | 3% |

Most single mistakes do little harm. The table shows why the error rate still has to be low. If it were one in 1,000, only 1 in 40 dystrophin molecules would be free of mistakes.

### The source of the amino acids

The mRNA determines the order of the amino acids but does not supply them. They are already in the cell when translation starts, and they come from three places. Proteins in food are broken down in the stomach and small intestine into amino acids and small peptides, which are chains of a few amino acids. The amino acids pass into the blood and are brought into cells by transport proteins in the cell membrane. (Human cells have a membrane but no cell wall, which plant cells do have.) The cell also breaks down its own old proteins and uses their amino acids again. And it can make some amino acids from other molecules. Humans cannot make nine of the 20 in sufficient amounts, and these essential amino acids have to come from food. That is why we need protein in the diet even though our cells make their own proteins. The protein we eat is not used as it is. It supplies the parts.

![Dietary protein is digested, its amino acids pass from the blood through membrane transporters into the free amino acid pool in the cytosol, which protein recycling and metabolism also supply. Synthetases charge tRNA, and the ribosome joins the amino acids in the order given by mRNA from the nucleus](files/dna-amino-acid-supply.svg)

*Where the amino acids come from, and where they meet the mRNA.*

### Folding and finishing

The chain that leaves the ribosome is not yet a working protein. It folds into a particular shape, starting while it is still being made, sometimes with the help of other proteins called chaperones. Many proteins are then cut, modified chemically, or combined with other chains. In beta-globin the first methionine is removed, which leaves 146 amino acids, and two beta-globin chains combine with two alpha-globin chains to make hemoglobin.

Proteins that will leave the cell take a different route. Antibodies are an example. Their chains are made by ribosomes on the surface of the endoplasmic reticulum, a system of membranes in the cell, and pass into it as they grow. There they are folded and assembled from four chains and processed on their way out of the cell. This route is called the secretory pathway.

## From a signal to a protein

The steps above fit together as follows when a cell responds to a signal, such as a hormone in the blood.

![A cell with its nucleus. An external chemical signal reaches the nucleus, where polymerase transcribes DNA into pre-mRNA with exons and introns, and RNA processing gives mature mRNA. The mRNA leaves through a nuclear pore into the cytoplasm, where a ribosome on the mRNA joins amino acids into a chain that is folded and processed further](files/dna-cell-places.svg)

*Where the steps happen in a human cell. The three exons keep their colors after processing. The colors of the amino acids are not related to them. The dashed arrow leaves out the steps between the signal and the gene.*

The next drawing adds the steps left out above: how the signal reaches the gene, and how amino acids get from the blood to the ribosome.

![A signal acts through a receptor and regulatory proteins on a gene in the nucleus. RNA polymerase II makes pre-mRNA, which becomes mature mRNA and leaves through a nuclear pore complex. Amino acids from the blood enter through transport proteins, join the free pool in the cytoplasm and are loaded onto tRNAs. The ribosome makes a polypeptide chain, which becomes a folded and processed protein](files/dna-cell-overview.svg)

*The steps in a human cell. The signal can come from outside or inside the cell.*

The next drawing shows the same steps in order of time. Three of its terms are new: nascent pre-mRNA is RNA that is still being made, polyadenylation is the addition of the poly-A tail, and a polypeptide is a chain of amino acids.

![Sequence diagram from a cell signal to a functional protein, with eight participants: cell signal or receptor, transcription factors, nuclear DNA and promoter, RNA polymerase II, RNA processing machinery, nuclear pore, cytoplasmic ribosome and charged tRNA](files/dna-signal-sequence-wide.svg)

*Sequence diagram from a signal to a protein. Time runs from top to bottom.*

1. The signal is detected, often by a receptor protein in the cell membrane. This sets off a series of reactions that change the activity of certain transcription factors.
2. The transcription factors bind to the promoter and enhancers of a gene and help RNA polymerase II to start there.
3. The polymerase makes pre-mRNA, which is capped, spliced and given its tail.
4. The finished mRNA leaves the nucleus through a nuclear pore.
5. Ribosomes translate it, using tRNAs that have been loaded with amino acids.
6. The chain folds, and may be modified, and becomes a working protein.

Each step has its own machinery and its own place in the cell:

| Step | Carried out by | Place |
| --- | --- | --- |
| Regulation of the gene | Transcription factors and other regulatory proteins | Nucleus |
| Transcription | RNA polymerase II | Nucleus |
| RNA processing | Spliceosome and other enzymes | Nucleus |
| Export | Nuclear pores and export factors | Membrane around the nucleus |
| Loading of tRNA | Aminoacyl-tRNA synthetases | Cytosol, the fluid outside the nucleus |
| Translation | Ribosomes, tRNA and other factors | Cytosol, or surface of the endoplasmic reticulum |
| Folding and finishing | Chaperones and enzymes | Depends on the protein |

No single part of the cell is in charge of all this. A ribosome does not choose which gene is used. It translates the mRNAs that reach it. When blood sugar rises, for example, certain cells in the pancreas transcribe the insulin gene more often, and their ribosomes make more insulin because there is more insulin mRNA. Cells also regulate how often each mRNA is translated. Which mRNAs exist depends on the transcription factors, and these are proteins too, made from genes of their own. Not every gene waits for a signal, either. Many are transcribed all the time because every cell needs their products.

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

Two things follow from these formulas. The first is that only the ratio $k_m / \gamma_m$ matters for the number of mRNA molecules. A gene that is transcribed twice as fast and one whose mRNA lasts twice as long end up with the same $m$, so counting mRNA cannot tell them apart. The second is that the amount of mRNA alone does not tell us the amount of protein, because $p$ also depends on $k_p$ and $\gamma_p$, which differ from gene to gene.

The model assumes that the rates are constant. In real cells many genes are transcribed in bursts, and small numbers of mRNA vary a lot from cell to cell.

## Exceptions and limits

Information does not only pass from DNA to RNA. Some viruses, such as HIV, carry an enzyme called reverse transcriptase that copies RNA into DNA, and others copy RNA into RNA. Neither breaks the central dogma. Crick's claim was about protein: once sequence information is in a protein, it cannot get out again into DNA, RNA or another protein.

Not every cell has exactly the same DNA. The B cells of the immune system are the best-known exception. While a B cell develops, it cuts pieces out of its antibody genes and joins the remaining ones in a new combination. Unlike splicing, this changes the DNA itself, and it is permanent. Each B cell ends up with its own version of these genes, which is how the body can make a huge variety of antibodies from a limited number of gene segments.

The Python code is simpler than a cell in several ways. Ribosomes do not always start at the first AUG. Mitochondria transcribe and translate their own DNA with their own machinery, and they use a slightly different table, in which UGA stands for tryptophan and not for stop. Sequence databases usually write mRNA with T instead of U, and then `translate` finds no AUG and returns an empty string.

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
