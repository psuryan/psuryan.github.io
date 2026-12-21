---
title: "Single-cell RNA sequencing"
date: 2023-06-15
---

How does a machine turn a tube of cells into a table that tells us which genes each cell expressed?

Imagine that a sequencer reads part of the same gene three times. Did one cell contain three messenger RNA molecules? Did three cells each contain one? Or did the instrument read copies of a single molecule?

The gene sequence alone cannot answer those questions. The assay adds two DNA labels while the contents of each cell are still separate. Those labels let a computer sort the reads by cell and count distinct molecules after everything has been mixed.

> [!note] What the experiment delivers
> Each entry in the final table estimates how many distinct RNA molecules from one gene the assay captured in one cell. The example below follows a droplet-based 10x Genomics Chromium 3′ gene expression assay, using version 3.1 for the tag lengths. Other assays differ.

## What is inside the cell?

A gene is a region of DNA that the cell can copy into RNA. This copying is called **transcription**. A cell can transcribe many genes at once and make many copies of the same message. Most mature messenger RNA (mRNA) molecules in human cells carry a tail of repeated adenines, written AAAAA. That tail gives the assay a place to attach a label.

The collection of RNA molecules present at a given time is the **transcriptome**. This assay samples mainly RNA with a poly-A tail. The amount present depends on both RNA production and breakdown. A count therefore measures captured abundance, not the speed of transcription or the amount of protein.

## Which instrument does what?

Researchers separate the cells in a tissue and suspend the intact cells in a water-based buffer. A cell counter or microscope helps them check how many cells are present and whether cells have clumped together.

![A chip partitions cells, a thermal cycler supports copying, a sequencer reads DNA, and software counts molecules.](files/single-cell-instruments.svg)

*The Chromium instrument prepares separate reactions. A different instrument sequences the resulting DNA. The drawings show functions, not specific instrument designs.*

The **assay** is the measurement procedure. Its **reagents** are the materials that make the reactions work, including the barcoded beads, buffer and enzymes.

## How one cell gets its own droplet

Inside a disposable chip, microscopic channels bring together the cell suspension, a separate stream of gel beads and oil. The oil squeezes the water-based stream until a droplet pinches off. The water forms the droplet. Oil surrounds it and keeps it separate from its neighbors.

![Purple cells and green beads enter separate channels. Yellow oil pinches off a blue droplet containing a bead and a cell.](files/single-cell-droplet.svg)

*The drawing shows the desired case. Many animal cells are 10–20 micrometers across. Some Chromium channels are less than 100 micrometers wide. One micrometer (µm) is 0.001 mm. The drawing is schematic and the sizes are not to scale.*

### Why leave most droplets empty?

If two cells enter the same droplet, their RNA can receive the same label. The result can look like a single cell expressing an unusual combination of genes. This is a **doublet**. Diluting the cells reduces that risk. Beads enter separately, so a droplet with zero cells can still contain a bead.

![Expected fraction of droplets with zero, one, two or more cells at a mean loading of 0.1](files/single-cell-loading.svg)

*These are theoretical percentages for equally sized droplets with independent cell arrivals and a mean of 0.1 cells per droplet. The last bar is too small to see. Among droplets with at least one cell, about 95% contain exactly one.*

> [!note]- How does the Poisson calculation work?
> If λ is the mean number of cells per droplet, the probability of exactly k cells is $P(k) = e^{-\lambda} \lambda^k / k!$. At λ = 0.1, the fraction of occupied droplets with one cell is P(1) / [1 − P(0)] ≈ 0.951. Cell clumps can violate the independence assumption.

For scale, an early published system formed about 100,000 droplets per channel, with a single bead in about 80%. In a separate example, the Chromium 3′ v3.1 kit targets recovery of about 5,000 cells from 8,250 loaded. These figures describe different assay generations. Recovery targets do not guarantee the number of cells that will pass quality checks.

## What does the bead carry?

The green bead is a soft, water-filled polymer mesh. The manufacturer gives it many short synthetic DNA strands called **primers**. A primer gives an enzyme a starting point for copying RNA into DNA. Its sequence also carries labels chosen before the bead encounters a cell.

![Three primers share cell barcode ACGT and poly-T, with different UMIs GGCA, ATCG and CCTA.](files/single-cell-bead-primers.svg)

*Each row represents one continuous DNA strand from the same bead. The sequences are shortened for clarity. The 3′ v3.1 assay uses a 16-base cell barcode, a 12-base unique molecular identifier (UMI) and a run of 30 T bases. Other primer segments are omitted.*

**Which droplet?** Primers from the same bead share a cell barcode. When one cell and one bead share a droplet, that barcode serves as a label for the cell. Two different beads can occasionally share a barcode. This is a barcode collision.

**Which molecule?** The UMI varies among primers. Within one cell and gene, it helps separate distinct captured molecules from copies made later. Two molecules can occasionally receive the same UMI.

**What catches the RNA?** Each T in the primer can pair with an A in the RNA tail. This common binding sequence lets the same kind of primer capture messages from many different genes.

## When do the labels become permanent?

Inside each droplet, chemicals disrupt the cell membrane, releasing RNA. This is called **lysis**. The gel bead dissolves and releases its primers into the liquid. The RNA and the primers now share a tiny reaction chamber.

![A primer pairs with the messenger RNA tail and reverse transcriptase extends the primer to form barcoded complementary DNA.](files/single-cell-reverse-transcription.svg)

*The enzyme reverse transcriptase extends the primer along the RNA template. The dashed line shows newly made complementary DNA (cDNA). The primer bends in the drawing to fit the labels.*

The barcode, UMI and copied sequence now belong to the same DNA molecule. Researchers can break the emulsion and pool the cDNA. They amplify it by polymerase chain reaction (PCR) and prepare a sequencing library, a collection of DNA fragments ready for the sequencer.

In this assay, one sequencing read contains the cell barcode and UMI. Its paired read contains a fragment of the copied RNA, usually near the RNA’s 3′ end. Software aligns that fragment to a reference genome and uses gene annotations to find the gene. A fragment can span two exons because the cell removed the intervening intron while processing the RNA. Some fragments cannot be assigned confidently to one gene.

## How three reads become a count of two

Here is a small synthetic example. Letters identify cells for readability. Each row represents a group of read pairs after gene assignment. The last column shows how many times the sequencer saw that combination.

| Cell | Gene | UMI | Read pairs |
| --- | :-: | :-: | :-: |
| A | CD3D | ==GGCA== | 2 |
| A | CD3D | ==ATCG== | 1 |
| A | ACTB | CCTA | 1 |
| B | MS4A1 | GGCA | 4 |
| B | ACTB | TGAC | 2 |
| C | ACTB | GGCA | 1 |

For cell A and gene CD3D, two read pairs carry GGCA and one carries ATCG. The software counts GGCA once and ATCG once. **Three read pairs give two distinct UMIs.** GGCA can appear again in another cell or gene without causing a duplicate. Real pipelines also correct likely sequencing errors.

### The gene-by-cell count matrix

| Gene | Cell A | Cell B | Cell C |
| --- | :-: | :-: | :-: |
| CD3D | ==2== | 0 | 0 |
| MS4A1 | 0 | 1 | 0 |
| ACTB | 1 | 1 | 1 |

Eleven read pairs yielded six counted molecules spread across five nonzero entries. A zero means the assay detected no molecule for that gene in that cell. A rare message may have been present but missed.

> [!note] Check the units
> Cell A has three counted molecules across two detected genes. Cell B has six read pairs but only two counted molecules. More sequencing reads do not necessarily mean more original RNA.

## What files arrive after a run?

A sequencing facility may supply paired **FASTQ** files, which contain sequences and quality scores. A processed delivery often includes a directory like this one from `cellranger count`. Names vary by pipeline and version.

```text
outs/
  web_summary.html
  metrics_summary.csv
  raw_feature_bc_matrix/
  filtered_feature_bc_matrix.h5
  filtered_feature_bc_matrix/
    features.tsv.gz
    barcodes.tsv.gz
    matrix.mtx.gz
```

The web summary and CSV report run metrics such as estimated cell count, mean reads per cell and median genes per cell. The raw matrix includes background barcodes. The filtered matrix keeps barcodes the software identifies as cells. It still contains integer counts and may include doublets or damaged cells. The HDF5 file (.h5) is a compact alternative to the three compressed files.

### Reading the sparse table

With 5,000 cells and 20,000 genes, a rectangular table has 100 million positions. Most are zero, so the Matrix Market format stores only nonzero entries. The actual feature count depends on the reference and can include noncoding genes.

`features.tsv.gz` lists the row labels in order. For gene expression, the three fields give the gene identifier, gene name and feature type. Ensembl identifiers are common in human data.

```text
ENSG00000167286  CD3D   Gene Expression
ENSG00000156738  MS4A1  Gene Expression
ENSG00000075624  ACTB   Gene Expression
```

`barcodes.tsv.gz` lists the column labels in order. These illustrative barcodes stand for A, B and C. The suffix identifies a partition group within the analysis. It does not encode a donor or a UMI.

```text
ACGTACGTACGTACGT-1
TGCATGCATGCATGCA-1
GATCGATCGATCGATC-1
```

`matrix.mtx.gz` contains the counts. After the header, the first numeric line gives the number of rows, columns and nonzero entries. Each following line gives a row index, a column index and a count. Indices start at one.

```text
%%MatrixMarket matrix coordinate integer general
3 3 5
1 1 2
2 2 1
3 1 1
3 2 1
3 3 1
```

For example, `1 1 2` means row 1 (CD3D), column 1 (cell A), count 2. This is the highlighted entry in the table. The files contain the same information in a different layout.

## Which metadata belong to each cell?

Metadata describe what each row, column or sample represents. A typical analysis combines several sources. The three count files alone do not tell you the donor, tissue, treatment or cell type.

| Level | Example fields | Where they come from |
| --- | --- | --- |
| Run or library | Library ID, assay version, read depth, reference genome, software version | Lab records and pipeline reports |
| Sample | Sample ID, donor ID, tissue, condition, collection time, batch | Study records or a sample sheet |
| Cell | Barcode, total UMIs, genes detected, fraction of mitochondrial counts | Barcode list and calculations on the matrix |
| Gene | Gene ID, symbol, feature type | Reference annotation and feature list |
| Analysis | Doublet score, cluster, proposed cell type | Downstream software and biological interpretation |

### Example of a joined cell metadata table

Suppose all three cells came from sample S1 in library L1. The counts below use the complete three-gene toy example. Real cells usually yield many more detected genes.

| Cell | Sample | Library | UMIs | Genes |
| --- | :-: | :-: | :-: | :-: |
| A | S1 | L1 | 3 | 2 |
| B | S1 | L1 | 2 | 2 |
| C | S1 | L1 | 1 | 1 |

Sum each matrix column to get total UMIs. Count its nonzero entries to get detected genes. In a full dataset, divide the UMIs from mitochondrial genes by the total UMIs to obtain the mitochondrial fraction. An unusually high fraction can indicate damage, but typical values vary by tissue.

When combining independent runs, use the library or capture identifier together with the barcode because barcode sequences can recur. If several donors share one capture, assigning a donor to each cell requires additional evidence.

> [!note] If the table looks transposed
> Cell Ranger stores features in rows and barcodes in columns. AnnData, a common analysis format, uses cells in rows and genes in columns. Its `obs` table describes cells and `var` describes genes. Check whether `X` contains counts or transformed values before interpreting an entry as a molecule count.

## What information survives?

**Bulk RNA sequencing** measures a pooled sample. A signal can come from a few cells expressing a gene strongly or many cells expressing it weakly.

**Droplet single-cell RNA sequencing** separates those patterns by cell. Dissociation generally removes the original tissue coordinates, and lysis prevents measuring the same intact cell a second time.

**Spatial transcriptomics** associates RNA measurements with locations in tissue. A location may contain several cells, one cell or part of a cell, depending on the technology.

The central distinction is easy to check in the output. The barcode tells you which partition the RNA came from. The copied RNA sequence identifies the gene. The UMI helps count molecules within that gene and partition. None of these labels records where the cell sat in the tissue.

## Methods and file references

- [Zheng et al. (2017). Massively parallel digital transcriptional profiling of single cells. See Figure 1 for the early instrument.](https://www.nature.com/articles/ncomms14049)
- [10x Genomics. Chromium Next GEM Single Cell 3′ v3.1 user guide. See GEM generation, barcoding and cell loading.](https://cdn.10xgenomics.com/image/upload/v1660261285/support-documents/CG000204_ChromiumNextGEMSingleCell3_v3.1_Rev_D.pdf)
- [Cell Ranger gene expression algorithm](https://www.10xgenomics.com/support/software/cell-ranger/latest/algorithms-overview/cr-gex-algorithm)
- [Cell Ranger count output files](https://www.10xgenomics.com/support/software/cell-ranger/9.0/analysis/cr-outputs-gex-overview)
- [Feature-barcode matrices and the MEX file format](https://www.10xgenomics.com/support/software/cell-ranger/latest/analysis/cr-outputs-mex-matrices)
- [AnnData matrix and metadata conventions](https://anndata.readthedocs.io/en/stable/generated/anndata.AnnData.html)
