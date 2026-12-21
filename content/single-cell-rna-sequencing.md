---
title: "Single-Cell RNA Sequencing"
date: 2023-06-15
---

Nearly all the cells in a body carry the same genes, but each cell type transcribes a different set of them into RNA, and in different amounts. A gene that is being transcribed is said to be **expressed**. The number of messenger RNA (mRNA) molecules from a gene in a cell is a measure of how strongly the cell expresses it. If we grind up a piece of tissue and measure all of its RNA together, we get the average expression over all the cells, and a rare cell type can go unnoticed. Single-cell RNA sequencing estimates the number of mRNA molecules from each gene in each cell.

Thousands of cells are sequenced together, since preparing and sequencing them one at a time would be slow and expensive. We therefore need a way to tell which cell each piece of RNA came from. A single cell also contains very little RNA, so it is converted to DNA and copied many times before sequencing, and we need a way to avoid counting the copies as separate molecules.

> [!note] Assay used here
> The examples use the 10x Genomics Chromium 3′ gene expression assay, version 3.1, which separates cells into droplets. Barcode and UMI lengths differ in other assays.

## Counting reads

Suppose we break open all the cells in one tube, copy the RNA into DNA, sequence it and count the reads for each gene. For a made-up example with three genes and three cells, the read counts are:

| Gene | Reads |
| --- | :-: |
| CD3D | 3 |
| MS4A1 | 4 |
| ACTB | 4 |

This is bulk sequencing. The three CD3D reads could all be from one cell, or from three different cells.

If the RNA from each cell gets its own DNA label before the cells are mixed, the reads can be sorted by cell afterwards. The label is called a **cell barcode**. For the same reads:

| Gene | Cell A | Cell B | Cell C |
| --- | :-: | :-: | :-: |
| CD3D | 3 | 0 | 0 |
| MS4A1 | 0 | 4 | 0 |
| ACTB | 1 | 2 | 1 |

MS4A1 has the highest count here, but its four reads are all copies of one RNA molecule. We cannot correct for this by dividing by an average number of copies, since some molecules are copied and read more often than others.

A second label, the **unique molecular identifier** (UMI), is attached to each molecule before it is copied. Reads with the same cell, gene and UMI are copies of one molecule and are counted once, which brings MS4A1 in cell B down from 4 to 1.

## Genes and messenger RNA

A gene is a region of DNA that the cell can copy into RNA, a process called **transcription**. The steps from gene to protein are described in [[central-dogma|How Cells Read the Genome]]. A cell transcribes many genes at once and can make many RNA molecules from the same gene. Most mature mRNA molecules in human cells end in a tail of repeated adenines, written AAAAA, which is where the assay attaches its label.

The RNA molecules present in a cell at a given time are its **transcriptome**. This assay mainly samples RNA with a poly-A tail. How much of an RNA is present depends on how fast it is made and how fast it breaks down, so a count cannot be read as a rate of transcription. It also says little directly about the amount of protein.

## Instruments

The cells in a tissue are first separated and suspended intact in a water-based buffer. A cell counter or microscope shows how many there are and whether they have clumped together.

![A chip partitions cells, a thermal cycler supports copying, a sequencer reads DNA, and software counts molecules.](files/single-cell-instruments.svg)

*The Chromium instrument prepares the separate reactions, and a different instrument sequences the resulting DNA. The drawings are symbols, not pictures of the machines.*

The **assay** is the measurement procedure. Its **reagents** are the materials used in the reactions, including the barcoded beads, buffer and enzymes.

## Droplets

Microscopic channels in a disposable chip bring together the cell suspension, a separate stream of gel beads, and oil. The oil squeezes the water-based stream until a droplet pinches off, then surrounds the droplet and keeps it apart from its neighbors.

![Purple cells and green beads enter separate channels. Yellow oil pinches off a blue droplet containing a bead and a cell.](files/single-cell-droplet.svg)

*The ideal case, with one cell and one bead in a droplet. Many animal cells are 10–20 micrometers (µm) across and some Chromium channels are less than 100 µm wide; 1 µm is 0.001 mm. Not to scale.*

### Cell loading and doublets

If two cells enter the same droplet, their RNA can receive the same label, and the result can look like a single cell with an unusual combination of genes. This is a **doublet**. Diluting the cells makes doublets rarer but leaves most droplets without a cell. Beads enter separately, so a droplet with no cell can still contain a bead.

![Expected fraction of droplets with zero, one, two or more cells at a mean loading of 0.1](files/single-cell-loading.svg)

*Theoretical percentages for equally sized droplets, independent cell arrivals and a mean of 0.1 cells per droplet. The last bar is too small to see. About 95% of the droplets that contain a cell contain exactly one.*

The percentages come from the Poisson distribution. Suppose there are $D$ droplets and $N$ cells, and each cell lands in a droplet at random. A given droplet receives any one cell with probability $1/D$, so it receives $\lambda = N/D$ cells on average. When $D$ is large, the probability of exactly $k$ cells is

$$
P(k) = \frac{\lambda^k e^{-\lambda}}{k!}
$$

Here $\lambda^k$ comes from $k$ separate cells arriving. The order in which they arrive does not matter, so we divide by $k!$. The factor $e^{-\lambda}$ is the probability that no other cell arrives, and without it the probabilities would not add up to 1.

Empty droplets are discarded later, so the doublet rate that matters is the fraction of occupied droplets with more than one cell:

$$
1 - \frac{P(1)}{1 - P(0)} = 1 - \frac{\lambda e^{-\lambda}}{1 - e^{-\lambda}}
$$

| $\lambda$ | Empty | One cell | Doublets |
| :-: | :-: | :-: | :-: |
| 0.05 | 95.1% | 4.8% | 2.5% |
| 0.1 | 90.5% | 9.0% | 4.9% |
| 0.3 | 74.1% | 22.2% | 14.3% |
| 1 | 36.8% | 36.8% | 41.8% |

The last column is the share of occupied droplets with more than one cell. For small $\lambda$ it is close to $\lambda/2$.

Loading more cells wastes fewer droplets and beads but gives more doublets. The formula assumes that cells arrive independently, so the real doublet rate is higher when cells stick together.

An early published system formed about 100,000 droplets per channel, with a single bead in about 80% of them. The later Chromium 3′ v3.1 kit aims to recover about 5,000 cells from 8,250 loaded, though not all of the recovered cells will necessarily pass quality checks.

## Bead primers

The green bead in the drawing is a soft, water-filled polymer mesh carrying many short synthetic DNA strands called **primers**. A primer gives an enzyme a starting point for copying RNA into DNA. These primers also contain the labels, which are fixed when the bead is manufactured.

![Three primers share cell barcode ACGT and poly-T, with different UMIs GGCA, ATCG and CCTA.](files/single-cell-bead-primers.svg)

*Each row is one continuous DNA strand from the same bead, with shortened sequences. The 3′ v3.1 assay uses a 16-base cell barcode, a 12-base UMI and a run of 30 T bases. Other primer segments are omitted.*

All primers on a bead share a cell barcode. When one cell and one bead share a droplet, that barcode labels the cell. Occasionally two beads have the same barcode, which is called a barcode collision.

The UMI varies from primer to primer. Within one cell and gene, it separates distinct captured molecules from copies made later, although two molecules occasionally receive the same UMI.

The run of T bases (**poly-T**) pairs with the A bases in the RNA tail, so the same kind of primer can capture mRNA from many different genes.

## Lysis and reverse transcription

Inside each droplet, chemicals break open the cell membrane and release the RNA (**lysis**). The gel bead dissolves and releases its primers into the same liquid.

![A primer pairs with the messenger RNA tail and reverse transcriptase extends the primer to form barcoded complementary DNA.](files/single-cell-reverse-transcription.svg)

*Reverse transcriptase extends the primer along the RNA template. The dashed line is the newly made complementary DNA (cDNA). The primer is bent only to fit the labels in the drawing.*

The barcode, UMI and copied sequence are now part of the same DNA molecule, so the droplets can be broken and the cDNA pooled. The cDNA is amplified by polymerase chain reaction (PCR) and made into a sequencing library, a collection of DNA fragments ready for the sequencer.

Reads come in pairs. One read contains the cell barcode and UMI, and the other contains a fragment of the copied RNA, usually from near its 3′ end. Software aligns that fragment to a reference genome and uses gene annotations to find the gene. A fragment can span two exons, because the cell removed the intron between them while processing the RNA. Some fragments cannot be assigned confidently to one gene.

## Counting UMIs

These are the reads behind the tables at the start, now with their UMIs. Each row is a group of read pairs already assigned to a gene, and the last column is the number of times the sequencer saw that combination.

| Cell | Gene | UMI | Read pairs |
| --- | :-: | :-: | :-: |
| A | CD3D | ==GGCA== | 2 |
| A | CD3D | ==ATCG== | 1 |
| A | ACTB | CCTA | 1 |
| B | MS4A1 | GGCA | 4 |
| B | ACTB | TGAC | 2 |
| C | ACTB | GGCA | 1 |

For gene CD3D in cell A, two read pairs carry GGCA and one carries ATCG. Each UMI is counted once, so three read pairs give a count of two. GGCA also appears in other cells and genes, where it is counted separately.

### Count matrix

| Gene | Cell A | Cell B | Cell C |
| --- | :-: | :-: | :-: |
| CD3D | ==2== | 0 | 0 |
| MS4A1 | 0 | 1 | 0 |
| ACTB | 1 | 1 | 1 |

The eleven read pairs become six counted molecules in five nonzero entries. A zero means that no molecule of that gene was detected in that cell. It may still have been present.

> [!note] Reads and molecules
> Cell A has four read pairs and three counted molecules. Cell B has six read pairs but only two counted molecules.

### Primers with a part missing

| Missing | Result in the example |
| --- | --- |
| Cell barcode | CD3D 2, MS4A1 1, ACTB 3. These are correct totals, but not per cell. |
| UMI | Copies are counted as molecules. MS4A1 in cell B is 4 instead of 1, and CD3D in cell A is 3 instead of 2. |
| Poly-T | The primer does not bind the RNA tail, so almost nothing is copied. |

### Python code

```python
import numpy as np
from scipy.sparse import coo_matrix

# (cell, gene, UMI, read pairs), the table above
rows = [
    ("A", "CD3D", "GGCA", 2),
    ("A", "CD3D", "ATCG", 1),
    ("A", "ACTB", "CCTA", 1),
    ("B", "MS4A1", "GGCA", 4),
    ("B", "ACTB", "TGAC", 2),
    ("C", "ACTB", "GGCA", 1),
]
genes = ["CD3D", "MS4A1", "ACTB"]
cells = ["A", "B", "C"]

# one entry per read pair, as they come off the sequencer: 11 of them
reads = [(c, g, u) for c, g, u, n in rows for _ in range(n)]
# one entry per (cell, gene, UMI): 6 of them
molecules = set(reads)

def matrix(items):
    i = [genes.index(g) for c, g, u in items]
    j = [cells.index(c) for c, g, u in items]
    ones = np.ones(len(items), int)
    shape = (len(genes), len(cells))
    # coo_matrix adds up repeated (i, j) positions
    return coo_matrix((ones, (i, j)), shape=shape)

# both have shape (3 genes, 3 cells)
by_read = matrix(reads).toarray()          # sums to 11
by_molecule = matrix(molecules).toarray()  # sums to 6

print(by_read)
print(by_molecule)
```

`by_read` is the second table in this post and `by_molecule` is the count matrix above. The `set` removes the copies by keeping one of each (cell, gene, UMI) combination.

Several mistakes here run without an error. If rows and columns are swapped, this example still has the shape (3, 3). `by_molecule.sum(axis=0)` correctly gives 3, 2 and 1 molecules for cells A, B and C, while `sum(axis=1)` gives 2, 1 and 3, which are the totals per gene. With real data the shape usually gives it away.

`coo_matrix` adds up repeated positions. If you fill an array in a loop with `m[i, j] = 1` instead, repeats are overwritten and CD3D in cell A becomes 1.

The matrix file described below numbers its rows and columns from 1, while Python starts at 0. `scipy.io.mmread` converts them. If you split the lines yourself and forget to subtract 1, the counts can end up on the wrong gene and the wrong cell.

Cell Ranger also writes a raw and a filtered matrix in the same format. The raw one has columns for empty droplets too, so averages per cell come out far too low if you load it by mistake.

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

## Sources of error

Most RNA molecules in a cell are never captured. Zheng et al. (2017) added known amounts of control RNA to the early instrument and estimated that 6.7–8.1% of the molecules were counted. The percentage is different for later kits. If each molecule is captured independently with probability $p$, a gene with $m$ molecules in a cell is missed completely with probability

$$
P(\text{count} = 0) = (1 - p)^m
$$

With $p = 0.07$ and $m = 10$, that is 0.48, so a gene with ten molecules in the cell has a count of zero about half the time. Deeper sequencing does not bring those molecules back, because they were lost before sequencing. Expression is therefore usually compared between groups of similar cells.

Damaged cells release RNA into the suspension, and every droplet takes in a little of this **ambient RNA**. Cells then get low counts for genes they do not express. In a mixture of human and mouse cells, Zheng et al. found that on average 0.9% of the UMIs in a cell came from the other species. SoupX estimates the ambient RNA from the empty droplets in the raw matrix and corrects for it.

A sequencing error in a UMI looks like an extra molecule. When two UMIs in the same cell and gene differ by one base, Cell Ranger changes the one with fewer reads to match the other. Two molecules can also have the same UMI by chance and be counted as one. Twelve bases give $4^{12}$, or about 16.8 million, possible UMIs. If they are all equally likely, $n$ molecules of one gene in one cell lose about $n^2 / (2 \cdot 4^{12})$ to repeated UMIs, which is 0.03 molecules for $n = 1{,}000$ and 3 for $n = 10{,}000$.

Doublets are still in the filtered matrix, since a droplet with two cells usually has one barcode. A doublet of two different cell types can be mistaken for a new cell type.

## Bulk, single-cell and spatial

Bulk RNA sequencing measures a pooled sample. A signal can come from a few cells expressing a gene strongly or from many cells expressing it weakly.

Single-cell sequencing can tell those two cases apart, but the positions of the cells in the tissue are generally lost when they are separated. Each cell is destroyed by lysis, so it can only be measured once.

Spatial transcriptomics links RNA measurements to locations in tissue. Depending on the technology, a location may contain several cells, one cell or part of a cell.

## References

- [Zheng et al. (2017). Massively parallel digital transcriptional profiling of single cells. See Figure 1 for the early instrument.](https://www.nature.com/articles/ncomms14049)
- [10x Genomics. Chromium Next GEM Single Cell 3′ v3.1 user guide. See GEM generation, barcoding and cell loading.](https://cdn.10xgenomics.com/image/upload/v1660261285/support-documents/CG000204_ChromiumNextGEMSingleCell3_v3.1_Rev_D.pdf)
- [Young and Behjati (2020). SoupX removes ambient RNA contamination from droplet-based single-cell RNA sequencing data.](https://pmc.ncbi.nlm.nih.gov/articles/PMC7763177/)
- [Cell Ranger gene expression algorithm](https://web.archive.org/web/20230506024506/https://support.10xgenomics.com/single-cell-gene-expression/software/pipelines/latest/algorithms/overview)
- [Cell Ranger count output files](https://web.archive.org/web/20230609153249/https://support.10xgenomics.com/single-cell-gene-expression/software/pipelines/latest/output/gex-outputs)
- [Feature-barcode matrices and the MEX file format](https://web.archive.org/web/20230614080431/https://support.10xgenomics.com/single-cell-gene-expression/software/pipelines/latest/output/matrices)
- [AnnData matrix and metadata conventions](https://web.archive.org/web/20230513170007/https://anndata.readthedocs.io/en/stable/generated/anndata.AnnData.html)
