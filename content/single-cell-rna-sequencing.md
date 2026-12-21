---
title: "Single-cell RNA sequencing"
date: 2023-06-15
---

Single-cell RNA sequencing starts with a tube of cells and ends with a table of how many RNA molecules of each gene were captured from each cell.

A sequencer may read part of the same gene three times. Those reads could come from three RNA molecules in one cell, from one molecule in each of three cells, or from three copies of a single molecule, and the gene sequence does not say which.

To tell them apart, the assay attaches two DNA labels to the RNA copies while the contents of each cell are still separate. After everything has been mixed, software uses the labels to sort the reads by cell and count distinct molecules.

> [!note] Assay used here
> The examples follow the droplet-based 10x Genomics Chromium 3′ gene expression assay, with the tag lengths of version 3.1. Other assays differ.

## Genes and messenger RNA

A gene is a region of DNA that the cell can copy into RNA, a process called **transcription**. A cell transcribes many genes at once and can make many copies of the same message. Most mature messenger RNA (mRNA) molecules in human cells end in a tail of repeated adenines, written AAAAA, which is where the assay attaches its label.

The RNA molecules present in a cell at a given time are its **transcriptome**. This assay mainly samples RNA with a poly-A tail. How much of an RNA is present depends on both its production and its breakdown, so a count measures captured abundance. It does not measure the speed of transcription or the amount of protein.

## Instruments

The cells in a tissue are first separated and suspended intact in a water-based buffer. A cell counter or microscope shows how many there are and whether they have clumped together.

![A chip partitions cells, a thermal cycler supports copying, a sequencer reads DNA, and software counts molecules.](files/single-cell-instruments.svg)

*The Chromium instrument prepares the separate reactions, and a different instrument sequences the resulting DNA. The drawings show what each one does and not what it looks like.*

The **assay** is the measurement procedure. Its **reagents** are the materials used in the reactions, including the barcoded beads, buffer and enzymes.

## Droplets

Microscopic channels in a disposable chip bring together the cell suspension, a separate stream of gel beads, and oil. The oil squeezes the water-based stream until a droplet pinches off, then surrounds the droplet and keeps it apart from its neighbors.

![Purple cells and green beads enter separate channels. Yellow oil pinches off a blue droplet containing a bead and a cell.](files/single-cell-droplet.svg)

*The ideal case, with one cell and one bead in a droplet. Many animal cells are 10–20 micrometers (µm) across and some Chromium channels are less than 100 µm wide; 1 µm is 0.001 mm. Not to scale.*

### Cell loading and doublets

If two cells enter the same droplet, their RNA can receive the same label, and the result can look like a single cell with an unusual combination of genes. This is a **doublet**. Diluting the cells makes doublets rarer but leaves most droplets without a cell. Beads enter separately, so a droplet with no cell can still contain a bead.

![Expected fraction of droplets with zero, one, two or more cells at a mean loading of 0.1](files/single-cell-loading.svg)

*Theoretical percentages for equally sized droplets, independent cell arrivals and a mean of 0.1 cells per droplet. The last bar is too small to see. About 95% of the droplets that contain a cell contain exactly one.*

> [!note]- Poisson calculation
> If λ is the mean number of cells per droplet, the probability of exactly k cells is $P(k) = e^{-\lambda} \lambda^k / k!$. At λ = 0.1, the fraction of occupied droplets with one cell is P(1) / [1 − P(0)] ≈ 0.951. Cell clumps can violate the independence assumption.

An early published system formed about 100,000 droplets per channel, with a single bead in about 80% of them. The later Chromium 3′ v3.1 kit aims to recover about 5,000 cells from 8,250 loaded, though not all of the recovered cells will necessarily pass quality checks.

## Bead primers

The green bead in the drawing is a soft, water-filled polymer mesh carrying many short synthetic DNA strands called **primers**. A primer gives an enzyme a starting point for copying RNA into DNA. These primers also contain the labels, which are fixed when the bead is manufactured.

![Three primers share cell barcode ACGT and poly-T, with different UMIs GGCA, ATCG and CCTA.](files/single-cell-bead-primers.svg)

*Each row is one continuous DNA strand from the same bead, with shortened sequences. The 3′ v3.1 assay uses a 16-base cell barcode, a 12-base unique molecular identifier (UMI) and a run of 30 T bases. Other primer segments are omitted.*

All primers on a bead share a **cell barcode**. When one cell and one bead share a droplet, that barcode labels the cell. Occasionally two beads have the same barcode, which is called a barcode collision.

The **UMI** varies from primer to primer. Within one cell and gene, it separates distinct captured molecules from copies made later, although two molecules occasionally receive the same UMI.

The run of T bases (**poly-T**) pairs with the A bases in the RNA tail, so the same kind of primer can capture messages from many different genes.

## Lysis and reverse transcription

Inside each droplet, chemicals break open the cell membrane and release the RNA (**lysis**). The gel bead dissolves and releases its primers into the same liquid.

![A primer pairs with the messenger RNA tail and reverse transcriptase extends the primer to form barcoded complementary DNA.](files/single-cell-reverse-transcription.svg)

*Reverse transcriptase extends the primer along the RNA template. The dashed line is the newly made complementary DNA (cDNA). The primer is bent only to fit the labels in the drawing.*

The barcode, UMI and copied sequence are now part of the same DNA molecule, so the droplets can be broken and the cDNA pooled. The cDNA is amplified by polymerase chain reaction (PCR) and made into a sequencing library, a collection of DNA fragments ready for the sequencer.

Reads come in pairs. One read contains the cell barcode and UMI, and the other contains a fragment of the copied RNA, usually from near its 3′ end. Software aligns that fragment to a reference genome and uses gene annotations to find the gene. A fragment can span two exons, because the cell removed the intron between them while processing the RNA. Some fragments cannot be assigned confidently to one gene.

## Counting UMIs

In this made-up example, the cells are called A, B and C. Each row is a group of read pairs already assigned to a gene, and the last column is the number of times the sequencer saw that combination.

| Cell | Gene | UMI | Read pairs |
| --- | :-: | :-: | :-: |
| A | CD3D | ==GGCA== | 2 |
| A | CD3D | ==ATCG== | 1 |
| A | ACTB | CCTA | 1 |
| B | MS4A1 | GGCA | 4 |
| B | ACTB | TGAC | 2 |
| C | ACTB | GGCA | 1 |

For gene CD3D in cell A, two read pairs carry GGCA and one carries ATCG. Each UMI is counted once, so three read pairs give a count of two. GGCA also appears in other cells and genes, where it is counted separately. Real pipelines also correct likely sequencing errors.

### Count matrix

| Gene | Cell A | Cell B | Cell C |
| --- | :-: | :-: | :-: |
| CD3D | ==2== | 0 | 0 |
| MS4A1 | 0 | 1 | 0 |
| ACTB | 1 | 1 | 1 |

The eleven read pairs become six counted molecules in five nonzero entries. A zero means that no molecule of that gene was detected in that cell. A rare message may have been present but missed.

> [!note] Reads and molecules
> Cell A has three counted molecules from two genes. Cell B has more read pairs, six, but only two counted molecules. More reads do not necessarily mean more original RNA.

## Output files

A sequencing facility may supply paired **FASTQ** files, which contain sequences and quality scores. Processed data often come as a directory like this one from `cellranger count`, with names that vary by pipeline and version.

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

The web summary and CSV report metrics such as estimated cell count, mean reads per cell and median genes per cell. The raw matrix includes background barcodes, while the filtered matrix keeps only the barcodes that the software identifies as cells. The filtered matrix still contains integer counts and may include doublets or damaged cells. The HDF5 file (.h5) is a compact alternative to the three compressed files.

### Matrix files

A full table for 5,000 cells and 20,000 genes has 100 million positions. Most are zero, so the Matrix Market format stores only the nonzero entries. The actual number of features depends on the reference and can include noncoding genes.

`features.tsv.gz` lists the row labels in order. For gene expression, the three fields are the gene identifier (often an Ensembl ID in human data), gene name and feature type.

```text
ENSG00000167286  CD3D   Gene Expression
ENSG00000156738  MS4A1  Gene Expression
ENSG00000075624  ACTB   Gene Expression
```

`barcodes.tsv.gz` lists the column labels in order. The made-up barcodes below stand for cells A, B and C. The suffix identifies a partition group within the analysis and does not encode a donor or a UMI.

```text
ACGTACGTACGTACGT-1
TGCATGCATGCATGCA-1
GATCGATCGATCGATC-1
```

`matrix.mtx.gz` contains the counts. The first numeric line after the header gives the number of rows, columns and nonzero entries. Each line after that is a row index, a column index and a count, with indices starting at one.

```text
%%MatrixMarket matrix coordinate integer general
3 3 5
1 1 2
2 2 1
3 1 1
3 2 1
3 3 1
```

The line `1 1 2` is row 1 (CD3D), column 1 (cell A), count 2, which is the highlighted entry in the count matrix above.

## Metadata

The three count files do not record the donor, tissue, treatment or cell type. That information has to be joined from other sources.

| Level | Example fields | Where they come from |
| --- | --- | --- |
| Run or library | Library ID, assay version, read depth, reference genome, software version | Lab records and pipeline reports |
| Sample | Sample ID, donor ID, tissue, condition, collection time, batch | Study records or a sample sheet |
| Cell | Barcode, total UMIs, genes detected, fraction of mitochondrial counts | Barcode list and calculations on the matrix |
| Gene | Gene ID, symbol, feature type | Reference annotation and feature list |
| Analysis | Doublet score, cluster, proposed cell type | Downstream software and biological interpretation |

### Cell metadata for the example

Suppose all three cells came from sample S1 in library L1. The counts below come from the three-gene matrix above. Real cells usually have many more detected genes.

| Cell | Sample | Library | UMIs | Genes |
| --- | :-: | :-: | :-: | :-: |
| A | S1 | L1 | 3 | 2 |
| B | S1 | L1 | 2 | 2 |
| C | S1 | L1 | 1 | 1 |

Total UMIs are the sum of a matrix column, and detected genes are the number of nonzero entries in it. In a full dataset, the mitochondrial fraction is the UMIs from mitochondrial genes divided by the total. An unusually high fraction can indicate damage, but typical values vary by tissue.

Barcode sequences can recur between independent runs, so combined datasets need the library or capture identifier together with the barcode. If several donors share one capture, assigning a donor to each cell requires additional evidence.

> [!note] Cell Ranger and AnnData orientation
> Cell Ranger stores features in rows and barcodes in columns. AnnData, a common analysis format, has cells in rows and genes in columns, with cells described in `obs` and genes in `var`. `X` may hold counts or transformed values, so check before reading an entry as a molecule count.

## Bulk, single-cell and spatial

Bulk RNA sequencing measures a pooled sample. A signal can come from a few cells expressing a gene strongly or from many cells expressing it weakly.

Droplet single-cell RNA sequencing can tell those two cases apart. However, separating the cells generally loses their positions in the tissue, and lysis means the same intact cell cannot be measured again.

Spatial transcriptomics links RNA measurements to locations in tissue. Depending on the technology, a location may contain several cells, one cell or part of a cell.

## References

- [Zheng et al. (2017). Massively parallel digital transcriptional profiling of single cells. See Figure 1 for the early instrument.](https://www.nature.com/articles/ncomms14049)
- [10x Genomics. Chromium Next GEM Single Cell 3′ v3.1 user guide. See GEM generation, barcoding and cell loading.](https://cdn.10xgenomics.com/image/upload/v1660261285/support-documents/CG000204_ChromiumNextGEMSingleCell3_v3.1_Rev_D.pdf)
- [Cell Ranger gene expression algorithm](https://web.archive.org/web/20230506024506/https://support.10xgenomics.com/single-cell-gene-expression/software/pipelines/latest/algorithms/overview)
- [Cell Ranger count output files](https://web.archive.org/web/20230609153249/https://support.10xgenomics.com/single-cell-gene-expression/software/pipelines/latest/output/gex-outputs)
- [Feature-barcode matrices and the MEX file format](https://web.archive.org/web/20230614080431/https://support.10xgenomics.com/single-cell-gene-expression/software/pipelines/latest/output/matrices)
- [AnnData matrix and metadata conventions](https://web.archive.org/web/20230513170007/https://anndata.readthedocs.io/en/stable/generated/anndata.AnnData.html)
