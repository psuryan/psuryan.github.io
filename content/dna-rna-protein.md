---
title: "DNA, RNA and protein"
date: 2023-05-16
---

DNA is a sequence of nucleotides and contains no amino acids. Some stretches of it, the protein-coding genes, are transcribed into RNA. In human cells most of these RNAs are spliced, which removes parts of the sequence, and the resulting messenger RNA (mRNA) leaves the nucleus. A ribosome then reads a section of the mRNA three bases at a time. Each group of three specifies one amino acid or the end of the chain, and the amino acids are joined in that order to make a protein. Most human DNA does not code for protein.

This post follows a short made-up coding sequence, `ATGGCTTAA`, through transcription and translation. It assumes some programming but no biology.

## Nucleotides

DNA is a chain of nucleotides. Each one consists of a phosphate, a sugar (deoxyribose) and one of four bases: adenine (A), thymine (T), guanine (G) or cytosine (C). RNA has the sugar ribose, which has an OH group where deoxyribose has only H, and it has uracil (U) in place of thymine.

![Structure of a DNA nucleotide: a phosphate bonded through oxygen to the 5 prime carbon of deoxyribose, and adenine on the 1 prime carbon](files/dna-nucleotide.svg)

*A DNA nucleotide with the base adenine. The carbon atoms of the sugar are numbered from 1′ to 5′. Unlabeled corners are carbon atoms, and most hydrogen atoms are left out.*

The sugar and phosphate are the same in every DNA nucleotide, and only the base differs. A and G have two rings, while C, T and U have one.

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases. The line at the bottom of each one is the bond to the 1′ carbon of the sugar.*

In a strand, the phosphate on the 5′ carbon of each nucleotide is bonded to the 3′ carbon of the one before it, through oxygen atoms. The sugars and phosphates form the backbone, and the bases stick out from it. Since every nucleotide is attached the same way round, a strand has a direction. One end is called 5′ and the other 3′, and sequences are written from 5′ to 3′.

## Two strands

DNA normally has two strands wound around each other. A pairs with T through two hydrogen bonds, and G pairs with C through three. The strands run in opposite directions.

![On the left a double helix 2 nanometres wide. On the right four base pairs drawn flat, with sugar and phosphate backbones running in opposite directions, two hydrogen bonds between A and T and three between G and C](files/dna-strands.svg)

*Left: the double helix. Right: four base pairs drawn flat, with phosphates (P), sugars (pentagons) and hydrogen bonds (dashed). The arrows point from 5′ to 3′.*

The hydrogen bonds are much weaker than the bonds in the backbone, so the strands can be pulled apart without breaking either one. Much of the stability of the double helix comes from the stacking of neighboring base pairs.

The left strand in the flat drawing is `ATGC`, read from 5′ to 3′. The right strand, also read from 5′ to 3′, is `GCAT`. This is the **reverse complement** of the first: replace each base with its partner and reverse the order. Either strand can be worked out from the other, so sequence files store only one of them.

## Chromosomes and genes

Human nuclear DNA is divided among chromosomes. Before it copies its DNA, a chromosome contains one long double-stranded molecule together with the proteins that package it. Most human cells have 46 chromosomes, 23 from each parent. Of the 23 pairs, 22 are numbered, and the last consists of the sex chromosomes, usually XX or XY.

A **gene** is a region of DNA that is copied into a functional RNA, or into an RNA that is translated into protein. For the numbered chromosomes, a cell has two copies of each gene, one from each parent, and their sequences can differ. Both copies may be expressed, equally or not, and sometimes one is silenced.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands.*

The two parental copies are separate molecules. They should not be confused with the two strands of one molecule, which are complementary. A gene can lie on either strand, and genes on opposite strands are transcribed in opposite directions.

One set of 23 chromosomes has about 3.1 billion base pairs, and a cell with both sets has about 6.3 billion. At two bits per base, one set takes about 770 MB. Mitochondria have their own small DNA molecule, which is not included in these numbers.

![The 24 human chromosomes drawn to scale with their banding patterns, from 249 million base pairs for chromosome 1 to 47 million for chromosome 21](files/dna-chromosome-lengths.svg)

*Human chromosomes drawn to scale, with lengths in millions of base pairs in the reference genome GRCh38. The purple bands are the pattern seen when chromosomes are stained, and the centromere is red.*

These are lengths in a reference sequence, and those of individual people differ somewhat. GRCh38 also has gaps where the sequence was not known. The first complete sequence of a human genome was published in 2022 (Nurk et al.).

> [!note]- Lengths of all chromosomes
> The stretched lengths assume 0.34 nm per base pair.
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

## Packaging

Stretched out, the DNA in one cell would be about 2 m long, and the nucleus is only 5–10 µm across. The DNA is wound around proteins called histones. About 147 base pairs wrap 1.65 times around a core of eight histones, and the DNA together with its core is a **nucleosome**. It is a disc about 11 nm across and 5.5 nm thick.

![One nucleosome drawn to scale from the front and the side: DNA 2 nanometres wide wrapped around eight histone proteins, forming a disc 11 nanometres across and 5.5 nanometres thick](files/dna-nucleosome.svg)

*One nucleosome, drawn to scale. The 11 nm is the width of the whole disc, including the DNA on both sides of the histones.*

A short stretch of DNA leads from each nucleosome to the next, and the chain of nucleosomes is folded further. DNA with its packaging proteins is called **chromatin**. When the cell is about to divide, the chromosomes condense into short, thick bodies that can be seen under a light microscope.

![DNA drawn at five scales: double helix, nucleosomes, folded chromatin, chromosomes in the nucleus and a condensed X-shaped chromosome](files/dna-packaging.svg)

*DNA at increasing scales. Only seven of the 46 chromosomes are drawn in the nucleus. Not to scale.*

![Sizes on a scale where each step is ten times the last, from a base pair at 0.34 nanometres to all the DNA of a cell at 2 metres](files/dna-sizes.svg)

*Approximate sizes. Each mark on the scale is ten times the one above it. The pictures themselves are not to scale.*

## Replication and cell division

Before a cell divides, it copies its DNA. The two strands separate, and each is used as the template for a new partner. The chromosome then consists of two identical DNA molecules, the **sister chromatids**, held together at the centromere. When the chromosomes condense for cell division, the arms of the chromatids can move apart while the centromere still holds them together, which gives the X shape seen in many pictures. The shape has nothing to do with the X chromosome. Any of the chromosomes can have it.

![One chromosome, the same chromosome with two sister chromatids joined at the centromere, its X shape during cell division, and one chromosome in each of two cells](files/dna-replication.svg)

*One chromosome before replication, after replication, during cell division and after it. It is drawn condensed throughout so that it can be seen. The cells contain the other 45 chromosomes too.*

Each chromatid is one long side of the X, running through the centromere, and not one of its four arms. A chromosome with two chromatids still counts as one chromosome:

| Stage | Chromosomes | DNA molecules |
| --- | :-: | :-: |
| Before replication | 46 | 46 |
| After replication | 46 | 92 |
| Each cell after division | 46 | 46 |

## Transcription

The enzyme RNA polymerase II copies protein-coding genes into RNA. It separates the two strands over a short stretch and reads one of them, the **template strand**, from 3′ to 5′. The RNA is built in the opposite direction, from 5′ to 3′. The other strand is called the **coding strand**, because it has the same sequence as the RNA, with T in place of U.

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of the example. The DNA is not changed.*

A DNA sequence near the start of the gene, the **promoter**, determines where the polymerase starts and in which direction it goes, and so which strand is the template. If the polymerase read the upper strand here, the RNA would be `UUAAGCCAU`, the reverse complement of `AUGGCUUAA`. It has no start codon.

## RNA processing

In human cells the first RNA copy of a protein-coding gene, the **pre-mRNA**, usually needs three changes before it can be translated. A modified G, the cap, is added to the 5′ end. Stretches called **introns** are cut out and the remaining **exons** are joined, which is called splicing. The 3′ end is cut and a tail of A bases, the poly-A tail, is added. Much of this happens while the RNA is still being transcribed.

![A gene with three exons and two introns is transcribed into pre-mRNA, and the introns are removed to give mRNA with a cap and a poly-A tail](files/dna-splicing.svg)

*RNA processing for a gene with three exons. Capping and the addition of the poly-A tail are not drawn separately.*

Many genes can be spliced in more than one way, so one gene can give several different mRNAs. Some genes have no introns, and some RNAs are never translated. Exons also contain more than the code for the protein. The mRNA has untranslated regions before and after the coding sequence, and these come from exons too.

The finished mRNA leaves the nucleus through a nuclear pore.

## The genetic code

The coding sequence is read three bases at a time. Each group of three is a **codon**. Two bases would give only $4^2 = 16$ combinations, too few for 20 amino acids. Three give $4^3 = 64$. Of these, 61 stand for amino acids and three are stop codons, so most amino acids have more than one codon.

Translation usually starts at an AUG, which stands for methionine, and this sets the reading frame. In the example, `AUG` is methionine, `GCU` is alanine and `UAA` is stop, so the protein is Met-Ala. Real proteins are much longer. A protein of 900 amino acids needs 2,700 bases plus three for the stop codon, and its mRNA is longer still because of the untranslated regions and the tail.

## Translation

A **ribosome**, made of RNA and proteins, moves along the mRNA from 5′ to 3′. The amino acids are brought by **transfer RNA** (tRNA). One end of a tRNA has three bases, the anticodon, that pair with a codon, and the other end carries the amino acid. The ribosome joins each new amino acid to the chain and moves on by one codon. At a stop codon, proteins called release factors bind in place of a tRNA, and the chain is released.

![A ribosome holds two tRNAs whose anticodons pair with the codons AUG and GCU, joining methionine to alanine before the stop codon UAA](files/dna-translation.svg)

*Translation of the example. The anticodons are written from 3′ to 5′, so that they line up with the codons.*

The ribosome checks the pairing between codon and anticodon. It does not check the amino acid. That depends on enzymes called aminoacyl-tRNA synthetases, which attach the right amino acid to each tRNA. If one of them attaches the wrong amino acid and does not correct it, the ribosome usually builds it into the protein.

Several ribosomes can translate the same mRNA at once, and each mRNA is usually translated many times. The chain folds as it is made or soon after, sometimes with the help of other proteins. Some proteins are also cut, modified or assembled from several chains. An antibody, for example, is made of four chains, which enter the endoplasmic reticulum as they are translated and are assembled there before the antibody is secreted.

The amino acids themselves come from digested food, from old proteins that the cell has broken down, and from the cell's own metabolism. Humans cannot make nine of the twenty, so those have to come from food.

## The steps in a cell

![In the nucleus a gene is transcribed to pre-mRNA and spliced to mRNA, which leaves through a nuclear pore to a ribosome that joins amino acids brought by tRNA into a protein](files/dna-cell-overview.svg)

*Where the steps happen. The signal can come from outside or inside the cell.*

Which genes are transcribed depends on proteins called **transcription factors**. They bind to promoters and to other regulatory DNA, and signals reaching the cell can change their activity. No single part of the cell is in charge of this. Cells can also regulate later steps, such as how long an mRNA lasts and how often it is translated.

| Step | Carried out by | Place |
| --- | --- | --- |
| Transcription | RNA polymerase II | Nucleus |
| RNA processing | Spliceosome and other enzymes | Nucleus |
| Export | Nuclear pore and export factors | Nuclear envelope |
| Attaching amino acids to tRNA | Aminoacyl-tRNA synthetases | Cytosol |
| Translation | Ribosome, tRNA and other factors | Cytosol or surface of the endoplasmic reticulum |

## Python code

```python
BASES = "UCAG"
AMINO = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
CODE = {
    a + b + c: AMINO[16 * i + 4 * j + k]
    for i, a in enumerate(BASES)
    for j, b in enumerate(BASES)
    for k, c in enumerate(BASES)
}  # 64 codons, * is stop

def reverse_complement(dna):
    return dna.translate(str.maketrans("ACGT", "TGCA"))[::-1]

def transcribe(template):  # template strand, written 5' to 3'
    return reverse_complement(template).replace("T", "U")

def translate(rna):
    start = rna.find("AUG")
    if start == -1:
        return ""
    protein = ""
    for i in range(start, len(rna) - 2, 3):
        if CODE[rna[i:i + 3]] == "*":
            break
        protein += CODE[rna[i:i + 3]]
    return protein

coding = "ATGGCTTAA"                   # 9 bases
template = reverse_complement(coding)  # TTAAGCCAT
rna = transcribe(template)             # AUGGCUUAA
print(translate(rna))                  # MA, for Met-Ala
```

Mistakes with strands and reading frames usually give a wrong sequence and no error. If the `[::-1]` is left out of `transcribe`, the RNA comes out backwards, as `AAUUCGGUA`. It has no `AUG`, so `translate` returns an empty string. If the reading starts one base late, at `UGG`, the result is `WL` instead of `MA`.

Sequence databases usually write mRNA with T instead of U, so `translate` also returns an empty string for a sequence downloaded from one of them, unless the T is replaced first.

The code also leaves out a lot. It ignores introns, so running it on the DNA of a human gene would translate the introns along with the exons. Ribosomes do not always start at the first `AUG`. Mitochondria use a slightly different code, in which `UGA` stands for tryptophan and not for stop.

## References

- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. Chromosomal DNA and its packaging.](https://www.ncbi.nlm.nih.gov/books/NBK26834/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From DNA to RNA.](https://www.ncbi.nlm.nih.gov/books/NBK26887/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From RNA to protein.](https://www.ncbi.nlm.nih.gov/books/NBK26829/)
- [Luger et al. (1997). Crystal structure of the nucleosome core particle at 2.8 Å resolution.](https://doi.org/10.1038/38444)
- [Piovesan et al. (2019). On the length, weight and GC content of the human genome.](https://doi.org/10.1186/s13104-019-4137-z)
- [Nurk et al. (2022). The complete sequence of a human genome.](https://doi.org/10.1126/science.abj6987)
- [Genome Reference Consortium. Chromosome lengths in GRCh38.p14.](https://web.archive.org/web/20230131183525/https://www.ncbi.nlm.nih.gov/grc/human/data)
- [UCSC Genome Browser. Chromosome bands for GRCh38, used in the drawing of the chromosomes.](https://hgdownload.soe.ucsc.edu/goldenPath/hg38/database/cytoBand.txt.gz)
