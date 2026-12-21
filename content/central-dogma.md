---
title: "How Cells Read the Genome"
date: 2023-05-16
---

Most of the work in a living cell is done by proteins. Some of them speed up chemical reactions, some carry signals, and some hold the cell in shape. Every protein is a chain of smaller molecules called amino acids. There are 20 kinds of amino acid, and a protein is defined by which ones it contains and in what order they are joined. The order matters because it largely determines how the chain folds up, and the folded shape determines what the protein can do.

A human cell can make many thousands of different proteins, so it needs a record of many thousands of different orders. It also needs to pass that record on when it divides. The record is DNA, a very long molecule built from four kinds of unit. Because there are only four kinds, a DNA molecule can be written down as a string of four letters: A, C, G and T. The human version of the string has about 3.1 billion letters. At two bits per letter it would fill about 770 MB. Almost every cell in the body holds the whole string, and most cells hold two versions of it, one inherited from each parent.

DNA contains no amino acids, so a cell cannot make a protein by cutting out a piece of DNA. Certain stretches of the DNA, called genes, describe proteins. They spell out in their letters which amino acid comes first, which comes second, and so on. To use the description, the cell has to read it, and the reading takes several steps. The cell first copies the gene into a related molecule called RNA. It then cuts some parts out of that copy and joins the rest. What remains is called messenger RNA. It leaves the nucleus, the compartment in which the DNA is kept, and a molecular machine reads it three letters at a time. Each group of three letters stands for one amino acid or for the end of the chain. This last step is a lookup in a table with 64 entries, because there are 64 ways to choose three letters from four.

Each of these steps takes one string and produces another, so each can be described as an operation on strings. Copying the DNA itself, which happens before a cell divides, is included as well:

| Step | Input | Operation | Output |
| --- | --- | --- | --- |
| Replication | DNA | Build the complement of each strand | Two copies of the DNA |
| Transcription | A gene, one interval of the DNA | Copy, with U in place of T | RNA |
| Splicing | RNA | Delete some intervals, join the rest | Messenger RNA |
| Translation | Part of the messenger RNA | Look up each group of three | Protein |

The table shows sequence information passing from DNA to RNA and from RNA to protein. No process is known that goes the other way out of protein, by reading the order of the amino acids and writing it back into RNA or DNA. Francis Crick called this the **central dogma** of molecular biology.

Each of these operations takes only a few lines of Python. A cell has no program and no processor, and its operations are carried out by molecules that bump into one another and stick when their shapes fit. That DNA can be copied and read in this way at all is due to the shape of the units it is made of.

## Nucleotides

A molecule that stores text has to meet two requirements. It needs parts that differ from one another, to act as letters. It also has to allow any letter to follow any other, since otherwise some texts could not be written. DNA meets both by building every unit from a part that is always the same and a part that varies.

The units are called **nucleotides**. Each one consists of a phosphate, a sugar called deoxyribose, and a base. The phosphate and the sugar are the same in every nucleotide, and they are the parts that link the units into a chain. The base varies. It can be adenine (A), thymine (T), guanine (G) or cytosine (C), and these are the four letters. Since the links are made only by the parts that never change, the chain can be continued with any base at any position.

![Structure of a DNA nucleotide: a phosphate bonded through oxygen to the 5 prime carbon of deoxyribose, and adenine on the 1 prime carbon](files/dna-nucleotide.svg)

*A DNA nucleotide with the base adenine. Unlabeled corners are carbon atoms, and most hydrogen atoms are left out.*

The drawing shows how the parts are connected. The sugar has five carbon atoms, numbered 1′ to 5′. The mark is read "prime". The atoms of the base are numbered too, and the prime shows that a number refers to the sugar and not to the base. Four of the carbons form a ring together with an oxygen atom, while the fifth, 5′, sticks out of the ring.

Three of the five carbons matter for what follows. The 1′ carbon holds the base. The 5′ carbon holds the phosphate. The 3′ carbon holds an OH group, an oxygen atom with a hydrogen atom attached, and this is the place where the next nucleotide can be added.

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases. A and G have two rings, the others have one. The line at the bottom of each is the bond to the 1′ carbon of the sugar.*

To make a chain, the phosphate on the 5′ carbon of one nucleotide is bonded to the oxygen on the 3′ carbon of the one before it. The two sugars are then connected through the phosphate, and this connection is called a **phosphodiester bond**. Repeating the step many times gives a long **backbone** in which sugars and phosphates alternate, with one base sticking out from each sugar. The backbone looks the same along its whole length. Two pieces of DNA of equal length can therefore differ only in the order of their bases, and that order is called the **sequence**.

The way the units are linked has a consequence that will come up in almost every later section. Each link runs from a 3′ carbon to a 5′ carbon, always the same way round, so the two ends of a chain are different. At one end there is a 5′ carbon with no nucleotide before it. At the other end there is a 3′ carbon with no nucleotide after it. They are called the **5′ end** and the **3′ end**, and they give the chain a direction, much as a line of English has a direction. By convention, sequences are written from the 5′ end to the 3′ end. `ATG` and `GTA` are therefore different molecules, in the same way that "was" and "saw" are different words.

RNA is a chain of the same design with two chemical differences. Its sugar is ribose, which has an OH group on the 2′ carbon where deoxyribose has only a hydrogen atom. The extra group makes RNA easier to break, which suits a temporary copy better than a permanent record. The second difference is that RNA has the base uracil (U) where DNA has thymine. The two bases are nearly the same. Thymine has one additional small group of atoms, the H₃C in the drawing, on a side that is not involved in pairing with other bases. U can therefore play the same part in RNA that T plays in DNA.

### Bits and nanometers

Since DNA is both a text and an object, a stretch of it has an amount of information and also a physical length. Both follow from the number of letters.

To specify one letter out of four takes $\log_2 4 = 2$ bits, for example 00, 01, 10 and 11. A sequence of $n$ letters can therefore hold at most $2n$ bits. It holds less if parts of it are predictable from other parts, and real genomes do contain many repeats, which a compression program could exploit.

For the length, a unit of suitable size is the nanometer (nm), which is a billionth of a meter or a millionth of a millimeter. A single nucleotide is roughly 1 nm across. In the double helix described in the next section, the bases lie flat on top of one another, and each one adds 0.34 nm to the length. Together:

$$
\text{information} \le 2n \text{ bits}, \qquad \text{length} = 0.34\, n \text{ nm}
$$

One millimeter of DNA is thus about 2.9 million letters and holds up to 735 kB. The second formula also works in reverse. Given the length of a stretched-out piece of DNA, dividing by 0.34 nm gives the number of its letters.

## Base pairs

A single chain is enough to hold a sequence, but it gives the cell no way to copy it. DNA in cells normally consists of two chains, called **strands**, and the relation between the two is what makes copying possible.

The strands are wound around each other in a **double helix**, with the backbones on the outside and the bases pointing inwards. There, each base on one strand meets a base on the other. Only two combinations fit well: A with T, and G with C.

Two properties of the bases explain why. The first is width. A and G have two rings and are wide, while C and T have one ring and are narrow. If two wide bases met, they would not fit between the backbones, and two narrow ones would leave a gap. One wide base and one narrow base always give the same total width, so the helix can keep a constant diameter whatever its sequence.

Width alone would also allow A with C, or G with T. These are excluded by the second property. Along the edge of each base there are atoms that can form **hydrogen bonds**, weak attractions between a hydrogen atom on one molecule and an oxygen or nitrogen atom on another. The bond forms only if the hydrogen on one side lies opposite a suitable atom on the other side. The edges of A and T match in this way at two places, and those of G and C at three. In the other combinations the atoms do not line up.

![On the left a double helix 2 nanometres wide. On the right four base pairs drawn flat, with sugar and phosphate backbones running in opposite directions, two hydrogen bonds between A and T and three between G and C](files/dna-strands.svg)

*Left: the double helix. Right: four base pairs drawn flat, with phosphates (P), sugars (pentagons) and hydrogen bonds (dashed). The arrows point from 5′ to 3′.*

Two strands joined by these rules are called **complementary**. Wherever one has A the other has T, and wherever one has G the other has C. As the drawing shows, they are different sequences. If they were identical copies, A would have to face A along the whole molecule.

The strands also run in opposite directions, so the 5′ end of one lies beside the 3′ end of the other. Written as text, the four pairs in the drawing look like this:

```text
5′ A T G C 3′
   | | | |
3′ T A C G 5′
```

Each letter lies exactly opposite its partner, with no shift between the strands. The upper strand is already written from 5′ to 3′ and reads `ATGC`. The lower strand is written here from 3′ to 5′, so to follow the convention it has to be read from the right, which gives `GCAT`.

This procedure works for any sequence, and its result is called the **reverse complement**. Every letter is replaced by its partner because the strands are complementary, and the order is reversed because they run in opposite directions:

```python
def reverse_complement(dna):
    swap = str.maketrans("ACGT", "TGCA")
    return dna.translate(swap)[::-1]

reverse_complement("ATGC")  # GCAT
```

Leaving out the reversal is a common mistake. It gives `TACG`, which has the correct partners but describes a molecule with its ends exchanged.

Since either strand can be computed from the other, a data file needs to store only one of them. Four base pairs contain eight nucleotides, but four letters describe them completely. This is why lengths of DNA are given in base pairs, and why "3.1 billion base pairs" and "3.1 billion letters" mean the same thing.

In the cell, where nothing is computed, the second strand has two uses. If one strand is damaged, the other still shows which letters belong there, so the damage can be repaired. And if the two strands are separated, each can serve as a **template**. Loose nucleotides pair with its bases, A with T and G with C, and when they are linked together they form a new strand whose sequence is fixed by the old one. Copying DNA works like this, and so does making RNA from it.

For that to be practical, it must be possible to separate the strands without breaking them, and the bonds in DNA have the right strengths. The links along a backbone are covalent bonds, in which atoms share electrons. They are far stronger than the hydrogen bonds between the strands, so the strands can be pulled apart while each stays whole. A single hydrogen bond is easily broken, but a long helix has millions of them. It is held together as well by the attraction between neighboring base pairs, which are stacked like coins. A long double helix is therefore stable as a whole, and can still be opened locally.

The helix is 2 nm wide and makes one full turn about every 10.5 base pairs, or 3.6 nm.

## Genes

So far a DNA molecule is one long text without any divisions. To make one particular protein, the cell needs only a small part of it. A **gene** is a stretch of DNA that the cell copies into RNA in order to make something from it. In most of the genes discussed here, the product is a protein. In others it is the RNA itself.

The simplest design one could imagine for the gene of a protein would be a stretch that contains the code for its amino acids and nothing else. Real genes contain more, for reasons that come from how they are used. Something has to show where the copying should begin. The machine that reads the RNA needs some RNA in front of the code to attach to. And in most human genes, the code is interrupted by long stretches that do not belong to it and are removed from the RNA later.

It helps to look at a real example. HBB is the gene for beta-globin, one of the proteins that make up hemoglobin, which carries oxygen in the blood. It is short enough to draw with all its parts to scale. In the drawing, the DNA is at the top, the messenger RNA made from it is in the middle, and the protein is at the bottom.

![The beta-globin gene drawn to scale: a promoter, three exons with coding and untranslated parts, and two introns, with the messenger RNA and the protein below it](files/dna-gene-structure.svg)

*The beta-globin gene, to scale, with its messenger RNA drawn larger. The circles stand for the chain of amino acids and are not counted out. The numbers are explained in the second table.*

Reading the drawing from the left, the first part is the **promoter**. Proteins that start the copying bind to it, and the copying begins just after it, at the arrow. The promoter itself is not copied, so it never appears in the RNA.

From the arrow on, everything is copied into RNA, all 1,608 bases. Making this copy is called **transcription**. The copy contains two kinds of stretch in alternation, **exons** and **introns**. The introns, here 130 and 850 bases long, are cut out of the RNA and discarded. The three exons are joined, and the result is the messenger RNA, or **mRNA**, which has 628 bases.

The mRNA still contains more than the code for the protein. The first 50 bases of exon 1 and the last 134 bases of exon 3 are present in the mRNA and are never converted into amino acids. They are called the **untranslated regions**, because converting the mRNA into protein is called **translation**. The **coding sequence** lies between them. In the gene it is in three pieces, namely the last 92 bases of exon 1, all 223 bases of exon 2 and the first 129 bases of exon 3.

Introns and untranslated regions are often mixed up, since neither ends up in the protein. Introns are removed from the RNA before it is used. Untranslated regions stay in the RNA and do something there. They affect how long the mRNA lasts and how often it is translated.

| Region of HBB | Base pairs | In the mRNA | In the protein |
| --- | --: | --- | --- |
| Untranslated, before the code | 50 | Yes | No |
| Coding sequence | 444 | Yes | Yes |
| Introns | 980 | No | No |
| Untranslated, after the code | 134 | Yes | No |
| Whole gene | 1,608 | 628 bases | 147 amino acids |

The three coding pieces add up to 444 bases. Since each amino acid takes three, that is 148 groups: 147 for the amino acids and one for the signal to stop. The first piece has 92 bases, which is not a multiple of three. Intron 1 therefore falls in the middle of a group, and that group is complete only after the intron has been cut out and the exons have been joined. The cell cannot translate each exon separately and join the results.

In this gene 72% of the bases are non-coding, but many of them have a function. Besides the untranslated regions, some introns contain sequences that regulate transcription, and because genes are divided into exons, the cell can join the exons of one gene in different combinations. Other regulatory sequences lie outside the gene. HBB depends on a group of them that is tens of thousands of base pairs away. There are also genes without any coding sequence, because the RNA is the product. An example is the RNA in ribosomes, the machines that carry out translation.

### Marks in the sequence

The colors in the drawing are not visible in the DNA, which is the same kind of molecule along its whole length. The boundaries between the regions have to be recognizable from the letters. Short sequences near them play this part, and the numbers in the drawing show where they are:

| No. | In HBB | Position | Marks |
| --- | --- | --: | --- |
| 1 | `CATAAAA` | −32 | Promoter (TATA box) |
| 2 | `ATG` | 51 | Start codon |
| 3 | `GT` | 143 and 496 | Start of an intron |
| 4 | `AG` | 271 and 1,344 | End of an intron |
| 5 | `TAA` | 1,472 | Stop codon |
| 6 | `AATAAA` | 1,582 | Site for the tail |

The positions count from the first transcribed base, so the promoter, which lies before it, has a negative position. The TATA box helps to place the start of transcription. The start codon and the stop codon mark the two ends of the coding sequence. Shortly after `AATAAA` the RNA is cut, and a tail is added to it.

None of these sequences is a sufficient mark by itself. `ATG` or `GT` turns up in many places where it has no such function, simply because it is short, and many genes have no TATA box at all. The cell uses the surrounding sequence and several signals together, as later sections describe for promoters and introns. For the same reason, people who annotate genomes do not rely on these sequences alone. They mainly sequence RNA taken from cells and find where in the genome it matches, which shows directly which parts were copied and which were removed.

## Genes in a computer

To work with a gene in a program, one needs to say where it is. Four values are enough: the chromosome, which is one of the long DNA molecules described below, a start position, an end position, and a strand.

The strand is needed because of the way sequences are stored. A gene can lie on either of the two strands, but a file contains only one, called the plus strand, since the other can be computed. If a gene lies on the other strand, the minus strand, the letters found in the file at its position are the reverse complement of the gene. They have to be converted before they make sense.

HBB is such a case. It is on the minus strand of chromosome 11. The code below downloads its interval from the reference genome GRCh38, also called hg38, which is a standard human sequence that others are compared with, and then takes the reverse complement:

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

Mistakes at this point are easy to miss. If the last step is forgotten, the program does not fail. It continues with a perfectly valid string of the right length that happens to be the wrong strand. Coordinates cause similar trouble. Some file formats number the first base of a chromosome 0 and others number it 1, and mixing them shifts everything by one letter. The address used above counts from 0. In both cases the error only shows up later, for example as a protein that is much too short.

## Lengths of genes

With its 1,608 base pairs, HBB is an unusually short gene. Human genes range from a few hundred base pairs to more than two million.

A range this large does not fit on an ordinary scale. If two million base pairs took up the whole width of this column, HBB would be less than a pixel wide. The drawing therefore uses a logarithmic scale, on which each step to the right multiplies the length by the same factor:

![Histograms on a logarithmic scale of the lengths of 19,062 human protein-coding genes, their messenger RNAs and their coding parts, with medians of 22,710, 2,953 and 1,302 bases](files/dna-gene-lengths.svg)

*Lengths of 19,062 human protein-coding genes, one version of each. Each bar is a range in which the longest is 1.8 times the shortest, and all three panels have the same vertical scale.*

| Part | 5% are shorter than | Median | Mean | 5% are longer than |
| --- | --: | --: | --: | --: |
| Whole gene | 1,707 | 22,710 | 59,806 | 232,613 |
| Messenger RNA | 777 | 2,953 | 3,708 | 9,147 |
| Coding part | 366 | 1,302 | 1,745 | 4,497 |

The three panels have very different widths. The coding parts are fairly similar to one another, most of them between about 400 and 4,500 bases, which corresponds to proteins of roughly 120 to 1,500 amino acids. The whole genes vary far more. The difference is almost entirely due to the introns, which can be very long. The median gene has 8 exons, and all exons together make up only 6% of the total length of the genes. A gene is therefore usually long because its introns are long, and its length says little about the size of its protein.

### The mean and the median

For whole genes, the mean length is more than twice the median. The median is the length that half of the genes exceed. The mean adds up all lengths and divides by the number of genes, so a single gene of two million base pairs counts as much as almost a hundred genes of median length. A few very long genes are enough to pull the mean far above the length of an ordinary gene.

The shape of the histogram makes it possible to say how far. On the logarithmic scale it is roughly a symmetric bell, which means that the logarithms of the lengths are close to a normal distribution. The lengths themselves are then said to be **log-normal**. Let $\mu$ be the mean of the logarithm $\ln x$, and $\sigma$ its standard deviation, which measures how wide the bell is. Then

$$
\text{median} = e^{\mu}, \qquad \text{mean} = e^{\mu + \sigma^2/2}
$$

The median comes from the center of the bell. The additional term $\sigma^2/2$ in the mean arises because the logarithmic scale treats both sides equally and the mean does not. A gene ten times longer than the median adds nine medians to the total, while a gene ten times shorter takes away less than one. The wider the bell, the more this imbalance matters. If all genes had the same length, $\sigma$ would be zero and the mean would equal the median.

For whole genes $\mu = 9.99$ and $\sigma = 1.47$, which gives a median of 22,000 and a mean of 64,000, close to the measured values of 22,710 and 59,806. An average gene length quoted without saying which average is meant can therefore be misleading by a factor of more than two.

Some examples from both ends of the range:

| Protein | Gene | Base pairs | Stretched out | mRNA bases | Amino acids |
| --- | --- | --: | --: | --: | --: |
| Insulin | INS | 1,431 | 0.49 µm | 465 | 110 |
| Beta-globin | HBB | 1,608 | 0.55 µm | 628 | 147 |
| CD3 delta | CD3D | 3,631 | 1.2 µm | 701 | 171 |
| Titin | TTN | 281,435 | 96 µm | 109,224 | 35,991 |
| Dystrophin | DMD | 2,092,328 | 0.71 mm | 13,992 | 3,685 |

CD3 delta is part of the receptor with which T cells of the immune system recognize their targets. Titin and dystrophin are muscle proteins. These last two also show how loosely the length of a gene and the size of its protein are connected. The dystrophin gene is more than seven times as long as the titin gene, but titin is the larger protein by a factor of almost ten.

HBB is shorter than about 95% of the genes. Many genes have several versions, and the figures here use the one chosen for each gene in MANE Select, a set agreed on by the two main annotation projects.

## The genome

The **genome** is all of the DNA of a cell. In human cells almost all of it is in the nucleus, which is enclosed by a membrane.

The 3.1 billion letters are not in one molecule. They are divided among separate ones, the **chromosomes**. A chromosome is one long double-stranded DNA molecule together with the proteins that package it. In a program, a genome is accordingly a list of separate strings of different lengths, and a gene is an interval in one of them.

Most human cells have 46 chromosomes. They received 23 from the mother and 23 from the father, and the two sets correspond to each other. Chromosome 1 from the mother and chromosome 1 from the father carry the same genes in the same order, and so on for the chromosomes numbered 1 to 22, which are called **autosomes**. The remaining pair are the sex chromosomes, usually XX or XY.

The 3.1 billion letters refer to one set of 23, which is called **haploid**. A cell with both sets is **diploid** and has about 6.3 billion base pairs, or 12.6 billion nucleotides, since each pair consists of two. The reference genome lists 24 different chromosomes, not 23, because it includes both X and Y, and a single set has only one of them. Mitochondria, the parts of the cell that supply most of its energy, have a small DNA molecule of their own, which is not included in these numbers.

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

Since the cell has two sets of chromosomes, it has two copies of every gene on the autosomes, one from each parent. Their sequences are nearly the same but can differ in places.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands. One base is different.*

DNA thus comes in twos in two different senses. The two strands belong to one molecule. They are complementary, they contain the same information, and knowing one means knowing the other. The two parental copies are separate molecules, each with two strands of its own. They are not complementary to each other, and they can contain different information, so knowing one does not tell us the other. A cell therefore has four strands for each autosomal gene, but only two versions of it.

Both copies are often used to make RNA, though not always equally, and sometimes one of them is switched off. If one copy has a harmful change, the other can often still supply a working protein. This is why many inherited diseases appear only in people who received a changed copy from both parents.

### Finding the genes

The protein-coding genes, introns included, cover about 37% of the genome. Their coding sequences add up to only 33 million bases, about 1%. The proteins that start transcription therefore have to find a small number of starting points in a very long text.

The most obvious way to mark a starting point is a particular short sequence. Whether that can work depends on how often the sequence turns up by chance. To estimate this, suppose that the genome were a random string of $N$ letters. At any one position, the chance that the first letter of a given pattern matches is $1/4$, the chance that the first two match is $1/4 \times 1/4$, and for a pattern of $k$ letters it is $1/4^k$. There are about $N$ positions at which the pattern could start, so on each strand it is expected to appear about

$$
\frac{N}{4^k}
$$

times. The three letters `ATG` would appear once in every 64 positions, or about 48 million times. A pattern of nine letters would still appear about 12,000 times on each strand. The number of chance matches falls below one only at $k = 17$, because both strands together offer 6.2 billion positions, and $4^{16}$ is less than that while $4^{17}$ is more.

The same result can be obtained by counting bits. To point to one position among 6.2 billion takes $\log_2 (6.2 \times 10^9) \approx 32.5$ bits. A letter supplies at most 2, so at least 17 letters are needed. The real genome is not random and contains many repeats, so even 17 letters may not be enough.

Most proteins that bind DNA recognize a much shorter sequence, so one of them alone cannot find a gene. Cells combine several. Proteins called **transcription factors** each recognize a short sequence of their own. They bind to the promoter at the start of a gene and to other regulatory sequences called **enhancers**, which can be far away along the DNA and still come close to the promoter when the DNA forms a loop. Usually several transcription factors have to be bound before transcription starts. Each contributes a few letters, and together they supply enough information to single out a place.

Requiring a combination has another effect. Different types of cell contain different transcription factors, so the combination needed for a particular gene may be complete in one cell type and incomplete in another. This is how a nerve cell and a liver cell can have nearly the same DNA and make different proteins.

## Packaging

The DNA of one haploid set, stretched out, would be about 1 m long, and both sets together about 2 m. All of it is inside a nucleus that is only 5–10 µm across, where a micrometer (µm) is a thousandth of a millimeter. The thread is several hundred thousand times longer than its container.

In spite of its length the DNA takes up little room, because it is so thin. A double helix is roughly a cylinder with a radius of 1 nm. Its volume is the area of the circle times the length, $\pi \times (1 \text{ nm})^2 \times 2 \text{ m}$, which is about 6 µm³. That is between 1% and 10% of the volume of a nucleus of this size.

Fitting it in is therefore possible, but keeping it in order is hard. A loose thread of this length would tangle, and the cell has to be able to reach particular genes, copy everything, and later separate the copies. The DNA therefore needs to be wound up in a way that can be undone locally.

The first level of winding uses proteins called **histones**. The phosphates in the backbone of DNA carry negative electric charges, and histones carry many positive ones, so the two attract each other whatever the sequence is. Eight histones form a core, and about 147 base pairs of DNA wrap 1.65 times around it. The core together with its DNA is called a **nucleosome**. It is a disc about 11 nm across and 5.5 nm thick, and it holds a piece of DNA that would be 50 nm long if it were straight.

![One nucleosome drawn to scale from the front and the side: DNA 2 nanometres wide wrapped around eight histone proteins, forming a disc 11 nanometres across and 5.5 nanometres thick](files/dna-nucleosome.svg)

*One nucleosome, drawn to scale. The 11 nm is the width of the whole disc, including the DNA on both sides of the histones.*

A short stretch of DNA leads from each nucleosome to the next, like the thread between beads on a string. On average there is a nucleosome about every 200 base pairs, which makes about 30 million of them in a cell with both sets of chromosomes. The chain of nucleosomes is folded further, and DNA with its packaging proteins is called **chromatin**.

![DNA drawn at five scales: double helix, nucleosomes, folded chromatin, chromosomes in the nucleus and a condensed X-shaped chromosome](files/dna-packaging.svg)

*DNA at increasing scales. Only seven of the 46 chromosomes are drawn in the nucleus. Not to scale.*

Most pictures of chromosomes show short, thick bodies, often in the shape of an X. Chromosomes look like that only around the time a cell divides. The rest of the time they are long and loosely folded, and each stays mostly in its own region of the nucleus.

Because the packaging covers the DNA, it also affects which genes are used. A transcription factor has difficulty reaching a sequence that is wound tightly in a nucleosome. Cells can loosen or tighten particular regions, and this gives them another way to turn genes on and off. A gene may be present and undamaged, and the cell may contain the right transcription factors, and still the gene is not transcribed because its promoter is packed away. For this reason the sequence alone is not enough to predict which genes are active.

The sizes that have come up so far cover a very wide range, from a single base pair to all the DNA of a cell:

![Sizes on a scale where each step is ten times the last, from a base pair at 0.34 nanometres to all the DNA of a cell at 2 metres](files/dna-sizes.svg)

*Approximate sizes. Each mark on the scale is ten times the one above it. The pictures themselves are not to scale.*

## Replication

When a cell divides, each of the two new cells needs a complete genome. Before the division, the cell therefore makes a second copy of all its DNA, a process called **replication**.

Before it begins, there is one double helix. Proteins open the helix and separate its strands, and each strand then acts as a template. An enzyme called DNA polymerase moves along it. (An enzyme is a protein that makes a particular chemical reaction go fast.) At each position the polymerase lets in only the nucleotide that pairs with the base on the template, and links it to the end of the new strand. Afterwards there are two double helices with the same sequence. Neither is entirely new, since each consists of one old strand and one new one.

### Speed

DNA polymerase works fast for a molecule, but chromosomes are so long that the time needed is a real constraint. In human cells, copying advances at about 50 base pairs per second. If it started at one end of chromosome 1, which has 249 million base pairs, and ran to the other, it would take 58 days. Starting in the middle and working in both directions would still take 29 days. Yet human cells copy their whole genome in about 8 hours, a period called the **S phase**.

The solution is to start in many places at once. The starting places are called **origins**, and copying moves away from each of them in both directions. Suppose a chromosome has $L$ base pairs and $n$ evenly spaced origins, and that copying advances at speed $v$. There are then $2n$ points at which copying goes on, two for each origin. Each has to cover a stretch of $L/2n$ base pairs, so the time needed is

$$
t = \frac{L}{2 n v}
$$

For chromosome 1 to be finished in 8 hours, $n$ has to be at least 87. The real number is much higher, partly because the origins do not all start at the same time. The formula also shows what does not matter. A long chromosome need not take longer than a short one, as long as it has more origins in proportion.

### Chromosomes during cell division

Replication leaves the cell with two copies of every chromosome, and the division has to give one of each to both new cells. If the copies drifted apart in the nucleus, the cell would have no way of telling which belong together. They stay attached to each other for this reason. The region where they are held together longest is called the **centromere**. As long as they are attached, the two copies are called **sister chromatids**, and together they still count as one chromosome.

When the cell is about to divide, the chromatids condense into short, thick bodies, which can be moved without tangling. Their arms can come apart while the centromere still holds them together, and the chromosome then looks like an X. In the division of the nucleus, called **mitosis**, the sister chromatids are pulled to opposite sides, and one goes to each new cell.

![One chromosome, the same chromosome with two sister chromatids joined at the centromere, its X shape during cell division, and one chromosome in each of two cells](files/dna-replication.svg)

*One chromosome before replication, after replication, during cell division and after it. It is drawn condensed throughout so that it can be seen. The cells contain the other 45 chromosomes too.*

Each chromatid is one long side of the X, running through the centromere from top to bottom, and contains a complete copy of the chromosome. The four arms are not four copies. The shape also has nothing to do with the X chromosome, since any chromosome can have it.

Sister chromatids are also different from the two parental copies described earlier. Sister chromatids are made by copying one molecule, so they are normally identical, and they exist only between replication and division. The chromosomes from the mother and the father were never copied from each other in this cell. They can differ, and both are present all the time.

Counting chromosomes and counting DNA molecules gives different results after replication, because two attached chromatids are two molecules but one chromosome:

| Stage | Chromosomes | DNA molecules |
| --- | :-: | :-: |
| Before replication | 46 | 46 |
| After replication | 46 | 92 |
| Each cell after division | 46 | 46 |

## Transcription

Replication copies everything once, and the copy is permanent. To make a protein, the cell needs only one gene, but it may need many copies of it, and only for a while. It makes these copies out of RNA, in a process called **transcription**.

The cell could in principle read the gene itself, but the RNA copy has advantages. In human cells the DNA stays in the nucleus while proteins are made outside it, so something has to carry the sequence from one place to the other. Copies also multiply the output. A cell has only two copies of most genes, but it can make many RNA molecules from each, and many protein molecules from every RNA. And since the RNA is broken down after a while, the cell can stop making a protein by no longer transcribing its gene.

For protein-coding genes the copying is done by an enzyme called **RNA polymerase II**. With the help of transcription factors it binds at the promoter and separates the two DNA strands over a short stretch. It then moves along the gene and reads one of the two strands, the **template strand**. At each base it takes a matching RNA nucleotide from the many that float around in the nucleus, and attaches it to the 3′ end of the growing RNA. Opposite a G it adds a C, opposite a C a G, opposite a T an A, and opposite an A a U, since RNA has U in place of T.

The loose nucleotides have three phosphates instead of one and are called ribonucleoside triphosphates. Two of the phosphates are split off when the nucleotide is added, and this releases the energy that drives the reaction.

As the polymerase moves on, the RNA comes away from the template and the DNA closes again behind it. Afterwards the gene is exactly as it was, and there is one additional RNA molecule. Another polymerase can start on the same gene before the first has finished.

### The template strand and the coding strand

RNA can only be extended at its 3′ end, and it pairs with the template in the opposite direction, like the two strands of DNA. The polymerase therefore reads the template from its 3′ end towards its 5′ end while the RNA grows from its 5′ end towards its 3′ end. The following drawing shows this for a made-up gene of nine bases:

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of the made-up gene.*

The RNA in the drawing has the same sequence as the strand that was not read, except that it has U in place of T. The reason is that complementing twice leads back to the start. The template is the complement of the upper strand, and the RNA is the complement of the template. For this reason the upper strand is called the **coding strand**, although the polymerase never reads it. When the sequence of a gene is printed or stored under its name, it is the coding strand that is shown.

The two strands contain the same information, and yet it matters which of them is read. To read the upper strand, the polymerase has to move in the opposite direction, because it always travels from the 3′ end of its template towards the 5′ end:

![The upper strand of the made-up gene used as the template. RNA polymerase moves from right to left and the RNA reads UUAAGCCAU from its 5 prime end](files/dna-other-strand.svg)

*The same gene with the other strand as the template.*

The RNA is now `UUAAGCCAU`, which is a different sequence, and in this case it does not even contain a start codon. The two strands contain equivalent information in the sense that one can be computed from the other. The RNA made from them is still different.

The cell does not choose a strand at random. A promoter is a sequence with a direction, so the polymerase bound to it faces one way, and this determines which strand it reads. A given gene is always read from the same strand. Another gene on the same chromosome may have its promoter facing the other way, and then its template is on the other strand.

In code, building the complement in the opposite direction is the reverse complement again, followed by the change from T to U:

```python
def transcribe(template):  # written 5' to 3'
    return reverse_complement(template).replace("T", "U")

transcribe("TTAAGCCAT")    # AUGGCUUAA

pre_mrna = transcribe(plus)
len(pre_mrna)              # 1608
```

HBB is on the minus strand, which means that the minus strand is its coding strand. Its template is the plus strand, and this is the sequence that was downloaded, so `plus` can be passed to the function directly.

### Duration

The time to transcribe a gene is its length divided by the speed of the polymerase. The speed was measured for the dystrophin gene and is about 2,400 bases per minute. At that speed HBB takes 40 seconds and a gene of median length takes 9 minutes. The dystrophin gene, with 2.09 million bases, takes more than 14 hours, nearly all of it spent on introns that are then thrown away.

## RNA processing

In human cells the RNA cannot be used as it comes off the DNA. It still contains the introns, and its ends are unprotected. At this stage it is called **pre-mRNA**, and three changes turn it into messenger RNA:

- A modified G, called the **cap**, is attached to the 5′ end.
- The introns are cut out and the exons are joined. This is called **splicing**, and it is done by the **spliceosome**, a large complex of RNA and proteins.
- The RNA is cut near its 3′ end, and a tail of about 200 A bases, the **poly-A tail**, is added there.

The cap and the tail deal with the ends. Cells contain enzymes that break RNA down starting from its ends, and an RNA without protection would soon be gone. The cap and the tail slow this down. They also help in translation, since the ribosome recognizes the cap when it attaches to the mRNA. An RNA that has both can be treated as complete, because it has kept its beginning and its end.

These steps do not wait for one another. The cap is added when only a short piece of RNA has been made, and many introns are removed while the polymerase is still transcribing the rest of the gene.

![DNA with three exons and two introns is transcribed by RNA polymerase II into pre-mRNA. The spliceosome removes the introns, and the mature mRNA with a 5 prime cap and a poly-A tail leaves through a nuclear pore complex into the cytoplasm](files/dna-splicing.svg)

*From DNA to a finished mRNA, for a gene with three exons.*

In code, splicing keeps some intervals of the string and joins them. For HBB:

```python
exons = [(0, 142), (272, 495), (1345, 1608)]
mrna = "".join(pre_mrna[a:b] for a, b in exons)
len(mrna)  # 628
```

The variable `mrna` contains no tail, because the tail is not written in the gene. An enzyme adds it without a template.

Splicing changes only the RNA. The gene in the DNA keeps all of its 1,608 base pairs, introns included, and the next RNA copied from it will contain the introns again.

### Recognizing introns

The code above was told where the exons are. The spliceosome is not told, and has to find the introns in the RNA itself.

In the input of a language model, special tokens mark the beginning and end of a sentence. RNA has no spare symbols for such a purpose, since its four letters are all in use inside exons and introns alike. Introns are also not separators of a fixed kind. They are long stretches of sequence, and they differ in length and in content from one to the next. What they have in common is a few short signals:

![An intron in RNA begins with GU, contains a branch point A followed by a stretch rich in U and C, and ends with AG](files/dna-intron-signals.svg)

*The signals in a typical human intron. The distances are not to scale.*

Most human introns begin with GU and end with AG. Some way before the end there is an A called the **branch point**. When the spliceosome cuts the intron at its front, it joins the loose front end to this A, so that the intron forms a loop. It then cuts at the final AG and joins the two exons. Between the branch point and the final AG there is usually a stretch made up mostly of U and C. In the two introns of HBB, 16 and 17 of the 20 bases just before the final AG are U or C.

The estimate made earlier for promoters applies here too. GU and AG are only two letters long, so they must turn up by chance in many places. In the RNA of HBB they can be counted:

```python
starts = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "GU"]
ends = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "AG"]

len(starts), len(ends)                              # (87, 81)
sum(e - s >= 60 for s in starts for e in ends)      # 3114
```

The last line counts the ways to choose a GU and a later AG at least 60 bases apart. There are 3,114 of them in this one short RNA, and only two are the real introns. The spliceosome can find those two because it uses the signals in combination, along with the bases around them, and because certain proteins bind to exons and mark them. The signals also vary from one intron to the next, and an intron may match the usual pattern well at one end and poorly at the other. Finding introns therefore resembles recognizing a statistical pattern more than searching for a word.

### Differences between exons and introns

Suppose that we were given many stretches of sequence, some from exons and some from introns, and had to train a program to tell them apart. Any property that differs between the two groups would help. The clearest one is length:

![Histograms on a logarithmic scale of the lengths of human exons and introns. Exons cluster around a median of 133 bases, introns are spread widely around a median of 1,554](files/dna-exon-intron-lengths.svg)

*Lengths of the 201,090 exons and 182,028 introns in the same set of 19,062 genes. The heights show the share of exons or introns in each interval.*

Nearly 80% of exons are between 50 and 250 bases long. Introns are spread from under a hundred bases to more than a million, and 61% are longer than 1,000. A typical gene is therefore mostly intron. If a gene had five exons of 200 bases and four introns of 5,000, its first RNA copy would have 21,000 bases, and its mRNA, before the tail is added, only 1,000.

The composition differs as well. In HBB, 51% of the bases in the exons are G or C, but only 33% of those in the introns. Coding sequence also has a rhythm. Because it is read in groups of three, and some groups are used more often than others, the frequencies of the letters depend on their position within the group, and this pattern repeats every three bases. Introns are not read in groups and do not show it.

None of these properties settles the matter for a single stretch, because the two groups overlap. There are short introns and long exons. Deciding whether a given stretch looks more like an exon or an intron is also the easier problem. The cell, and any program that annotates genes, has to find the exact base at which one ends and the other begins. A statistical impression that is right on average is not enough for that, and the section on codons shows that an error of one base can ruin the protein.

### Alternative splicing and exceptions

Since the exons are separate pieces, they do not have to be joined in the same way every time. In many genes an exon may be included in one mRNA and left out of another. One gene can then give several different proteins, and the cell can control which one it makes. The number of genes is therefore lower than the number of different proteins.

There are exceptions in the other direction too. About 5% of the genes in the set above have no introns, so there is nothing to splice. And some RNAs never become mRNA, because the RNA itself is the product.

The finished mRNA leaves the nucleus through a **nuclear pore**, a channel in the membrane around the nucleus. From here on, everything happens outside the nucleus.

## Codons

At this point the cell has an mRNA, a string of four letters, and needs a protein, a chain of 20 kinds of amino acid. Up to now every step has copied letters into letters by base pairing. That cannot work here, because there is no pairing between bases and amino acids. The step from one alphabet to the other needs a code, that is, an agreement about which letters stand for which amino acid.

The first question is how many letters each amino acid needs. With one letter for each amino acid, only 4 could be used. Pairs of letters give $4^2 = 16$ combinations, still fewer than 20. Groups of three give $4^3 = 64$, which is enough. In bits, choosing among 20 amino acids and a stop signal takes $\log_2 21 \approx 4.4$ bits. Two letters hold at most 4 bits and three hold up to 6, so three is the smallest number that works.

Cells do use groups of three, and these are called **codons**. Of the 64 codons, 61 stand for amino acids and three, UAA, UAG and UGA, mean stop. The number of codons is much greater than the number of amino acids, so most amino acids have several. Alanine, for example, has GCU, GCC, GCA and GCG, and in this case the third letter makes no difference. The table that gives the amino acid for each codon is the **genetic code**. It is nearly the same in all living things, which is why a bacterium that is given a human gene without its introns can make the human protein.

The word "code" is used in two senses. The genetic code is the table, and it is the same for all genes. The sequence of a particular gene is a message written with it. When a gene has a mutation, the message has changed and the code has not.

In the Python version, each amino acid is written as one letter, as is usual for protein sequences. `M` is methionine, for example, and `A` is alanine:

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

An mRNA has no spaces or commas between its codons. Nothing in the string `AUGGCUUAA` shows that it should be divided as `AUG GCU UAA`. If the reading begins one base later, the groups are `UGG CUU`, and if it begins two bases later, `GGC UUA`. If it begins three bases later, the original grouping returns, with the first codon missing. There are therefore three ways to divide any sequence, called **reading frames**, and they give completely different proteins:

![The sequence AUGGCUUAA read in threes from its first, second and third base, giving Met-Ala-Stop, Trp-Leu and Gly-Leu](files/dna-frames.svg)

*The three reading frames of the made-up sequence. Faded bases are not part of a complete codon.*

The ribosome needs a way to pick the right frame, and the **start codon** provides it. The ribosome usually attaches near the cap and moves along the untranslated region until it meets an AUG. Translation starts there, and this fixes how all the following letters are divided into groups. AUG is also the codon for methionine, so every new protein begins with methionine. Further AUGs inside the coding sequence do not start anything. They are read as ordinary codons for methionine.

Reading frames explain why some mutations do more harm than others. If one letter is replaced by another, all other codons stay as they were, and only one amino acid can change. Often not even that happens, because the new codon stands for the same amino acid. If a letter is inserted or deleted, every codon after it is divided differently, and the rest of the protein is wrong:

| RNA | Change | Protein |
| --- | --- | --- |
| `AUGGCUUAA` | None | Met-Ala |
| `AUGGCCUAA` | U to C | Met-Ala |
| `AUGGAUUAA` | C to A | Met-Asp |
| `AUGGCUUCA` | A to C in the stop codon | Met-Ala-Ser, and no stop |
| `AUGAGCUUAA` | A inserted after AUG | Met-Ser-Leu, and no stop |

The same reasoning predicts what happens when three neighboring letters are deleted. The groups after the gap fall back into their old places, so the protein loses one amino acid and is otherwise nearly unchanged. If the deletion lies across two codons, the amino acid at the join may change as well.

### The protein from HBB

For HBB, the first AUG comes after the 50 untranslated bases, and the function returns the 147 amino acids of beta-globin:

```python
mrna.find("AUG")     # 50
protein = translate(mrna)
len(protein)         # 147
protein[:10]         # MVHLTPEEKS
```

The numbers can be checked against each other. A protein of 147 amino acids needs $3 \times 147 = 441$ bases, plus 3 for the stop codon, which gives the 444 bases of coding sequence found earlier. The mRNA has 628 because it also contains the untranslated regions. In the same way, a protein of 900 amino acids needs 2,700 bases plus 3 for the stop codon, and its mRNA is longer still.

The code also makes it possible to see what happens if an earlier step goes wrong. The first line below translates the RNA with its introns left in. The rest repeats the splicing with a cut that is off by one base:

```python
translate(pre_mrna)  # introns left in: 61 long
off = [(0, 142), (273, 495), (1345, 1608)]
bad = "".join(pre_mrna[a:b] for a, b in off)
translate(bad)       # one base off: 60 long
```

Both results are much too short. Once the reading enters an intron or slips into another frame, the codons are effectively random. Three of the 64 mean stop, so a stop codon turns up after about 20 codons on average. As with the wrong strand, Python reports no error. A protein that is unexpectedly short is a typical sign of a mistake in the strand, the coordinates or the exon boundaries.

A change of a single letter can also have serious effects, even though it changes only one amino acid. In sickle cell disease, one A in HBB is replaced by T. The codon GAG becomes GUG, and beta-globin has valine (V) in place of one glutamic acid (E):

```python
sickle = mrna[:69] + "U" + mrna[70:]
translate(sickle)[:10]  # MVHLTPVEKS
```

Glutamic acid carries an electric charge and mixes well with water, while valine is oily. The change lies on the surface of the protein. When oxygen is low, the oily patch makes hemoglobin molecules stick together in long fibers, and these bend the red blood cells into the curved shape that gave the disease its name. What a mutation does thus depends on where the amino acid sits in the folded protein, which the genetic code cannot tell us.

Translation also loses information. Given an mRNA, the protein is determined. Given a protein, the mRNA is not, because most amino acids have several codons. Multiplying the number of possible codons for each of the 147 amino acids, and by three for the stop codons, gives about $10^{74}$ sequences that all code for beta-globin.

## Translation

The program looks up each codon in a dictionary. In a cell the table is not written down anywhere, and an amino acid cannot recognize a codon by itself. Something has to touch both, with one part that fits the codon and another that holds the amino acid.

This adaptor is a small RNA molecule called **transfer RNA** (tRNA). At one end it has three bases, the **anticodon**, which pair with a codon by the same rules that hold two strands of DNA together. (The match at the third letter can be looser, so some tRNAs can read more than one codon.) At the other end it carries the amino acid that belongs to that codon. The problem of matching a codon with an amino acid is thereby reduced to base pairing, which RNA can do. A tRNA that carries its amino acid is called **charged**.

The place where this happens is the **ribosome**, a large machine made of proteins and its own kind of RNA, ribosomal RNA. It holds the mRNA and the tRNAs in position and works in a cycle:

1. The ribosome starts at the start codon, with a tRNA that carries methionine.
2. Charged tRNAs arrive by chance and are tried out at the next codon. Most do not fit and leave again. One whose anticodon pairs with the codon stays.
3. The growing chain is now held next to the new amino acid. The ribosome joins the two with a **peptide bond**, the kind of bond that links the amino acids in every protein. It then moves on by one codon towards the 3′ end of the mRNA, and the tRNA that has given up its amino acid leaves.
4. Steps 2 and 3 repeat until a stop codon is reached. Normally no tRNA pairs with it. A protein called a **release factor** binds in its place, and the finished chain is let go.

![A ribosome holds two tRNAs whose anticodons pair with the codons AUG and GCU, joining methionine to alanine before the stop codon UAA](files/dna-translation.svg)

*Translation of the made-up sequence. The anticodons are written from 3′ to 5′, so that they line up with the codons.*

The next drawing shows the same events in order of time, from top to bottom. Each vertical line is one of the molecules involved, and each arrow shows what one of them passes to or does to another.

![Sequence diagram of translation with the participants mRNA, ribosome, charged tRNA and release factor, for the mRNA AUG GCU UAA](files/dna-translation-sequence.svg)

*Sequence diagram of the translation of the made-up mRNA, AUG GCU UAA.*

At the end, the mRNA is unchanged and can be used again. One mRNA is normally translated many times, often by several ribosomes at once, one behind the other.

### Where the genetic code is stored

The ribosome checks whether the anticodon fits the codon. It does not check whether the tRNA carries the right amino acid. If a tRNA with the anticodon for alanine were loaded with another amino acid, the ribosome would build that one into the protein without noticing.

The correct pairing has to be made earlier, when the tRNA is loaded. This is done by enzymes called **aminoacyl-tRNA synthetases**. Each recognizes one kind of amino acid and the tRNAs that belong to it, and joins the two, using energy from a molecule called ATP. These enzymes are what the dictionary in the program corresponds to. The genetic code is the set of pairings that they make.

### Speed and mistakes

A ribosome in a human cell adds about 2 amino acids per second and makes about one mistake in every 10,000. A protein can consist of thousands of amino acids, though, so there are many opportunities for a mistake. Let $e$ be the chance of a mistake at each position. A single position is right with probability $1 - e$. For the whole protein to be right, all $n$ positions have to be right, and if mistakes occur independently, the probabilities multiply:

$$
P = (1 - e)^n
$$

| Protein | Amino acids | Time for one ribosome | Chance of no mistakes |
| --- | --: | --: | --: |
| Beta-globin | 147 | 74 seconds | 99% |
| Dystrophin | 3,685 | 31 minutes | 69% |
| Titin | 35,991 | 5 hours | 3% |

Most single mistakes do little harm, so a molecule of titin with a few wrong amino acids can still work. The formula nevertheless shows why the error rate has to be low. If it were one in 1,000, only 1 in 40 dystrophin molecules would be free of mistakes. A mistake in translation is also less serious than a mistake in the DNA. It affects one protein molecule, which will be broken down, while a change in the DNA affects every RNA and every protein made from that copy of the gene, and is passed on when the cell divides.

### The source of the amino acids

The mRNA determines the order of the amino acids, but it does not supply them, and translation does not make them. They have to be in the cell already, in the fluid outside the nucleus, which is called the **cytosol**. The cell keeps a pool of free amino acids there, and it is filled in three ways.

One is food. Proteins that we eat are broken down in the stomach and small intestine into amino acids and small peptides, which are chains of a few amino acids. The amino acids pass into the blood and are brought into cells by transport proteins in the cell membrane. (Human cells have a membrane but no cell wall, which plant cells do have.) Another is recycling, in which the cell breaks down its own old proteins and uses their amino acids again. The third is manufacture, since the cell can make some amino acids from other molecules.

This is also why we need to eat protein although our cells make their own. The protein in a meal is taken apart before it reaches our cells, which then put its amino acids together again in an order that our own mRNA determines. Humans cannot make nine of the 20 amino acids in sufficient amounts. These are called essential, and they have to come from food.

![Dietary protein is digested, its amino acids pass from the blood through membrane transporters into the free amino acid pool in the cytosol, which protein recycling and metabolism also supply. Synthetases charge tRNA, and the ribosome joins the amino acids in the order given by mRNA from the nucleus](files/dna-amino-acid-supply.svg)

*Where the amino acids come from, and where they meet the mRNA.*

### Folding and finishing

The chain that leaves the ribosome is not yet a working protein. It is flexible, and it folds up, beginning while it is still being made. A large part of what drives the folding is water. Some amino acids are oily and others mix well with water, and the chain tends to fold so that the oily ones end up inside. Since the order of the amino acids determines where the oily ones are along the chain, the order largely determines the shape. Some proteins need the help of other proteins, called **chaperones**, to fold correctly.

Many proteins are then cut, modified chemically, or combined with other chains. In beta-globin the first methionine is removed, which leaves 146 amino acids. Two beta-globin chains then combine with two alpha-globin chains, which are made from another gene, to form hemoglobin.

Proteins that will leave the cell take a different route. Antibodies are an example. Their chains are made by ribosomes on the surface of the endoplasmic reticulum, a system of membranes in the cell, and pass into it as they grow. There they are folded and assembled from four chains, and they are processed further on their way out of the cell. This route is called the secretory pathway.

## From a signal to a protein

The steps have been described one at a time, starting from a gene that was about to be transcribed. What has been left open is why a cell transcribes a particular gene at a particular moment. Often the reason is a signal, such as a hormone in the blood. With the signal included, the whole sequence of events can be put together. The first drawing shows where the steps happen:

![A cell with its nucleus. An external chemical signal reaches the nucleus, where polymerase transcribes DNA into pre-mRNA with exons and introns, and RNA processing gives mature mRNA. The mRNA leaves through a nuclear pore into the cytoplasm, where a ribosome on the mRNA joins amino acids into a chain that is folded and processed further](files/dna-cell-places.svg)

*Where the steps happen in a human cell. The three exons keep their colors after processing. The colors of the amino acids are not related to them. The dashed arrow leaves out the steps between the signal and the gene.*

The next drawing adds the steps left out above, which are how the signal reaches the gene and how amino acids get from the blood to the ribosome.

![A signal acts through a receptor and regulatory proteins on a gene in the nucleus. RNA polymerase II makes pre-mRNA, which becomes mature mRNA and leaves through a nuclear pore complex. Amino acids from the blood enter through transport proteins, join the free pool in the cytoplasm and are loaded onto tRNAs. The ribosome makes a polypeptide chain, which becomes a folded and processed protein](files/dna-cell-overview.svg)

*The steps in a human cell. The signal can come from outside or inside the cell.*

The third drawing shows the same steps in order of time. Three of its terms are new: nascent pre-mRNA is RNA that is still being made, polyadenylation is the addition of the poly-A tail, and a polypeptide is a chain of amino acids.

![Sequence diagram from a cell signal to a functional protein, with eight participants: cell signal or receptor, transcription factors, nuclear DNA and promoter, RNA polymerase II, RNA processing machinery, nuclear pore, cytoplasmic ribosome and charged tRNA](files/dna-signal-sequence-wide.svg)

*Sequence diagram from a signal to a protein. Time runs from top to bottom.*

1. The signal is detected, often by a receptor, a protein in the cell membrane that changes its shape when the signal molecule binds to it. The signal molecule itself usually stays outside. The change in the receptor sets off a series of reactions inside the cell, and these change the activity of certain transcription factors.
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

No single part of the cell decides what is made. A ribosome does not choose a gene. It translates whatever mRNA reaches it. Which mRNAs reach it depends on which genes are transcribed, and that depends on the transcription factors. These are proteins too, made from genes of their own, which are regulated by other transcription factors. Cells also regulate how often each mRNA is translated.

Insulin is an example. When blood sugar rises, certain cells in the pancreas transcribe the insulin gene more often. Their ribosomes then make more insulin, although nothing about the ribosomes has changed, because more of the mRNA they meet is insulin mRNA.

Not every gene waits for a signal. Many are transcribed all the time because every cell needs their products.

## Numbers of mRNA and protein molecules

The previous section describes how a gene is turned on, but not how much protein results. A cell does not make a fixed amount and stop. It keeps making mRNA and protein while it also keeps breaking them down, and the amount present at any time is the balance between the two. The level of water in a sink with the tap running and the drain open is set in the same way.

To see what determines the level, let $m$ be the number of mRNA molecules from one gene and $p$ the number of protein molecules. Their rates of change are

$$
\frac{dm}{dt} = k_m - \gamma_m m, \qquad \frac{dp}{dt} = k_p m - \gamma_p p
$$

In the first equation, $k_m$ is the number of mRNA molecules made per hour. It does not depend on $m$, because the mRNA is copied from the gene and not from other mRNA. The second term, $\gamma_m m$, is the number lost per hour. It is proportional to $m$ because each molecule has the same chance $\gamma_m$ of being broken down in an hour, so twice as many molecules lose twice as many. Without this term, $m$ would increase forever.

The second equation has the same form. The difference is that protein is made from mRNA, each molecule of which gives $k_p$ proteins per hour, so $m$ appears in the production term.

If $m$ is small, little is lost and the number rises. As it rises, the loss grows until it equals the production, and then $m$ stays constant. Setting both rates of change to zero gives the levels at which this happens:

$$
m = \frac{k_m}{\gamma_m}, \qquad p = \frac{k_p\, m}{\gamma_p}
$$

The rates $\gamma$ are usually given as half-lives, the time in which half of the molecules are broken down. The two are related by $\gamma = \ln 2 / \text{half-life}$. With made-up values of 2 mRNAs per hour, an mRNA half-life of 10 hours, 100 proteins per mRNA per hour and a protein half-life of 50 hours, the formulas give about 29 mRNAs and 210,000 proteins. A gene can thus have several thousand times as many protein molecules as mRNA molecules.

Three things follow from the model. The first is that only the ratio $k_m / \gamma_m$ matters for the number of mRNA molecules. A gene that is transcribed twice as fast and one whose mRNA lasts twice as long end up with the same $m$, so counting mRNA cannot tell them apart.

The second is that the amount of mRNA does not tell us the amount of protein, because $p$ also depends on $k_p$ and $\gamma_p$, which differ from gene to gene.

The third concerns time. If transcription stops, $k_m$ is zero and half of the mRNA is left after one half-life, a quarter after two, and so on. The half-life therefore sets how quickly the level can fall after the gene is switched off. A protein that has to appear and disappear quickly needs a short half-life, and the cell pays for this by making many molecules that are soon destroyed. If the transcription of the gene in the example stopped now, most of its protein would still be there tomorrow.

The model assumes that the rates are constant. In real cells many genes are transcribed in bursts, and when there are only a few mRNA molecules, their number varies a lot from cell to cell, even among cells of the same type.

## Exceptions and limits

The description so far has followed sequence information from DNA to RNA to protein, but the step from DNA to RNA can also be reversed. Some viruses, such as HIV, carry an enzyme called reverse transcriptase that copies RNA into DNA, and others copy RNA into RNA. These cases are sometimes said to contradict the central dogma, but Crick's claim was about protein. DNA and RNA are both read by base pairing, so copying in either direction between them is chemically similar. No comparable mechanism is known that would read a protein. Once sequence information is in a protein, it does not get out again into DNA, RNA or another protein.

It was also said at the beginning that almost every cell has the same DNA. The B cells of the immune system are the best-known exception. While a B cell develops, it cuts pieces out of its antibody genes and joins the remaining ones in a new combination. This resembles splicing, but splicing changes an RNA copy and leaves the gene as it was, while a B cell changes the DNA itself, permanently. Each B cell ends up with its own version of these genes, which is how the body can make a huge variety of antibodies from a limited number of gene segments.

The Python code is simpler than a cell in several ways. Ribosomes do not always start at the first AUG. Mitochondria transcribe and translate their own DNA with their own machinery, and they use a slightly different table, in which UGA stands for tryptophan and not for stop. Sequence databases usually write mRNA with T instead of U, and then `translate` finds no AUG and returns an empty string.

Everything described here had to be learned from measurements. DNA, RNA and protein can each be measured, and each measurement misses something:

| Method | Measures | Does not show |
| --- | --- | --- |
| Genome sequencing | DNA sequence | Which genes are transcribed |
| RNA sequencing | mRNA from each gene | Rates, or the amount of protein |
| Mass spectrometry | Proteins, through their fragments | Many of the rarer proteins |

The first gap follows from the fact that nearly all cells have the same genome, so its sequence cannot show what distinguishes them. The second follows from the model above, in which the level of mRNA determines neither the rates behind it nor the amount of protein. The third has to do with copying. Rare proteins are hard to detect because there is no way to make more of them from the sample. RNA can be turned into DNA by reverse transcriptase, and DNA can be copied as often as needed, so even the small amount of RNA in one cell can be measured. [[single-cell-rna-sequencing|Single-Cell RNA Sequencing]] describes how that is done.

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
