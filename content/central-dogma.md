---
title: "How Cells Read the Genome"
subtitle: "An Introduction to Molecular Biology for Machine Learning Researchers"
date: 2023-05-16
---

When you eat an egg, your digestive system breaks its proteins into amino acids. Some of those amino acids enter your blood and make their way into developing red blood cells. There they can become part of hemoglobin, the protein that carries oxygen. The order in which the amino acids were joined in the egg has been lost. Where does the order for hemoglobin come from?

A developing red blood cell keeps its DNA in the nucleus. It copies a stretch of that DNA into RNA and sends the finished RNA through a pore in the two membranes that enclose the nucleus. In the fluid outside the nucleus, called the **cytosol**, a molecular machine called a **ribosome** uses the RNA to build a chain. The building blocks arrive through transport proteins in the cell membrane or come from within the cell.

![Two routes meet at a ribosome. Amino acids reach the cytosol through digestion and transport, and messenger RNA reaches it from the nucleus.](files/dna-intro-pathways.svg)

*The solid arrows follow amino acids. The dashed arrows follow the sequence as it is copied and carried by messenger RNA. The messenger RNA itself crosses the nuclear envelope, but its atoms do not become part of the protein. The amino acid carrier, called transfer RNA, appears again when we follow the ribosome.*

We will follow one of hemoglobin's chains, **beta-globin**, from its sequence in DNA to the assembled protein. That path connects three kinds of data a machine learning researcher may encounter: DNA sequences indexed by genomic position, RNA measurements indexed by gene and cell, and protein sequences whose residues occupy positions in three-dimensional space.

## Part 1. Proteins and the information to make them

### What is a protein?

We can get some idea of what a protein is by following one chain in the folded structure below. The chain is **beta-globin**, one of the components of adult hemoglobin. Imagine lifting it out and stretching it so the links sit in one row. The chain is made of smaller units joined by chemical bonds. Each of those units came from a molecule called an amino acid. A newly made human beta-globin chain contains 147 residues. The cell removes the first methionine as the chain matures, so the beta-globin in adult hemoglobin has 146. The folded structure in the next figure is the mature chain. The stretched row below it represents the newly made chain. [UniProt P68871](https://www.uniprot.org/uniprotkb/P68871/entry), [PDB 1A3N](https://www.rcsb.org/structure/1A3N).

![Mature folded beta-globin beside assembled hemoglobin, and the newly made beta-globin chain drawn stretched out below.](files/dna-intro-protein.svg)

*The folded figures share a 2 nm scale bar. One nanometer is a billionth of a meter. The ribbons follow the backbones through space, and the small rust-colored structures are hemes. The stretched row has its own 10 nm scale bar. Taking about 0.36 nm per residue for an extended backbone gives $147 \times 0.36\,\mathrm{nm} \approx 53\,\mathrm{nm}$, or about 50 nm for the newly made chain. Stretching is a way to compare lengths. In the cell, the chain can begin folding while it is still being made.* [Contour-length estimate used in single-molecule experiments](https://pmc.ncbi.nlm.nih.gov/articles/PMC5000074/).

The stretched chain has the same kind of backbone all along it. What varies at each position, and how can a change at one position affect such a compact object? To answer that we need to look at how amino acids connect.

### What is an amino acid?

To understand how the chain forms, look for the shared atoms in the drawing. To understand what can change when a residue is substituted, look for the part that differs between amino acids.

![The central carbon of an amino acid is attached to an amino group, a carboxyl group, hydrogen, and a variable side chain.](files/dna-amino-acid.svg)

*Each line is a covalent bond, in which atoms share electrons. Two lines show two shared pairs. C is carbon, H is hydrogen, N is nitrogen, O is oxygen and S is sulfur. When several atoms are written together, a label such as CH₃ groups a carbon and its three attached hydrogens.*

Start with the central carbon. Going to the left in the drawing, it is attached to an **amino group**, whose nitrogen helps make the link to the previous residue. Going to the right, it is attached to a **carboxyl group**, whose carbon helps make the link to the next residue. The other two bonds connect to a hydrogen and to the **side chain**, shown as R. The side chain gives the residue its identity. Glycine has H for R, so it has two hydrogens attached to the central carbon. Proline has a side chain that curves back and bonds to the amino nitrogen, forming a ring.

A protein is assembled in water, and the way these molecules interact with water will matter when we examine the folded chain. The neutral drawings show which atoms are attached. In cell fluid a typical free amino acid carries opposite charges at the two linking groups. The amino group can accept a proton, leaving a positive charge. The carboxyl group can give up a proton, leaving a negative charge. A proton here is the positively charged nucleus of a hydrogen atom. Some side chains can carry a charge of their own. That charge can remain when the other groups are joined into the backbone.

![Four amino acids with their shared parts in blue and their different side chains in amber.](files/dna-amino-acids-four.svg)

*The blue part shows the scaffold used for joining, and the amber part shows what takes the place of R. The diagram draws the neutral form and labels the charged side chain of glutamate in the cell.*

Look particularly at valine and glutamate, the molecules we will compare in the sickle cell example. Valine's amber part is made of carbon and hydrogen. Glutamic acid’s side chain has two CH₂ groups followed by a carboxyl group. In the cell that group usually loses a proton. We call the resulting charged form glutamate. Valine therefore exposes a chemically different surface to water. At the other end of the comparison, glycine projects only a hydrogen and alanine projects a CH₃ group. All four can be assembled using the same links. [Molecular Biology of the Cell, protein structure](https://www.ncbi.nlm.nih.gov/books/NBK26830/).

### How are amino acids joined?

To make a chain, join the carboxyl carbon of one amino acid to the amino nitrogen of the next. The side chains are left attached to their own central carbons.

![Methionine and valine drawn separately, then as a two-residue chain with the new peptide bond highlighted.](files/dna-peptide-bond.svg)

*The first two amino acids of newly made beta-globin. The drawing compares the free amino acids with the joined product. The circled OH and H account for the difference in composition between those two descriptions. In the ribosome, the starting materials are already attached to RNA carriers, and the transfer itself does not release a molecule of water.*

The new link is a **peptide bond**. The two-residue product still has an amino end and a carboxyl end, so the chain can grow beyond valine. On repeating that join, the same path of nitrogen, central carbon and carboxyl carbon is repeated along the chain. This path is the **backbone**. The side chains branch off from it. The shared linking groups change chemically as they make peptide bonds, so residues in the middle of a chain do not carry the two charges that those groups bear in a free amino acid. Side-chain charges, such as glutamate's, can still be present.

There is a physical difference between bending a chain and cutting it. Bending can bring two side chains into contact without changing any peptide bonds. Heating an egg can disrupt many of the contacts that hold each protein in its folded shape, and the exposed chains can stick together. Digestive enzymes cut the peptide bonds themselves. That releases pieces small enough to be further broken down or absorbed. The ribosome makes the same kind of bond in the opposite direction of this change, by joining residues. The mechanism involves two tRNAs and will be shown in Part 5. [Peptide transfer mechanism](https://pmc.ncbi.nlm.nih.gov/articles/PMC1810234/).

### How can a protein be written as a sequence?

Because the backbone repeats, we can record the residue order as a sequence of letters. We write the letter at the amino end first, and then follow the peptide bonds toward the carboxyl end. Each of the 20 amino acids has a conventional one-letter symbol, for example G for glycine, A for alanine and V for valine. The table below gives the symbols used for the first ten positions of beta-globin.

![The first four amino acids of a new beta-globin chain drawn as atoms, methionine, valine, histidine and leucine, joined by peptide bonds, with their names, their one-letter symbols M, V, H and L, and the Python string that begins MVHL](files/dna-chain-to-string.svg)

*The beginning of a newly made beta-globin chain at four levels of description. In the chain, CH and CH₂ stand for a carbon atom with one or two hydrogen atoms, and NH for a nitrogen atom with one. In the ring of histidine, the corners without a letter are carbon atoms, whose hydrogens are left out. The dashed line is where the chain continues with 143 more amino acids.*

The first ten amino acids of a newly made beta-globin chain are the following.

| Position | Amino acid | Symbol |
| :-: | --- | :-: |
| 1 | Methionine | M |
| 2 | Valine | V |
| 3 | Histidine | H |
| 4 | Leucine | L |
| 5 | Threonine | T |
| 6 | Proline | P |
| 7 | Glutamic acid | E |
| 8 | Glutamic acid | E |
| 9 | Lysine | K |
| 10 | Serine | S |

In a computer program, we could represent this portion of the protein as a string.

```python
beta_globin_prefix = "MVHLTPEEKS"
```

Each character stands for one amino acid in the chain, that is, for one central carbon with its hydrogen, its share of the backbone, and the side chain that the letter names. The string leaves out everything that is the same at every position and keeps only what differs, which is the kind of side chain and its place in the order. That two letters are neighbors in the string means that the two amino acids are joined by a peptide bond. The first character represents the residue at the amino end. The sequence alone leaves open how the chain folds and which other molecules it binds.

The complete chain initially contains 147 amino acids. To manufacture one copy of it, a cell must join those 147 amino acids in exactly this order.

### Why does the order matter?

Why does the order matter once the bonds are in place? The chain can bend at many points. Bending brings into contact residues that are far apart in the written sequence. In a soluble protein like beta-globin, several kinds of side chains tend to end up buried. Valine and leucine have side chains made only of carbon and hydrogen. They make few favorable contacts with water, so arrangements that expose less of them to water tend to be favored. Such side chains are called **hydrophobic**. Charged groups such as the one on glutamate can interact with water and are often exposed. Contacts within the chain, including between backbone groups, also favor some arrangements over others. The positions of all those groups along the chain help determine which fold is stable. [Molecular Biology of the Cell, protein structure](https://www.ncbi.nlm.nih.gov/books/NBK26830/).

A folded beta-globin chain has a pocket for **heme**, a small molecule containing an iron atom. Oxygen binds at the iron. Adult hemoglobin contains two beta-globin chains and two alpha-globin chains, each with a heme. The protein's function depends on how the chains and the hemes fit together. It also depends on which side chains are exposed on the outside, where they can contact other molecules. [PDB 1A3N](https://www.rcsb.org/structure/1A3N).

### One wrong amino acid

The beta-globin in sickle hemoglobin, called HbS, has valine where the usual chain has glutamate. The change is at position 7 in the newly made chain and position 6 in the mature chain. That residue lies on the surface of beta-globin. Replacing it changes a small patch that was charged and exposed to water into a hydrophobic patch. The overall globin fold is much the same. The important difference is how the surfaces of two hemoglobin molecules can now meet.

Hemoglobin changes shape slightly when it releases oxygen. In the deoxygenated state, a pocket on one HbS molecule can accept the new valine on a neighboring molecule. The pocket is formed in part by the side chains of phenylalanine and leucine. The same contact recurs between successive molecules, and further contacts hold several strands together in a long fiber. Many such fibers can form inside one red blood cell. They resist bending and interfere with the cell's ability to change shape. As bundles of fibers lengthen inside that small volume, they push against the cell membrane and stretch its outline. In some cells the resulting curve resembles a sickle. These stiffened cells have trouble squeezing through narrow blood vessels. [Harrington et al., deoxygenated HbS structure](https://www.rcsb.org/structure/2HBS), [Garrell et al., fiber cross sections](https://doi.org/10.1073/pnas.76.3.1140), [Ferrone, pressure exerted by HbS fibers](https://pubmed.ncbi.nlm.nih.gov/28510163/).

![From a sequence substitution to cell deformation. A valine on one deoxygenated hemoglobin contacts a pocket on another. Repeated contacts form fibers inside red blood cells.](files/dna-intro-sickle.svg)

*Read down from the sequence to the contact between two HbS molecules, the fiber, and the red blood cell. The circle marks the contact that is enlarged below. In the inset, red marks the valine and green marks the pocket on the other molecule. The molecule, contact, fiber and cell views have separate scale bars. The blue fibers inside the cell are enlarged for visibility.*

The substitution changes one kind of molecule. The stretch of DNA that provides the beta-globin sequence is the **HBB** gene. Whether a person develops sickle cell disease also depends on which variant they carry in their other copy of HBB. Someone with one usual HBB copy and one HbS copy generally has sickle cell trait. In Part 5 we will find the one DNA base that changes the amino acid. [GeneReviews, Sickle Cell Disease](https://ncbi.nlm.nih.gov/sites/books/NBK1377/?report=reader).

We can give a cell free valine and free glutamate. The choice of which one is placed at position 7 depends on a sequence elsewhere in the cell. We can now ask how much of that sequence is already specified by the ingredients.

### Where do the instructions come from?

Suppose we supply a cell with all 20 standard amino acids. We have given it the materials for beta-globin, and also the materials for thousands of other proteins. Our question is what additional information specifies the order.

First consider four positions and a bowl that contains methionine (M), glutamate (E) and two valines (V). Choose the two positions occupied by V. There are six possibilities: 1 and 2, 1 and 3, 1 and 4, 2 and 3, 2 and 4, or 3 and 4. For each choice, E and M can occupy the other two positions in either order. That gives twelve possible strings. For example, choosing the middle positions for the valines gives `MVVE` and `EVVM`.

We can get the same count in a way that works for a longer chain. Temporarily write $V_1$ and $V_2$ on the two valines. With all four molecules labeled there are $4! = 24$ orders. But every fixed sequence occurs twice on that list, one time for each way to swap the two valine labels. The true sequence count is $4!/2! = 12$. If there were also two glutamates, their labels could be swapped independently. We would divide by two again.

Now give the cell exactly the composition of beta-globin. Sequencing the precursor gives the following counts.

| Residue | Count | Residue | Count | Residue | Count | Residue | Count |
| --- | ---: | --- | ---: | --- | ---: | --- | ---: |
| V | 18 | H | 9 | S | 5 | W | 2 |
| L | 18 | E | 8 | R | 3 | C | 2 |
| A | 15 | F | 8 | Y | 3 | I | 0 |
| G | 13 | T | 7 | Q | 3 | N | 6 |
| K | 11 | P | 7 | M | 2 | D | 7 |

*Counts of the amino acids in the 147-residue precursor. The initial methionine is included. [UniProt P68871](https://rest.uniprot.org/uniprotkb/P68871.fasta).*

Think of labeling every molecule in the container. The numerator $147!$ counts all orders of those labels. Number the 20 amino acid types by $i=1,\ldots,20$, and let $n_i$ be the count of type $i$ in the table. The $n_i!$ permutations of those labels all give the same sequence. The product $\prod_i n_i!$ multiplies these duplicate counts over the 20 types, because you can swap valine labels, leucine labels, and so on independently. A type absent from the chain contributes $0!=1$, the single way to arrange no labels. Dividing by the duplicate count gives $N_{\rm composition}$, the number of different sequences with this composition.

$$
N_{\rm composition}=\frac{147!}{\prod_i n_i!}.
$$

What do we gain by taking a logarithm? Imagine that I know the order and you know the composition. If we agree on a numbered list of possible orders, I can give you the index of the sequence. One bit doubles the number of indices we can distinguish. With the four-residue mixture, twelve choices have log size $\log_2 12 \approx 3.58$ bits. Sending one index with a fixed number of binary digits takes four whole bits, because eight indices are too few and sixteen are enough. The log size gives us a way to compare the two choice sets even when both sets are too large to list.

Here is the same calculation for beta-globin. It uses the protein sequence recorded for HBB, with the initial methionine still in place.

```python
from collections import Counter
from math import factorial, prod, log2

beta_globin = (
    "MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDL"
    "STPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLH"
    "VDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH"
)
counts = Counter(beta_globin)
orders = factorial(len(beta_globin)) // prod(factorial(n) for n in counts.values())

f"{orders:.2e}"                  # '1.15e+161'
log2(orders)                     # 535.0316766840207
log2(20**147) - log2(orders)     # 100.29175326442157
```

We find about $1.15\times10^{161}$ possible orders, so the set has log size $\log_2 N_{\rm composition}\approx535.03$ bits. One fixed-width index into it would take 536 whole bits. For comparison, if we know only the length, there are $20$ choices at each position, including the first and last. There are $20^2=400$ possible two-letter strings and $20^{147}\approx1.78\times10^{191}$ strings of length 147. Its log size is $\log_2(20^{147})=147\log_2 20\approx635.32$ bits. Subtracting the log size with the known composition, $635.32-535.03\approx100.29$ bits, measures how much the candidate set shrinks in this calculation.

This compares possible orders in a counting model. A great many of these sequences would fold differently or fail to do beta-globin's job. The calculation neither tells us how a cell chooses amino acids nor how many bits of genomic sequence control the finished protein's abundance or shape. Its biological point is that supplying the same number of each ingredient still leaves the order to be specified.

For beta-globin, the cell stores the order in DNA. The DNA uses a different set of building blocks. During protein production, those building blocks stay in the nucleotide chains while the amino acids are assembled according to the sequence they carry. We can locate these two supplies on the map of a cell before examining DNA itself.

### A brief tour of a human cell

Imagine that we could shrink ourselves down to a few nanometers, about the size of a hemoglobin molecule, and enter a typical human cell. Many human cells are approximately 10 to 30 micrometers across. One micrometer (µm) is 1,000 nm, so a cell measuring 20 µm across would span 20,000 nm. The size comparison matters because the cell and individual molecules cannot be shown at one useful scale.

The first structure we would encounter is the cell membrane, a thin layer that separates the interior of the cell from its surroundings. It is made of lipid molecules, each with a head that interacts readily with water and two long hydrophobic tails. In water these molecules arrange themselves into a sheet two molecules thick, with the tails turned inwards, away from the water on both sides. Most amino acids carry charges and cannot pass through the hydrophobic interior of this sheet on their own. Embedded in the membrane are proteins that let particular substances, including amino acids, enter and leave the cell.

Once inside, we would find ourselves in water crowded with dissolved molecules, many of them proteins. Before long we would come to a large compartment with a boundary of its own, made of two membranes, one inside the other. This is the nucleus, where nearly all of the cell's DNA is stored. Before replication, a typical nucleated human body cell has 46 nuclear chromosomes, each containing one DNA duplex. The nucleus is approximately 5 to 10 µm across, although its size varies considerably among cell types.

Everything between the nucleus and the cell membrane is called the cytoplasm. It contains a number of smaller compartments, and the fluid around them is called the cytosol. Among the molecules dissolved in the cytosol is a supply of free amino acids, which are not part of any protein.

Distributed throughout the cytoplasm are molecular machines called ribosomes. They are much smaller than the nucleus, measuring approximately 25 to 30 nm across, and a cell can contain millions of them. A ribosome joins amino acids together in a particular order and so manufactures a protein. Some ribosomes float freely in the cytosol. Others are attached to the rough endoplasmic reticulum, a system of folded membranes connected to the outer membrane of the nucleus. They make mostly proteins that will leave the cell or become part of a membrane.

![Cross-section of a human cell 20 micrometers across, with a nucleus 8 micrometers across that contains the DNA, ribosomes and amino acids in the cytosol, ribosomes on the rough endoplasmic reticulum, a magnified nuclear pore and a magnified ribosome](files/dna-intro-cell.svg)

*A simplified cross-section of a human cell. The outlines of the cell and the nucleus are to scale. A 25–30 nm ribosome in this 20 µm cell would be about one seven-hundredth of the cell’s width, so ribosomes, amino acids, pores and membranes are drawn far too large, and only a few of each are shown. Many other structures are left out. The circles below show a nuclear pore and a ribosome enlarged, each with its own scale bar. The shape of the ribosome was determined by electron microscopy (PDB entry 4UG0), and its two colors distinguish the parts that join on an mRNA to make a working ribosome.*

This arrangement creates a problem. The instructions for manufacturing a protein reside inside the nucleus, while the machinery that assembles the protein operates outside it. How do the instructions get from one place to the other?

The cell makes a separate molecular copy of the relevant portion of its DNA. The copy is made of a chemically related substance called ribonucleic acid, or RNA. The original DNA remains inside the nucleus and is not changed. The cell uses it as a pattern along which it assembles an entirely new molecule from small building blocks that are already present in the nucleus.

After several processing steps, the resulting RNA molecule can leave the nucleus through one of the openings in the surrounding membranes, which are called nuclear pores. The finished copy is messenger RNA, or mRNA. It carries information because its sequence determines the order in which the ribosome uses amino acids. Once an mRNA reaches the cytosol, a ribosome can bind to it, and the sequence of the mRNA then determines the order in which amino acids are joined.

The pore inset shows the route from the nucleus into the cytosol, the fluid outside the nucleus. The amino acids are in that fluid already.

The mRNA does not bring the amino acids with it. They arrive by an entirely different route.

### Where do the amino acids come from?

Suppose a ribosome is about to manufacture a chain of beta-globin. The mRNA specifies which amino acid belongs at each of the 147 positions. Where does the ribosome obtain each of the molecules as it needs them?

They are in the cytosol, in the supply of free amino acids mentioned above. The ribosome only joins amino acids and does not make them, so the supply has to be replenished continually as the cell manufactures proteins. Some of the molecules come from food, and others are recovered when the cell breaks down its own old proteins. The cell can also make several kinds of amino acids from other small molecules.

The egg we started with takes the first of these routes. Its white contains a protein called ovalbumin, along with several others. Digestive enzymes in the stomach and small intestine cut its proteins into short chains and individual amino acids. An enzyme speeds a particular chemical reaction. Here digestive enzymes cut the links in the chain. Cells lining the intestine absorb these products and cut most of the remaining short chains into single amino acids, which then enter the bloodstream. The bloodstream distributes them throughout the body, and transport proteins in the cell membranes let them into individual cells.

By this point nothing about an amino acid shows that it came from ovalbumin. The order in which the amino acids were joined in the egg was lost when the bonds between them were cut. Digestion leaves at most the composition of the protein, and the amino acids soon mix with those from other proteins. The information in the order is gone. A cell can use them in an entirely different protein, in an order determined by its own mRNA.

The human body can make many of the amino acids it requires, but nine of the 20 standard ones cannot be made in sufficient quantities. These are known as essential amino acids, and they must be obtained through the diet.

This answers the question with which we began. Our cells can manufacture proteins because they possess machinery that joins amino acids into chains, together with the information about the order. Eating protein supplies the raw materials, among them the nine kinds that the body cannot produce in enough quantity. [National Academies, protein and amino acids](https://www.ncbi.nlm.nih.gov/books/NBK614631/).

Because the two pathways are largely separate, two cells can have access to essentially the same supply of amino acids and still manufacture very different proteins. A developing red blood cell in the bone marrow uses these amino acids mainly to manufacture hemoglobin, while a plasma cell, a type of immune cell, uses them to manufacture antibodies. The difference arises largely from which instructions each cell copies into mRNA and makes available to its ribosomes.

Human red blood cells lose their nucleus while they mature, and soon afterwards their ribosomes. A mature red blood cell in the bloodstream therefore has neither the instructions nor the machinery, and it has to rely for the rest of its life on the hemoglobin produced while it was developing. Developing red cells lose the nucleus first and the remaining ribosomes later. [Williams Hematology, red cell maturation](https://accessmedicine.mhmedical.com/content.aspx?bookId=3615&sectionId=306456958).

### How does a molecule store information?

If we were implementing protein synthesis in software, we might begin by storing the amino acid sequence of every protein in a collection of strings.

```python
proteins = {
    "beta_globin": "MVHLTPEEKS...",
    "insulin_precursor": "MALWMRLLPL...",
}
```

Given the name of a protein, retrieving its sequence would be straightforward. The cell faces a related problem, but it does not store the sequence in the alphabet of the protein. Proteins are built from 20 standard amino acids, whereas DNA is built from only four kinds of units. Write $\mathcal{A}_{\text{DNA}}$ for the alphabet, the set of letters used to record those units.

$$
\mathcal{A}_{\text{DNA}}=\{A,C,G,T\}
$$

The part of the DNA that corresponds to the beginning of beta-globin looks like this.

```python
dna = "ATGGTGCATCTGACTCCTGAGGAGAAGTCT"
```

The cell uses the information in these 30 letters to assemble the ten amino acids we encountered earlier. For the moment, we can write down the correspondence without worrying about the molecular steps in between.

| Position | DNA triplet | Amino acid | Symbol |
| :-: | :-: | --- | :-: |
| 1 | `ATG` | Methionine | M |
| 2 | `GTG` | Valine | V |
| 3 | `CAT` | Histidine | H |
| 4 | `CTG` | Leucine | L |
| 5 | `ACT` | Threonine | T |
| 6 | `CCT` | Proline | P |
| 7 | `GAG` | Glutamic acid | E |
| 8 | `GAG` | Glutamic acid | E |
| 9 | `AAG` | Lysine | K |
| 10 | `TCT` | Serine | S |

The sequence shown is the HBB coding strand, the strand whose letters match the RNA in this region with T where RNA has U. Part 3 explains how the other strand guides the copy. A group of three RNA bases specifies an amino acid or a stop signal. To see why the groups cannot be smaller, suppose we tried to represent each amino acid with a single letter. We could then distinguish only four amino acids. Two letters would give us $4^2 = 16$ combinations, which is still insufficient for 20. With three letters, we have

$$
4^3 = 64
$$

combinations. Three is therefore the smallest fixed number of letters from a four-letter alphabet that can represent all 20 amino acids. Since there are 64 combinations, some amino acids can have more than one, as glutamic acid does with `GAG` and `GAA`.

This calculation establishes the capacity of the representation. It does not explain how the genetic code evolved, since evolution is not obliged to find the shortest code, and it does not explain how a cell physically implements one. Our question is how molecules implement the code.

In a program, we could implement the correspondence with a dictionary.

```python
genetic_code = {
    "ATG": "M", "GTG": "V", "CAT": "H",
    "CTG": "L", "ACT": "T", "CCT": "P",
    "GAG": "E", "AAG": "K", "TCT": "S",
}

protein = "".join(
    genetic_code[dna[i:i + 3]]
    for i in range(0, len(dna), 3)
)
print(protein)
```

```text
MVHLTPEEKS
```

The dictionary contains only the nine triplets that occur in this example, and it is written in the letters of DNA for convenience. A ribosome never reads DNA. It reads mRNA, in which a slightly different unit, written U, takes the place of T, so the triplets it encounters are `AUG`, `GUG`, `CAU` and so on. In RNA these groups of three are called codons.

This small program reproduces the beginning of the beta-globin sequence, but it conceals almost the entire biological problem. The correct portion of the DNA had already been identified and was available as a continuous string. We knew where to begin reading, and therefore how to group the letters, and we supplied a dictionary that assigns an amino acid to each triplet.

Inside a living cell, a physical mechanism has to do each of these things. How does the cell locate the relevant stretch of DNA among billions of other letters? How does it make a molecular copy, and how does it determine which parts of that copy to keep? How does it identify the correct starting position? And how can a group of three units in an mRNA cause one particular amino acid to be selected from the surrounding mixture? We will work through these questions using the DNA for beta-globin as a running example.

The answers depend on what the letters are made of, which we have so far taken for granted. When we write the letter A in a Python string, we can describe how a computer represents it in memory. What does the letter A physically correspond to inside a living cell? What distinguishes it from the other three letters, and how are the letters connected to one another? These are questions about the structure of a single unit of DNA, which is called a nucleotide.

> [!question]- A container holds exactly the amino acids of one beta-globin chain. If each distinct order is equally likely, what is the chance of selecting the beta-globin sequence?
> There are $147!/\prod_i n_i! \approx 1.15 \times 10^{161}$ distinct orders of this composition, all equally likely, and exactly one of them is beta-globin. With one favorable order out of $N_{\rm composition}$, the probability is $1/N_{\rm composition}\approx8.7\times10^{-162}$. On the base-two scale, the same reciprocal is about $2^{-535.03}$.

> [!question]- With a four-letter alphabet, three letters per amino acid is the minimum. How many letters would be needed with an alphabet of two letters, as in a computer?
> There are 20 amino acids and a stop signal to distinguish, 21 cases in all. Four letters from a two-letter alphabet give $2^4 = 16$ combinations, which is too few, and five give $2^5 = 32$. Five letters would therefore be needed.

> [!question]- A mature red blood cell has neither a nucleus nor ribosomes. What does this mean for its hemoglobin?
> The cell has neither the instructions nor the machinery to make new hemoglobin. The hemoglobin it carries was all made before the nucleus and the ribosomes were lost, and damaged molecules cannot be replaced. When the cell wears out, it is removed from the blood and the body makes new red blood cells in the bone marrow.

## Part 2. DNA

### The chemical structure of a nucleotide

DNA stands for **deoxyribonucleic acid**, named for its sugar, deoxyribose. A DNA sequence has four standard letters, A, C, G and T. To see how the cell can copy one of these letters, it helps to locate it in the molecule. Each unit of DNA contains a sugar, a phosphate and one of four **bases**. The base is the variable part. A, C, G and T stand for adenine, cytosine, guanine and thymine, respectively. The sugars and phosphates are shared across all four units and can link together in any sequence.

![A DNA nucleotide with adenine, a sugar whose carbons are numbered 1 prime to 5 prime, and a phosphate.](files/dna-nucleotide.svg)

*One DNA nucleotide shown with a single phosphate. The numbers refer to positions on the sugar, and the mark is read “prime.” The base attaches at 1′. The phosphate attaches through an oxygen at 5′. The oxygen in the 3′ OH is the point where a growing chain can be extended. Unlabeled corners in the rings are carbon atoms. P is phosphorus, and the minus signs mark negatively charged oxygens in the phosphate.*

To see the join, begin with a chain ending in a 3′ OH group and an incoming nucleotide with three phosphates. Chemists name them starting at the sugar. **Pα** (alpha) is closest to the sugar, **Pβ** (beta) is the middle phosphate, and **Pγ** (gamma) is farthest from the sugar. DNA polymerase, the enzyme that extends DNA, brings the chain's 3′ oxygen next to Pα and forms a bond between them. That reaction breaks the link between Pα and Pβ. Pβ and Pγ leave together as **pyrophosphate**. Pα now bridges the old sugar's 3′ oxygen and the new sugar's 5′ oxygen. The bridge is called a phosphodiester linkage. The new sugar supplies the next 3′ OH, so extension can repeat there. [Genomes, nucleotide structure and polymerization](https://www.ncbi.nlm.nih.gov/sites/books/NBK21134/).

![Before and after nucleotide addition. An incoming nucleotide loses two phosphates, and the remaining phosphate joins the old sugar's 3 prime oxygen to the new sugar's 5 prime oxygen.](files/dna-nucleotide-joining.svg)

*The new bond is marked in rust. The sugar blocks simplify the atomic structure in the previous figure. A and G label the bases adenine and guanine. O is an oxygen atom, and OH is an oxygen with a hydrogen attached. The diagram shows each phosphate as a labeled circle and draws the oxygen links separately. The enzyme and the template that selects the incoming nucleotide are left out of the drawing.*

The result is a chain with an alternating sugar–phosphate **backbone** and one base projecting from each sugar. The two ends are chemically different. The **5′ end** is the end at the start of the growing chain, and the **3′ end** is where a new unit can be added. By convention, the first letter of a DNA or RNA string is at the 5′ end. A sequence as written therefore has a direction. [Structure and function of nucleic acids](https://pmc.ncbi.nlm.nih.gov/articles/PMC6822018/).

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases at the same drawing scale. A and G each have two connected rings, while C, T and U each have one. This size difference will matter when two strands meet. The line at the bottom of each is the bond to the 1′ carbon of the sugar.*

RNA uses the same principle for joining nucleotides. Its sugar is ribose, with an OH group at position 2′ where DNA has only hydrogen. We will see that OH form a bond during splicing. RNA uses uracil, U, in place of thymine, T, in the standard alphabet. The difference between their structures lies away from the edge that pairs with adenine, so both can pair with A.

The covalent links make each strand a continuous molecule. A second strand can lie next to it and, through much weaker contacts, record the same order in complementary form.

### Base pairs

A DNA molecule normally contains two strands. Their backbones run in opposite directions and wind around each other in a double helix, with the bases facing inward. At each cross section, one base from each strand faces its partner. A normally pairs with T, and G with C.

Why do those pairs fit? A and G are wider because they have two rings, while C and T have one. Pairing one wide base with one narrow base gives approximately the right spacing between the backbones. The edges also have to line up. Electrically unequal bonds leave small partial charges on atoms along those edges. A hydrogen attached to one base can make a weak, directional contact with an oxygen or nitrogen on the other, a **hydrogen bond**. In the standard helix, A and T align for two such contacts and G and C for three. Mismatches can occur. They fit less well into the usual pairing geometry. Stacking contacts between successive pairs also help hold the helix together. The attractions between the strands can be disrupted locally while the covalent backbone of each strand stays intact. [Yakovchuk et al., pairing and stacking contributions](https://pubmed.ncbi.nlm.nih.gov/16449200/).

![A double helix beside four base pairs laid flat. The two backbones run in opposite directions.](files/dna-strands.svg)

*The dimensions on the left are for an ordinary DNA helix. It is about 2 nm across and takes about 3.6 nm along its axis to make a full turn. On the right, the arrows point from 5′ toward 3′. The circles marked P represent phosphate groups, and the pentagons represent sugars. The lines along each backbone show covalent links. Dashed lines between bases represent hydrogen bonds. The two sugar colors distinguish the strands. Both use the same kind of sugar.* [Geometry of the DNA duplex](https://www.ncbi.nlm.nih.gov/books/NBK538241/).

The stacked bases contribute to the stability of the duplex. Pairing across the two strands also restricts which bases fit as partners. In a copy reaction, the strands can be opened while the backbone bonds remain intact. [Base pairing and stacking in the duplex](https://pubmed.ncbi.nlm.nih.gov/16449200/).

Two strands joined by these rules are called **complementary**. Wherever one has A the other has T, and wherever one has G the other has C. As the drawing shows, they are different sequences. If they were identical copies, A would have to face A along the whole molecule.

The strands also run in opposite directions, so the 5′ end of one lies beside the 3′ end of the other. Written as text, the four pairs in the drawing look like this:

```text
5′ A T G C 3′
   | | | |
3′ T A C G 5′
```

Each letter lies exactly opposite its partner, with no shift between the strands. The upper strand is already written from 5′ to 3′ and reads `ATGC`. The lower row of the text alignment is shown from 3′ to 5′, so to follow the convention it has to be read from the right, which gives `GCAT`.

This procedure works for any sequence, and its result is called the **reverse complement**. Every letter is replaced by its partner because the strands are complementary, and the order is reversed because they run in opposite directions:

```python
def reverse_complement(dna):
    swap = str.maketrans("ACGT", "TGCA")
    return dna.translate(swap)[::-1]

reverse_complement("ATGC")  # GCAT
```

The aligned partner reads `TACG` from left to right in the drawing, where that row runs 3′ to 5′. If entered into a sequence file as `TACG` without the end labels, it would be interpreted in the conventional 5′-to-3′ direction. This is why reversing the order matters.

A physical duplex has two nucleotides at each base-paired position. We count these positions in base pairs, abbreviated **bp**. A file can record either strand in four letters for these four positions, because the other strand follows from the pairing rule. If a cell opens the helix, an exposed strand can guide the assembly of its partner. An enzyme positions an incoming nucleotide so that its base pairs with an exposed base, then joins it to the 3′ end of the growing chain. This is the larger context for the nucleotide-joining figure. An intact strand can also act as a template in some pathways of DNA repair.

#### Bits and nanometers

These are two ways to measure a DNA string. One measures the space it needs in a computer. The other measures how much length it occupies in a molecule. An idealized file with just A, C, G and T can use two bits for each base by assigning, for instance, 00, 01, 10 and 11 to those letters. For a duplex in the usual B form, adjacent pairs are separated by about 0.34 nm along the axis. If the duplex has $n$ paired positions, multiply the storage per position and the length per position by $n$.

$$
\text{idealized file size}=2n \text{bits},qquad
\text{duplex contour length}\approx0.34n \text{nm},
$$

This bit count is for an uncompressed, fixed-width encoding of one strand. It counts storage, given a choice of alphabet and representation. The contour length follows the path of the duplex. The separation between the ends of a folded DNA molecule can be much shorter.

For a concrete scale, a millimeter is a million nanometers. Dividing by 0.34 nm per pair gives about 2.94 million paired positions. Encoding those positions at two bits each and dividing by eight gives about 735,000 bytes. The next section uses the same calculation to compare all the DNA in the nucleus with the size of the nucleus. [The Human Genome, DNA geometry](https://www.ncbi.nlm.nih.gov/sites/books/NBK21134/).

### The genome

The **genome** is all of the DNA of a cell. In human cells almost all of it is in the nucleus, which is enclosed by a membrane.

One set of human nuclear chromosomes contains about 3.1 billion base pairs. To understand a reference file and its relation to a human cell, we need to distinguish that one set from the two sets in a typical body cell. They are not in one molecule but are divided among separate ones, the **chromosomes**. Before replication, a chromosome contains one long double-stranded DNA molecule together with the proteins that package it. In a program, a genome is accordingly a list of separate strings of different lengths.

A typical nucleated human body cell has 46 chromosomes. They received 23 from the mother and 23 from the father, and the two sets correspond to each other. Chromosome 1 from the mother and chromosome 1 from the father carry the same genes in the same order, and so on for the chromosomes numbered 1 to 22, which are called **autosomes**. The remaining pair are the sex chromosomes, usually XX or XY.

The 3.1 billion letters refer to one set of 23, which is called **haploid**. At two bits per letter, one strand per chromosome in this set takes $3.1\times10^9\times2=6.2\times10^9$ bits. Dividing by eight bits per byte gives about 775 million bytes in the idealized storage scheme. A cell with both sets is **diploid** and has about 6.2 billion base pairs before replication, or 12.4 billion nucleotides, since each pair consists of two. GRCh38 lists 24 chromosome types because it includes both X and Y. A single inherited set contributes one of those two. Mitochondria, the parts of the cell that supply most of its energy, have a small DNA molecule of their own, which is not included in these numbers.

![The 24 human chromosomes drawn to scale with their banding patterns, from 249 million base pairs for chromosome 1 to 47 million for chromosome 21](files/dna-chromosome-lengths.svg)

*Human chromosomes drawn to scale, with lengths in millions of base pairs in the reference genome GRCh38. The purple bands show the positions of the staining patterns. The red mark is the centromere, where the cell’s chromosome-moving machinery attaches during division. The lengths are sequence lengths.*

> [!note]- Lengths of all chromosomes
> The stretched lengths assume 0.34 nm per base pair. These are lengths in a reference sequence, and those of individual people differ somewhat. GRCh38 also has gaps where the sequence was not known. In 2022 the CHM13 assembly provided gapless sequences for the autosomes and X. A complete Y chromosome sequence, from a different individual, was published in 2023. [CHM13](https://www.nist.gov/publications/complete-sequence-human-genome), [Complete human Y](https://www.nature.com/articles/s41586-023-06457-y).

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

#### Two copies of each gene

Since the cell has two sets of chromosomes, it has two copies of every stretch of DNA on the autosomes, one from each parent. This includes the stretches that hold the instructions for proteins, which are called genes and are the subject of the next part. The two copies of a gene have nearly the same sequence but can differ in places.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands. One base is different.*

DNA thus comes in twos in two different senses. The two strands belong to one molecule. They are complementary, they contain the same information, and knowing one means knowing the other. The two parental copies are separate molecules, each with two strands of its own. They are not complementary to each other, and they can contain different information, so knowing one does not tell us the other. A typical diploid cell before replication has four strands at an autosomal locus, two per duplex. Its two inherited copies may specify the same sequence or different versions, called **alleles**.

Both copies are often used to make RNA, though not always equally, and sometimes one of them is switched off. If one copy has a harmful change, the other can often still supply a working protein. In the HBB example, the hemoglobin mixture depends on which alleles the person inherited and which chains the cell can make from them.

### Packaging

Using the earlier contour-length conversion, $3.1$ billion pairs at 0.34 nm per pair give about 1.05 m of DNA in one set. Two such sets give about 2.1 m. All of it is inside a nucleus that is only 5–10 µm across. The thread is several hundred thousand times longer than its container.

To see whether the DNA could fit by volume, estimate the space occupied by the bare duplex. A double helix is roughly a cylinder with a radius of 1 nm. Its volume is the area of the circular cross section times the length. In micrometers, the radius is $0.001\,\mu\mathrm{m}$ and the rounded length is $2\times10^6\,\mu\mathrm{m}$. The product $\pi(0.001\,\mu\mathrm{m})^2(2\times10^6\,\mu\mathrm{m})$ is about $6.3\,\mu\mathrm{m}^3$. For the nucleus, approximate its shape as a sphere with radius $r$. A diameter of 5–10 µm gives $r$ between 2.5 and 5 µm. Substituting those values into the sphere volume $4\pi r^3/3$ gives about 65–520 µm³. The DNA would therefore occupy between $6.3/520\approx1.2\%$ and $6.3/65\approx9.7\%$ of the estimated nuclear volume. This estimate leaves out water, ions, histones and the space needed to arrange the chains.

Fitting it in is therefore possible, but keeping it in order is hard. A loose thread of this length would tangle, and the cell has to be able to reach particular genes, copy everything, and later separate the copies. Access becomes possible when a region is exposed or its packaging changes. This is one way a cell regulates which genes it reads.

The first level of winding uses proteins called **histones**. The phosphates in the backbone of DNA carry negative electric charges, and histones carry many positive ones, so the two attract each other whatever the sequence is. Eight histones form a core, and about 147 base pairs of DNA wrap 1.65 times around it. The core together with its DNA is called a **nucleosome**. It is a disc about 11 nm across and 5.5 nm thick, and it holds a piece of DNA that would be 50 nm long if it were straight.

![One nucleosome drawn to scale from the front and the side: DNA 2 nanometres wide wrapped around eight histone proteins, forming a disc 11 nanometres across and 5.5 nanometres thick](files/dna-nucleosome.svg)

*Two simplified views of a single continuous DNA duplex wrapped around a histone core. About 147 bp occupy the disc. Multiplying by 0.34 nm per bp gives about 50 nm of duplex packed around a core only about 11 nm across. [Nucleosome structure](https://doi.org/10.1038/38444).*

A short stretch of DNA leads from each nucleosome to the next, like the thread between beads on a string. With a rough repeat length of 200 base pairs, including linker DNA, the estimate for a diploid cell before replication is $6.2\times10^9/200\approx31$ million units. Actual spacing varies. The chain of nucleosomes is folded further, and DNA with its packaging proteins is called **chromatin**.

![DNA drawn at five scales: double helix, nucleosomes, folded chromatin, chromosomes in the nucleus and a condensed X-shaped chromosome](files/dna-packaging.svg)

*DNA at increasing scales. Only seven of the 46 chromosomes are drawn in the nucleus. Not to scale.*

Most pictures of chromosomes show short, thick bodies, often in the shape of an X. Chromosomes look like that only around the time a cell divides. The rest of the time they are long and loosely folded, and each stays mostly in its own region of the nucleus.

The sizes that have come up so far cover a very wide range, from a single base pair to all the DNA of a cell:

![Sizes on a scale where each step is ten times the last, from a base pair at 0.34 nanometres to all the DNA of a cell at 2 metres](files/dna-sizes.svg)

*Approximate sizes. Each mark on the scale is ten times the one above it. The pictures themselves are not to scale.*

### Replication

When a cell divides, each of the two new cells needs a complete genome. Before the division, the cell therefore makes a second copy of all its DNA, a process called **replication**.

Before it begins, there is one double helix. Proteins open the helix and separate its strands, and each strand then acts as a template. An enzyme called DNA polymerase moves along it. At each position the polymerase favors the complementary nucleotide and links it to the 3′ end of the new strand. The two templates point in opposite directions. At a moving fork, one new strand can be made continuously in the direction the fork moves, and the other is made in short stretches that are later linked. The difference follows from the same 3′-end chemistry on both strands. Afterwards there are two double helices with the same sequence. Neither is entirely new, since each consists of one old strand and one new one.

![At a moving replication fork, the old DNA strands open and become templates. One new strand grows toward the fork and the other is assembled in short pieces growing away from it.](files/dna-replication-fork.svg)

*Blue shows the two old strands in the same double helix. Rust shows the two new strands. All the rust arrows point toward growing 3′ ends. On the lower template, each short piece starts near the moving fork and extends back toward the pieces already made. Enzymes later join those pieces into one strand.*

#### Speed

Copying time gives a reason to ask where along a chromosome synthesis starts. Suppose a replication fork advances at about 50 base pairs per second, an illustrative human rate. If one fork starts at one end of chromosome 1, which has about 249 million base pairs in GRCh38, this gives $249\times10^6/50\approx 5.0\times10^6$ seconds, or about 58 days. Starting in the middle with one fork going each way divides the time by two. In many proliferating human cells, replication takes hours. We will use eight hours as a model input. [Replication origins and fork rates](https://www.ncbi.nlm.nih.gov/books/NBK26826/).

The cell starts at many **origins**. Two forks move away from each active origin. In a simple model with a chromosome length $L$ and $n$ origins evenly spaced and centered in their intervals, one origin covers $L/n$ bases. Each fork from that origin covers half the interval, or $L/(2n)$ bases. If all origins start together and the forks move at the same speed $v$ in base pairs per second, completion takes the time for one fork to traverse its share. Call that time $t$, in seconds. Divide the distance $L/(2n)$ by $v$.

$$
t=\frac{L}{2nv}.
$$

Why divide by speed? We want the duration of the longest piece of copying still being done, rather than the total number of nucleotide additions. Under these assumptions the pieces take equal times. For chromosome 1, require $t\leq t_{\max}$, where $t_{\max}=8\times3{,}600=28{,}800$ seconds is the allowed time. Rearranging $L/(2nv)\leq t_{\max}$ gives $n\geq L/(2vt_{\max})$. Divide $249\times10^6$ bases by $2\times50$ bases per second times 28,800 seconds. The result is about 86.5, so the first whole number that meets the limit is 87. This is a lower-bound calculation for the chosen model. Forks can slow, and real origins start at different times and positions. It nevertheless explains how a long chromosome can finish alongside a short one: it can start more forks in parallel.

#### Chromosomes during cell division

Replication makes two copies of each parental chromosome. Proteins keep these sister copies tethered while the cell prepares to separate them. The tether allows the division machinery to attach near the **centromere** of each sister and pull them in opposite directions once the connection is released.

The two DNA copies are called **sister chromatids**. Together they count as one replicated chromosome while they remain linked. During **mitosis**, the chromosomes condense. Two chromatids whose arms have separated but whose centromeres are still close can look like an X. Once they separate, one sister of that parental chromosome moves to each end of the dividing cell.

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

> [!question]- Write down the reverse complement of `ATGGTGCAT`, the first nine coding bases of HBB.
> Replacing each base by its partner gives `TACCACGTA`. Reversing the order gives `ATGCACCAT`. The same result comes from `reverse_complement("ATGGTGCAT")`.

> [!question]- Chromosome 21 has 46.7 million base pairs. How long is it stretched out, and how much storage does one copy need at two bits per base?
> The length is $0.34 \text{ nm} \times 46.7 \times 10^6 \approx 15.9 \text{ mm}$. The storage is $2 \times 46.7 \times 10^6 = 93.4$ million bits, or about 11.7 MB.

> [!question]- If all origins start at once and each sends out two forks at 50 base pairs per second, how many evenly spaced origins are needed to copy chromosome 21 in 8 hours?
> The interval is $8\times3{,}600=28{,}800$ seconds. Divide the chromosome's 46.7 million base pairs by the number of base pairs that one pair of forks can copy in that time: $46.7\times10^6/(2\times50\times28{,}800)\approx16.2$. The minimum whole number of origins under the model is 17.

## Part 3. Genes and transcription

### Genes

One set of human nuclear chromosomes contains about 3.1 billion base pairs. Each chromosome is a long DNA molecule with many genes distributed along it. A **gene** occupies a region of that molecule from which a cell can make RNA. For HBB, the RNA carries instructions for making beta-globin. For some other genes, the RNA itself does the work.

To find HBB on the reference genome, first choose chromosome 11. Then go to about 5.23 million base pairs from the start of that chromosome. Chromosome 11 is about 135 million base pairs long. The stretch that gives rise to the HBB transcript we will follow spans 1,608 base pairs. On the scale of a whole chromosome it is too small to draw at its actual width.

![Zoom from one set of human nuclear chromosomes to chromosome 11, then to the 1,608-base-pair HBB transcript span and the nearby upstream promoter. HBB is copied toward lower reference coordinates.](files/dna-genome-to-hbb.svg)

*The mark on chromosome 11 is placed according to the GRCh38 reference coordinates. The lower view is enlarged to show the HBB transcript span and the DNA around it. It uses the same zero-based boundaries as the code below. [GRCh38 chromosome lengths](https://www.ncbi.nlm.nih.gov/grc/human/data?asm=GRCh38.p13), [HBB reference transcript](https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5).*

The lines on this map are drawn by people. The DNA backbone continues through them. To place those lines, researchers can compare RNA from cells with the reference DNA and see where the RNA starts, ends and joins stretches that are separated in the DNA. In a cell, the problem is physical. Proteins must gather at the right place on a chromosome to start copying in the right direction. They bind to short sequences near the start, and other stretches of DNA can help control when this happens. Some of the sequences that regulate HBB lie well beyond the region shown here. We will see why a short DNA sequence alone is rarely enough to identify a start. [HBB regulatory region](https://www.ncbi.nlm.nih.gov/gene/109580095).

Now follow the HBB sequence in the direction it is copied. The next drawing puts that direction from left to right. The DNA is at the top, the finished RNA is in the middle, and the protein chain is at the bottom. Some stretches of the initial RNA stay in the finished copy, and others are removed. Among the stretches that stay, only some are read as codons.

![The beta-globin gene drawn to scale: a promoter, three exons with coding and untranslated parts, and two introns, with the messenger RNA and the protein below it](files/dna-gene-structure.svg)

*The HBB span is drawn to scale in the DNA row. The pale promoter block sits outside the 1,608-base-pair span. The RNA is drawn larger, and its 5′ cap is omitted. The circles stand for the amino acid chain without counting individual residues. The numbers connect features of the drawing to the table under “Marks in the sequence.”*

The pale block at the left shows the upstream part of the **promoter**, a region of DNA near the start of a gene. Proteins that bind there help position RNA polymerase, the enzyme that copies DNA into RNA. The arrow marks where the copy begins. The direction in which the enzyme is positioned determines which DNA strand it will use as a template.

Making the RNA copy is called **transcription**. The initial HBB copy includes three **exons**, the stretches kept in the finished RNA, and two **introns**, the stretches removed from it. Follow the thin lines across the 130-base and 850-base introns in the DNA row. Both are copied into RNA. Later, the cell cuts them out and joins the three exons, leaving 628 bases copied from the DNA in the messenger RNA, or **mRNA**. RNA polymerase can keep copying beyond the annotated span. The cell cuts the RNA to form its finished end, as Part 4 shows.

An exon is a piece that remains in the RNA. Only part of that retained sequence tells the ribosome which amino acids to add. The first 50 bases of exon 1 and the last 134 bases of exon 3 are present in the mRNA and are never converted into amino acids. Converting the mRNA into protein is called **translation**, and these two stretches are therefore called **untranslated regions**, or UTRs. The one at the 5′ end of the mRNA is the **5′ UTR**, and the one at the 3′ end is the **3′ UTR**. The **coding sequence**, often abbreviated CDS, lies between them. It begins with the start codon and ends with the stop codon. In the gene it is in three pieces, namely the last 92 bases of exon 1, all 223 bases of exon 2 and the first 129 bases of exon 3.

The two UTRs remain on opposite sides of the coding sequence. At the 5′ end, proteins help recruit the ribosome, and the 5′ UTR can affect how readily it reaches the start codon. The 3′ UTR begins after the stop codon. Proteins and small RNAs can bind there and affect how long the message lasts or how often it is translated. The 3′ UTR also contains the signal for forming the RNA end and adding the tail, which we will see in Part 4.

Introns and UTRs are often confused, since neither ends up in the protein. The difference is in what happens to them. Introns are removed from the RNA before it is used. UTRs stay in the mRNA and act there.

| Region of HBB | Base pairs | In the mRNA | Function in translation |
| --- | --: | --- | --- |
| 5′ UTR | 50 | Yes | Helps control initiation |
| Coding sequence (CDS) | 444 | Yes | 147 amino-acid codons and a stop |
| Introns | 980 | No | Removed before translation |
| 3′ UTR | 134 | Yes | Affects use and lifetime of mRNA |
| Annotated transcript span | 1,608 | 628 bases | 147 amino acids |

The three coding pieces add up to 444 bases. Since each amino acid takes three, that is 148 groups: 147 for the amino acids and one for the signal to stop. The first piece has 92 bases, which is not a multiple of three. Intron 1 therefore falls in the middle of a group, and that group is complete only after the intron has been cut out and the exons have been joined. The cell cannot translate each exon separately and join the results.

You can see the split once the letters are written down. The first two bases of the codon for residue 31, `AG`, are the last two bases of exon 1. Its third base, `G`, is the first base of exon 2. Splicing joins them as `AGG`, which the ribosome reads as arginine. Read the retained RNA in triplets from the annotated start to see why the join has to occur at the correct base.

Add the 980 intron bases and the 184 bases in the two UTRs. Together they account for 1,164 of the 1,608 bases in the HBB transcript span, or about 72%. That is the fraction outside the coding sequence. The table tells us what happens to those bases on the way to a protein. It leaves open what jobs they may have along the way.

For example, an intron can be removed from the RNA and still contain a DNA sequence that affects when the gene is copied. The upstream promoter sequence shown in pale yellow helps start transcription and lies outside the part retained in HBB’s RNA. Other genes make RNA as their finished product, including the RNA that forms part of the ribosome. For many stretches of noncoding DNA, a function has yet to be established.

#### Marks in the sequence

The colors in the drawing are not visible in the DNA, which is the same kind of molecule along its whole length. Proteins and RNA recognize local features that help distinguish the regions. Short sequences near them play this part, and the numbers in the drawing show where they are:

| No. | In HBB | Position | Marks |
| --- | --- | --: | --- |
| 1 | `CATAAAA` | −32 | Promoter (TATA box) |
| 2 | `ATG` | 51 | Start codon |
| 3 | `GT` | 143 and 496 | Start of an intron |
| 4 | `AG` | 271 and 1,344 | End of an intron |
| 5 | `TAA` | 1,472 | Stop codon |
| 6 | `AATAAA` | 1,582 | RNA cleavage and polyadenylation signal |

The table lists the first letter of each motif on the coding strand, with the first transcribed base at position 1. The upstream promoter position is relative to this start. The TATA box helps to place the start of transcription. The start codon and the stop codon mark the two ends of the coding sequence. Shortly after `AATAAA` the RNA is cut, and a tail is added to it.

None of these sequences is a sufficient mark by itself. `ATG` or `GT` turns up in many places where it has no such function, simply because it is short, and many genes have no TATA box at all. The cell uses the surrounding sequence and several signals together, as later sections describe for promoters and introns. For the same reason, people who annotate genomes do not rely on these sequences alone. They mainly sequence RNA taken from cells and find where in the genome it matches, which can show which joins occurred in the sampled RNA.

### Genes in a computer

To work with a gene in a program, one needs to say where it is. A chromosome, a start, an end and a strand specify one interval in a stated reference build. To recover the exact exon joins we also need the transcript annotation. Here it is RefSeq `NM_000518.5` in MANE Select.

The annotation must say which strand contains the gene in the direction that matches the RNA. A gene can lie on either of the two strands, but a file contains only one, called the plus strand, since the other can be computed. If a gene lies on the other strand, the minus strand, the letters found in the file at its position are the reverse complement of the gene. They have to be converted before they make sense.

HBB is such a case. It is on the minus strand of chromosome 11. The code below downloads its interval from the reference genome GRCh38, also called hg38, which is a standard human sequence that others are compared with, and then takes the reverse complement:

The UCSC endpoint counts from zero. It includes the start and stops just before the end. Subtract the two values to check the size of the interval.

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

### Lengths of genes

With its 1,608 base pairs, HBB is an unusually short gene. Human genes range from a few hundred base pairs to more than two million.

A range this large does not fit on an ordinary scale. If two million base pairs took up the whole width of this column, HBB would be less than a pixel wide. The drawing therefore uses a logarithmic scale, on which each step to the right multiplies the length by the same factor:

![Histograms on a logarithmic scale of the lengths of 19,062 human protein-coding genes, their messenger RNAs and their coding parts, with medians of 22,710, 2,953 and 1,302 bases](files/dna-gene-lengths.svg)

*Lengths computed from the 19,062 MANE Select v1.0 transcripts on GRCh38, one selected transcript per gene. The span is the end coordinate minus the start plus one in the GFF file. RNA and coding lengths are sums over exon and CDS pieces. The table uses nearest-rank percentiles. Each bar is a range in which the longest is 1.8 times the shortest, and all three panels have the same vertical scale.*

| Part | 5% are shorter than | Median | Mean | 5% are longer than |
| --- | --: | --: | --: | --: |
| Whole gene | 1,707 | 22,710 | 59,806 | 232,613 |
| Messenger RNA | 777 | 2,953 | 3,708 | 9,147 |
| Coding part | 366 | 1,302 | 1,745 | 4,497 |

The distributions cover very different ranges on the same horizontal scale. The coding parts are fairly similar to one another, most of them between about 400 and 4,500 bases, which corresponds to proteins of roughly 120 to 1,500 amino acids. The whole genes vary far more. The difference is almost entirely due to the introns, which can be very long. The selected transcripts have a median of eight exons. Summing exon lengths and dividing by the sum of transcript spans gives about 6%. The median describes a typical exon count. The percentage describes a base selected from the aggregate, so long introns have a large effect on it. A gene is therefore usually long because its introns are long, and its length says little about the size of its protein.

A made-up gene with round numbers of about these sizes shows how the lengths fit together. Suppose a gene has five exons of 200 bases each and four introns of 5,000 bases each. Following it through each step gives these lengths:

| Stage | Bases | Calculation |
| --- | --: | --- |
| Gene, as transcribed | 21,000 | $5 \times 200 + 4 \times 5{,}000$ |
| Pre-mRNA | 21,000 | The whole gene is copied |
| mRNA, without its tail | 1,000 | $5 \times 200$, introns removed |
| 5′ UTR | 100 | Chosen for the example |
| Coding sequence | 750 | $1{,}000 - 100 - 150$ |
| 3′ UTR | 150 | Chosen for the example |

The coding sequence holds $750 / 3 = 250$ codons. The last of them is the stop codon, which adds no amino acid, so the protein has 249 amino acids. For HBB the same chain of numbers runs from 1,608 bases in the gene to 628 in the mRNA, which consist of 50, 444 and 134 bases for the 5′ UTR, the coding sequence and the 3′ UTR, and then to 148 codons and 147 amino acids.

The coding sequence accounts for $750/21{,}000\approx3.6\%$ of the made-up span, while the four introns account for $(4\times5{,}000)/21{,}000\approx95\%$. Real genes are similar in this respect, but their UTRs are less like the example. Across the 19,062 genes the median 5′ UTR has 133 bases and the median 3′ UTR about 1,060, so a typical 3′ UTR is nearly as long as a typical coding sequence.

#### The mean and the median

For whole genes, the mean length is more than twice the median. The median is the length that half of the genes exceed. The mean adds up all lengths and divides by the number of genes, so a single gene of two million base pairs counts as much as almost a hundred genes of median length. A few very long genes are enough to pull the mean far above the length of an ordinary gene.

We can use an approximate distribution to see how a broad range of lengths separates the mean from the median. Let $X$ be the span in bases of a gene drawn from the model. Write $Y=\ln X$ for its natural logarithm. On the histogram's logarithmic scale, the span distribution looks roughly bell-shaped. A **log-normal** model treats $Y$ as normal, with mean $\mu$ (mu) and standard deviation $\sigma$ (sigma).

The median of $Y$ is $\mu$, the center of the symmetric distribution. Exponentiating preserves the order of lengths, so the median of $X$ is $e^\mu$. To find the mean of $X$, average $e^Y$ over the whole log-scale distribution. Write $Y=\mu+\sigma Z$, with $Z$ a standard normal variable of mean zero and variance one. Then $\mathbb E[X]=e^\mu\mathbb E[e^{\sigma Z}]$, where $\mathbb E$ denotes an average under the model. For a possible value $z$ of $Z$, the exponential factor $e^{\sigma z}$ multiplies the standard normal density, whose exponent is $-z^2/2$. Completing the square gives

$$
\sigma z-\frac{z^2}{2}=-\frac{(z-\sigma)^2}{2}+\frac{\sigma^2}{2}.
$$

The term on the right that depends on $z$ shifts the center of a normal density without changing its total area. The remaining factor $e^{\sigma^2/2}$ multiplies that area, so $\mathbb E[e^{\sigma Z}]=e^{\sigma^2/2}$. This gives

$$
\text{median}=e^\mu,\qquad
\text{mean}=e^{\mu+\sigma^2/2}.
$$

This factor explains why a symmetric spread in log length raises the mean on the original scale. A span ten times the median adds nine median-length units relative to the center. A span one tenth as long subtracts less than one. If $\sigma$ were zero, every modeled span would have the same length and the mean would equal the median.

Taking the mean and population standard deviation of the natural logs of the 19,062 positive transcript spans gives $\mu = 9.99$ and $\sigma = 1.47$, which gives a median of 22,000 and a mean of 64,000, close to the measured values of 22,710 and 59,806. An average gene length quoted without saying which average is meant can therefore be misleading by a factor of more than two.

Some examples from both ends of the range:

| Protein | Gene | Base pairs | Stretched out | mRNA bases | Residues in new chain |
| --- | --- | --: | --: | --: | --: |
| Preproinsulin | INS | 1,431 | 0.49 µm | 465 | 110 |
| Beta-globin | HBB | 1,608 | 0.55 µm | 628 | 147 |
| CD3 delta | CD3D | 3,631 | 1.2 µm | 701 | 171 |
| Titin | TTN | 281,435 | 96 µm | 109,224 | 35,991 |
| Dystrophin | DMD | 2,092,328 | 0.71 mm | 13,992 | 3,685 |

CD3 delta is part of the receptor with which T cells of the immune system recognize their targets. Titin and dystrophin are muscle proteins. These last two also show how loosely the length of a gene and the size of its protein are connected. The dystrophin gene is more than seven times as long as the titin gene, but titin is the larger protein by a factor of almost ten.

HBB is shorter than about 95% of the genes. Many genes have several versions, and the figures here use the one chosen for each gene in MANE Select, a set agreed on by the two main annotation projects.

### Where transcription starts

Protein-coding gene spans in the selected MANE set sum to about 1.14 billion bases, about 37% of 3.1 billion bases in a human nuclear genome set. Counting overlap only once gives about 1.13 billion. The sum of the coding regions is far smaller, about 33 million bases, near 1% on the same scale. This distinction matters because transcription starts at particular positions within chromosome-sized molecules.

How much evidence does a short sequence provide about one of those positions? Consider searching for a particular motif in $N$ independent bases with probability $1/4$ for each of A, C, G and T. At one starting position, the probability that all $k$ bases of the motif match is $(1/4)^k$. There are $N-k+1$ places at which a complete motif can begin. Define $\mathbb E[\text{matches}]$ as the mean number of matches over random strings generated by this model. Count each matching window as 1 and each nonmatch as 0. The expected contribution from each window is then $1/4^k$, so summing over the $N-k+1$ windows gives

$$
\mathbb E[\text{matches}] = \frac{N-k+1}{4^k}\approx\frac N{4^k}.
$$

For one strand of a 3.1-billion-base reference, an exact three-letter motif would have roughly $3.1\times10^9/64\approx48$ million background matches. An exact nine-letter motif would still have about $3.1\times10^9/4^9\approx12{,}000$ background matches. Even with a much longer motif, an expected count below one would be a statement about an ensemble of random strings. A real chromosome can repeat long sequences, and proteins can legitimately bind at many sites. The calculation explains why a short match alone carries little evidence of a promoter.

The cell approaches this problem through physical contacts. A **transcription factor** can favor certain DNA sequences because the edges of their bases fit contacts on its surface. Several proteins bound within reach of each other can help recruit the machinery that starts transcription. Some bind in the promoter. Others bind at **enhancers**, which may be far away in the written sequence. DNA can bend so that an enhancer-bound protein comes near proteins at the promoter. The combination of binding, accessibility and local arrangements matters for initiation.

A developing red blood cell and a liver cell can contain different transcription factors, or different amounts of the same factors. A factor can also have difficulty binding a site that faces the histone core of a nucleosome. Moving or changing the packaging of the DNA exposes some sites and makes others harder to reach. The reference sequence gives the possible sites, while the cell’s molecular state helps determine which sites are used. [Molecular Biology of the Cell, transcription](https://www.ncbi.nlm.nih.gov/books/NBK26887/), [chromatin structure](https://pmc.ncbi.nlm.nih.gov/articles/PMC5646685/).

### Transcription

Replication copies everything once, and the copy is permanent. To make a protein, the cell needs only one gene, but it may need many copies of it, and only for a while. It makes these copies out of RNA, in a process called **transcription**.

Carrying the sequence out of the nucleus is only one advantage of making a copy. Copies also multiply the output. A cell has only two copies of most genes, but it can make many RNA molecules from each, and many protein molecules from every RNA. And since the RNA is broken down after a while, the cell can stop making a protein by no longer transcribing its gene.

At the promoter, transcription factors help open a small stretch of the duplex and recruit **RNA polymerase II**, the enzyme that makes the RNA for HBB. As the polymerase moves along the chromosome, it holds a short region open. A complementary RNA nucleotide joins the growing RNA at its 3′ end. Farther back in the polymerase, the new RNA separates from the template, and the DNA strands close again. The DNA is available for another round of transcription.

![A moving RNA polymerase holds the DNA strands apart locally. RNA extends at its 3 prime end inside the polymerase, while its older 5 prime end trails behind.](files/dna-hbb-transcription-bubble.svg)

*The lower blue strand is the template. The rust line is RNA. Only a short segment of the RNA is paired with DNA as the enzyme advances. Positions and lengths are schematic.*

RNA nucleotides have a sugar called **ribose**, which has an extra OH group at position 2′ compared with the sugar in DNA. We will see that oxygen make a bond during splicing. RNA also uses uracil, U, in the role that thymine plays in DNA. In transcription the polymerase adds U opposite A, A opposite T, G opposite C, and C opposite G. The incoming RNA nucleotides bring three phosphates, as in the DNA addition drawing. One phosphate becomes part of the new backbone and two leave together. [Molecular Biology of the Cell, transcription chemistry](https://www.ncbi.nlm.nih.gov/books/NBK26887/).

Another polymerase can start on the same gene while the first is still moving. To understand the relation between the RNA and the DNA in this moving bubble, we can follow the first nine bases of the HBB coding sequence.

#### The template strand and the coding strand

RNA can only be extended at its 3′ end, and it pairs with the template in the opposite direction, like the two strands of DNA. The polymerase therefore reads the template from its 3′ end towards its 5′ end while the RNA grows from its 5′ end towards its 3′ end. The following drawing shows this for the first nine coding bases of HBB:

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of the first nine coding bases of HBB, which code for Met-Val-His.*

The RNA in the drawing has the same sequence as the strand that was not read, except that it has U in place of T. Aligned position by aligned position, both the RNA and the upper DNA strand pair with the same template. The RNA and the upper strand also run in the same 5′ to 3′ direction. The template is the complement of the upper strand, and the RNA is the complement of the template. For this reason the upper strand is called the **coding strand**, although the polymerase never reads it. When the sequence of a gene is printed or stored under its name, it is the coding strand that is shown.

The two strands contain the same information, and yet it matters which of them is read. To read the upper strand, the polymerase has to move in the opposite direction, because it always travels from the 3′ end of its template towards the 5′ end:

![The upper strand of the same nine bases used as the template. RNA polymerase moves from right to left and the RNA reads AUGCACCAU from its 5 prime end](files/dna-other-strand.svg)

*The same nine base pairs with the other strand as the template.*

This is a hypothetical transcription in the opposite direction. The resulting RNA, written 5′ to 3′, would be `AUGCACCAU`. Reading triplets from the first position would give Met-His-His instead of Met-Val-His. The two strands contain equivalent information in the sense that one can be computed from the other. The RNA made from them is still different.

The cell does not choose a strand at random. A promoter is a sequence with a direction, so the polymerase bound to it faces one way, and this determines which strand it reads. A given gene is always read from the same strand. Another gene on the same chromosome may have its promoter facing the other way, and then its template is on the other strand.

In code, building the complement in the opposite direction is the reverse complement again, followed by the change from T to U:

```python
def transcribe(template):  # written 5' to 3'
    return reverse_complement(template).replace("T", "U")

transcribe("ATGCACCAT")    # AUGGUGCAU

pre_mrna = transcribe(plus)
len(pre_mrna)              # 1608
```

HBB is on the minus strand, which means that the minus strand is its coding strand. Its template is the plus strand, and this is the sequence that was downloaded, so `plus` can be passed to the function directly.

#### Duration

To estimate the enzyme’s travel time, divide the annotated span, in bases, by an average elongation speed, in bases per minute. One study of dystrophin in cultured muscle cells reported an average of about 2,400 bases per minute. At that speed, $1{,}608/2{,}400$ minutes gives about 40 seconds for HBB. The median span in this dataset, 22,710 bases, gives about 9.5 minutes. The dystrophin gene, with 2.09 million bases, gives about 14.5 hours at that assumed speed. Most of the copied bases are in introns and can be removed while transcription continues. [Tennyson et al.](https://pubmed.ncbi.nlm.nih.gov/7719347/).

These figures assume that the polymerase moves at a constant average speed. Measured speeds differ between genes and along a single gene, and the polymerase pauses at some places. It also does not stop where the RNA is cut for the poly-A tail, but continues for some distance, often more than a thousand bases, before it lets go of the DNA. The times above are therefore estimates of the order of magnitude.

> [!question]- How long does RNA polymerase II need to transcribe the made-up gene of 21,000 bases, and HBB, at 2,400 bases per minute?
> The made-up gene takes $21{,}000 / 2{,}400 = 8.75$ minutes, and HBB takes $1{,}608 / 2{,}400$ of a minute, about 40 seconds. In both cases the time depends on the length of the whole gene, introns included, and not on the length of the mRNA.

> [!question]- How often would the six letters `AATAAA` appear by chance in the 1,608 bases of HBB, and in one strand of the genome?
> Under the independent, equally frequent base model, a particular six-letter sequence matches at each start with probability $1/4^6=1/4{,}096$. HBB's 1,608 bases offer $1{,}608-6+1=1{,}603$ complete windows, so the expected count is $1{,}603/4{,}096\approx0.39$. For one strand of a 3.1-billion-base genome, using $3.1\times10^9$ as the approximate number of starts gives about 760,000 expected matches. A match alone provides little evidence of where cleavage will occur.

## Part 4. From pre-mRNA to messenger RNA

### RNA processing

As the 5′ end emerges from polymerase, enzymes attach a modified guanosine, the **5′ cap**. The cap protects the end and provides a site where other proteins can attach. Splicing often begins while the cell is still copying the gene. Near the 3′ end of the RNA, proteins recognize a signal and cut downstream of it. In HBB the signal includes `AAUAAA`. Another enzyme adds a string of A residues to the cut end. This **poly-A tail**, together with proteins bound to it, helps protect the RNA and affects how it is used. Export proteins escort the processed RNA through a nuclear pore into the cytosol, where ribosomes can use it. [Molecular Biology of the Cell, RNA processing](https://www.ncbi.nlm.nih.gov/books/NBK26887/).

![The three HBB exons and two introns in DNA, capped precursor RNA, and the joined mature RNA with a poly-A tail.](files/dna-hbb-rna-processing.svg)

*The DNA and precursor rows share a horizontal scale over the annotated interval. The mature RNA is drawn larger to make its exon joins visible. The 628 bases count the part copied from DNA. The cap and tail are added by enzymes.*

In the drawing, blue strips mark the bases whose RNA triplets will be read. Purple strips mark the ends that stay in the RNA and can affect how it is used. The cap is added as the first bases emerge, and some splicing starts before the last bases are made. The middle row collects these events into one view so we can compare the segments.

In code, splicing keeps some intervals of the string and joins them. For HBB:

```python
exons = [(0, 142), (272, 495), (1345, 1608)]
mrna = "".join(pre_mrna[a:b] for a, b in exons)
len(mrna)  # 628
```

The string `mrna` records the sequence copied from DNA and kept after splicing. It leaves out the modified cap and the untemplated tail. The same DNA remains in the nucleus with both introns intact, available to template another transcript.

### Recognizing introns

The code above uses the exon boundaries supplied by an annotation. The spliceosome, a group of small RNAs and proteins, assembles on the new transcript using local features around the intron. Most human introns use GU at the 5′ end and AG at the 3′ end. Between them, near the 3′ end, an A supplies the oxygen used in the first splice reaction. A stretch rich in U and C often lies between that branch-point A and the final AG.

![A typical human intron with its GU and AG end signals, branch-point A and U- or C-rich tract.](files/dna-intron-signals.svg)

*The diagram shows sequence landmarks, with distances compressed. The spliceosome uses these landmarks in combination with their surrounding sequences and proteins that help organize the join.*

The order of the two reactions explains how an intron can come away while its neighboring exons become connected. The spliceosome brings the start of the intron close to the branch-point A. The 2′ oxygen on that A forms a bond to the first base of the intron. At the same time, the 3′ oxygen on exon 1 is released with a free OH. As far as the chain is concerned, the intron still continues into exon 2. In the next reaction, the free end of exon 1 is joined to exon 2. This frees the intron as a loop with a short tail.

![The HBB precursor before splicing, the first intron loop while still attached to exon 2, and the joined exons beside the released intron.](files/dna-hbb-splice-junction.svg)

*The blue blocks stand for exons. The first intron is drawn much shorter than its actual 130 bases. The branch-point A and its surroundings are schematic. The bottom row shows the actual `AG|G` junction sequence. The vertical line marks the splice junction through the codon.*

For HBB, the last two bases of exon 1 and the first base of exon 2 now form the codon `AGG`. The boundary falls between two bases of one codon. The relevant frame is defined on the joined RNA: read every successive triplet after the annotated start. This is why even a splice error of one nucleotide at a coding junction can affect all later triplets. A similar change in an untranslated region can have a different effect. [Splicing reaction and splice-site recognition](https://www.ncbi.nlm.nih.gov/books/NBK26887/).

The same background model applies here. In a string of independent, equally frequent bases, a particular two-letter motif has probability $1/4^2=1/16$ at any given start. HBB has 1,607 possible two-base windows, so the model predicts about 100 occurrences of each motif. The actual sequence gives these counts.

```python
starts = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "GU"]
ends = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "AG"]

len(starts), len(ends)                              # (87, 81)
sum(e - s >= 60 for s in starts for e in ends)      # 3114
```

The last line counts start positions of GU and AG separated by at least 60 bases. The cutoff is a choice for the demonstration. The length of a slice through both motifs would also include the two AG bases. There are 3,114 of them in this one short RNA, and only two match the annotated intron boundaries for this transcript. The cell’s selection operates on the physical RNA and its associated proteins. It can use signals that this simple search throws away: it uses the signals in combination, along with the bases around them, and because certain proteins bind to exons and mark them. The signals also vary from one intron to the next, and an intron may match the usual pattern well at one end and poorly at the other. Finding introns therefore resembles recognizing a statistical pattern more than searching for a word.

### Telling exons from introns

The fact that cells recognize splice sites raises a related question about data. Given a sequence and no annotation, what clues help us predict its structure? The computational task is to infer which pieces and joins belong to a transcript. A program can use statistical evidence. The spliceosome has a narrower task: it acts on a transcript in the cell and joins particular physical ends. The same abstract recognition problem motivates both, but each has access to different information.

If a proposed segment already has boundaries, its length is evidence. The next figure compares lengths in the same MANE Select v1.0 transcript set used earlier. Each gap between adjacent exons gives one intron length. Exon and intron lengths are tabulated separately.

![Histograms on a logarithmic scale of the lengths of human exons and introns. Exons cluster around a median of 133 bases, introns are spread widely around a median of 1,554](files/dna-exon-intron-lengths.svg)

*Lengths of the 201,090 exons and 182,028 introns in the same set of 19,062 genes. The heights show the share of exons or introns in each interval.*

Nearly 80% of exons are between 50 and 250 bases long. Introns are spread from under a hundred bases to more than a million, and 61% are longer than 1,000. The plotted heights are fractions within each group. In this release, 158,178 of 201,090 exon lengths are between 50 and 250 bases inclusive, and about 61% of the 182,028 introns are longer than 1,000 bases. This describes intervals whose boundaries are already annotated.

Length is unavailable as a distinguishing feature if we deliberately give a model equal-length stretches. We can then ask whether the **contents** distinguish fragments inside known coding sequence from fragments inside known introns. These labels omit untranslated exonic pieces. In HBB, the coding and intronic stretches differ in the share of their bases that are G or C. The code below measures that difference in one transcript. A result from one gene can motivate a feature, while its value as a predictor across genes needs a separate evaluation.

```python
def gc_share(sequence):
    return sum(base in "GC" for base in sequence) / len(sequence)

cds = mrna[50:494]
hbb_introns = pre_mrna[142:272] + pre_mrna[495:1345]
# The two values describe the annotated coding sequence and introns of HBB.
round(gc_share(cds), 3), round(gc_share(hbb_introns), 3)
```

There is also a reason to expect some structure beyond single-base counts. The second base of a codon helps determine the class of amino acid a codon specifies. In the standard code, the codons with U as their middle base specify residues usually grouped as hydrophobic. The third base has more freedom for some amino acids. All four codons for alanine begin with GC, for instance. Read across the base positions of an annotated coding sequence and the constraints recur every three bases. A spectrum lets us ask whether that recurrence is visible without giving the calculation a set of codon boundaries.

Let $x_j$ be the base at position $j$, where $j$ runs from $0$ through $N-1$ in a sequence of $N$ bases. For each base $b$ in A, C, G and U, make an indicator that is one at positions where $x_j=b$ and zero elsewhere. At frequency $f$, measured in cycles per base, the Fourier transform multiplies the indicator at position $j$ by $e^{2\pi i f j}$, where $i$ is the imaginary unit, and sums over positions. The inner sum below includes only the positions whose indicator is one. Take its squared magnitude for each base, add those four contributions, and divide by $N$. Call that normalized total power $P(f)$.

$$
P(f) = \frac{1}{N}\sum_{b\in\{A,C,G,U\}}\left|
        \sum_{j:x_j=b}e^{2\pi i f j}\right|^2.
$$

To see why period three shows up at $f=1/3$, compare positions $j$ and $j+3$. The second contributes a phase factor of $e^{2\pi i(1/3)3}=1$ relative to the first. Both contributions point in the same direction in the complex plane. If a letter tends to occur in one of the three positions of a codon more often than in the other positions, its contributions can reinforce one another at $f=1/3$ cycle per base. An intron can also contain repeats or show a peak by chance. We can compare two actual segments to see what the measurement says in this case. [Tiwari et al., Fourier analysis of genomic sequences](https://doi.org/10.1093/bioinformatics/13.3.263).

```python
import cmath

def power(seq, f):
    total = 0
    for base in "ACGU":
        z = sum(cmath.exp(2j * cmath.pi * f * j)
                for j, x in enumerate(seq) if x == base)
        total += abs(z) ** 2 / len(seq)
    return total

cds = mrna[50:494]            # the 444 coding bases
intron = pre_mrna[495:939]    # the first 444 bases of intron 2
freqs = [bin_index / len(cds) for bin_index in range(1, len(cds) // 2 + 1)]
spectrum_cds = [power(cds, f) for f in freqs]
spectrum_intron = [power(intron, f) for f in freqs]
```

![Power spectra of the coding sequence of HBB and of 444 bases of its second intron. The coding sequence has a single sharp peak at a frequency of one third, the intron does not](files/dna-period-three.svg)

*Both HBB examples use 444 bases. The plotted frequencies are one, two, and so on through 222 full cycles across that interval, each divided by 444 to give cycles per base. The last point is 0.5 cycle per base, the shortest distinct period of two bases on a base-by-base grid. The zero-frequency component, which depends on the overall base counts, is omitted. A frequency of 1/3 corresponds to a period of three bases.*

In the coding sequence, the power at $f=1/3$ is about 7.1, against a median power of about 0.63 across the plotted frequencies. The ratio $7.1/0.63$ is a little over 11, and this is the highest plotted peak. In the intron, the power at the same frequency is about 0.64, near its median of 0.60. The peak is a feature of these letters. It says little about the exact position of any splice junction.

To see whether short sequence patterns transfer between genes, we can train a classifier on known regions and test it on genes it did not see. The model below uses base context alone. It does not receive the spectrum, the enclosing region’s length, or the reading phase. A simple one models each kind of sequence as a Markov chain, in which the probability of each base depends on the $k$ bases before it. For a given preceding string, the model counts how often each base follows it. To estimate a conditional probability, add one count for the proposed next base and divide by the total count for that context plus four, one extra count for each possible next base. The score for a window multiplies these probabilities after the first $k$ bases, which supply the initial context. The code adds their logarithms instead of multiplying small numbers. It assigns the window to the model with the higher score.

```python
from collections import Counter
from math import log

def train(seqs, k):
    counts, contexts = Counter(), Counter()
    for seq in seqs:
        for i in range(k, len(seq)):
            counts[seq[i - k:i + 1]] += 1
            contexts[seq[i - k:i]] += 1
    def log_prob(seq):
        return sum(log((counts[seq[i - k:i + 1]] + 1) /
                       (contexts[seq[i - k:i]] + 4))
                   for i in range(k, len(seq)))
    return log_prob

def is_coding(window, coding_model, intron_model):
    return coding_model(window) > intron_model(window)
```

#### A small test on held-out genes

To give the classifier a test we can reproduce, select ten named genes from MANE Select v1.0 on GRCh38. Train on ACTB, CD3D, GAPDH, LDHA and RPLP0. Test on ALB, HBA1, HBB, INS and MYL1. Keeping both globins on the test side avoids training on one globin and calling recognition of the other an independent test of the same sort. The genes were chosen for a worked example. They do not constitute a representative sample of human genes.

Use nonoverlapping windows of 120 bases. On each coding piece and each intron, start at its 5′ end, take whole windows and discard the remainder. We take coding windows from **individual genomic CDS pieces**, so no artificial splice junction occurs inside a window. We also exclude untranslated regions. This gives 23 coding and 167 intron windows for training, and 18 coding and 330 intron windows for testing. Different windows from the same gene can still be correlated.

A classifier that always answers “intron” would get $330/(18+330) \approx 94.8\%$ of the test windows right. It would fail every coding window. To give the classes equal weight, compute the fraction classified correctly **within** each class and average the two fractions. Let $N_c$ and $N_i$ be the number of coding and intron windows, and $n_c$ and $n_i$ the number correct in each of those classes. Then

$$
\text{balanced accuracy}=\frac12\left(\frac{n_c}{N_c}+\frac{n_i}{N_i}\right).
$$

The always-intron rule scores 50% by this measure. The GC rule is trained by trying each possible count from 0 to 120 and choosing the threshold that gives the best training score. It chooses 65 bases, about 54% of a window. For the Markov scores, a window goes to the coding class when the coding model has the higher score. The intron class receives ties.

| Model | Balanced accuracy on the five test genes |
| --- | ---: |
| GC count threshold selected on training windows | 66.9% |
| Single bases, $k=0$ | 63.6% |
| Two preceding bases, $k=2$ | 79.5% |
| Five preceding bases, $k=5$ | 54.9% |

The two-base context does better on this split, while the five-base model does worse. Five preceding bases allow $4^5=1{,}024$ different contexts before the model even considers which base comes next. A small training set can leave many of those combinations poorly estimated. The experiment alone cannot identify the cause of the decline or show whether the two-base model used a signal specific to codons. Even if it gives a reliably useful score for the middle of a region, boundary finding is a separate test.

> [!note]- Reproduce the held-out comparison
> Run this code after the `train` definition above. The two input sources are the MANE Select RefSeq annotation and the UCSC sequence API. The annotation comes in GFF, the General Feature Format. Its coordinates start at 1 and include the end coordinate. Subtract one from the start to obtain the UCSC interval convention. On a minus-strand gene, reverse and complement each window's parent segment before making the windows.
>
> ```python
> import gzip
> import json
> from collections import defaultdict
> from urllib.request import urlopen
>
> training = ["ACTB", "CD3D", "GAPDH", "LDHA", "RPLP0"]
> testing = ["ALB", "HBA1", "HBB", "INS", "MYL1"]
> wanted = set(training + testing)
> transcripts = {}
> features = defaultdict(lambda: defaultdict(list))
> mane_url = (
>     "https://ftp.ncbi.nlm.nih.gov/refseq/MANE/MANE_human/release_1.0/"
>     "MANE.GRCh38.v1.0.refseq_genomic.gff.gz"
> )
> with urlopen(mane_url, timeout=30) as response:
>     annotation = gzip.decompress(response.read()).decode()
> for line in annotation.splitlines():
>     if line.startswith("#"):
>         continue
>     chrom, _, kind, lo, hi, _, strand, _, attrs = line.split("\t")
>     fields = dict(field.split("=", 1) for field in attrs.split(";") if "=" in field)
>     name = fields.get("gene")
>     if name not in wanted:
>         continue
>     lo, hi = int(lo) - 1, int(hi)
>     if kind == "mRNA" and "MANE Select" in fields.get("tag", "").split(","):
>         transcripts[name] = (fields["ID"], chrom, lo, hi, strand)
>     if kind in ("exon", "CDS"):
>         features[fields["Parent"]][kind].append((lo, hi))
>
> def make_windows(names, size=120):
>     coding, intronic = [], []
>     for name in names:
>         transcript, chrom, lo, hi, strand = transcripts[name]
>         url = (
>             "https://api.genome.ucsc.edu/getData/sequence"
>             f"?genome=hg38;chrom={chrom};start={lo};end={hi}"
>         )
>         with urlopen(url, timeout=30) as response:
>             dna = json.load(response)["dna"].upper()
>         exons = sorted(features[transcript]["exon"])
>         introns = [(a[1], b[0]) for a, b in zip(exons, exons[1:])]
>         for intervals, windows in [(features[transcript]["CDS"], coding),
>                                    (introns, intronic)]:
>             for start, end in intervals:
>                 segment = dna[start - lo:end - lo]
>                 if strand == "-":
>                     segment = reverse_complement(segment)
>                 windows.extend(segment[i:i + size]
>                                for i in range(0, len(segment) - size + 1, size))
>     return coding, intronic
>
> def balanced_accuracy(coding, introns, predict):
>     coding_recall = sum(predict(s) for s in coding) / len(coding)
>     intron_recall = sum(not predict(s) for s in introns) / len(introns)
>     return (coding_recall + intron_recall) / 2
>
> def gc_count(sequence):
>     return sum(base in "GC" for base in sequence)
>
> train_c, train_i = make_windows(training)
> test_c, test_i = make_windows(testing)
> threshold = max(range(121), key=lambda t: balanced_accuracy(
>     train_c, train_i, lambda s: gc_count(s) >= t
> ))
> print(balanced_accuracy(test_c, test_i, lambda s: gc_count(s) >= threshold))
> for k in (0, 2, 5):
>     coding_model, intron_model = train(train_c, k), train(train_i, k)
>     print(balanced_accuracy(test_c, test_i,
>                             lambda s: coding_model(s) > intron_model(s)))
> ```

#### From interval scores to a transcript

The classifier receives a window and returns one score for the whole window. If a window straddles a join or a boundary, the labels used for pure windows no longer describe its contents. For annotation, the input problem is to locate a set of plausible boundaries, choose which segments are transcribed, and distinguish coding from untranslated parts.

Neighboring positions cannot in general be labeled independently. For an ordinary protein-coding transcript, we expect coding segments to connect in a frame and leave the first in-frame stop at the end. A typical splice site also has supporting sequence near it. Those are constraints on whole arrangements of segments. One can assign a score to the contents and length of a candidate segment and another score to each join. A dynamic program can then reuse the best preceding scores as it extends candidate transcripts. This is the connection to gene finders based on hidden Markov models, such as GENSCAN. RNA measurements provide independent evidence about which of the feasible joins are actually used in a sample. [Burge and Karlin](https://doi.org/10.1006/jmbi.1997.0951).

The spliceosome does not run the same prediction problem. It is brought to sites on an RNA molecule by physical interactions with sequence landmarks and proteins. Its product is a joined RNA. In many genes different arrangements can survive as different RNA products, as we will see next.

### Alternative splicing and exceptions

Since the exons are separate pieces, they do not have to be joined in the same way every time. In many genes an exon may be included in one mRNA and left out of another. This is called **alternative splicing**, and it takes several forms:

![Four kinds of alternative splicing, each shown as a pre-mRNA with the joins of two different mRNAs drawn above and below it: an exon included or skipped, one of two exons chosen, an exon ending at one of two positions, and an intron kept](files/dna-alt-splicing.svg)

*Four kinds of alternative splicing. Blue and rust arcs distinguish two possible RNA products. Where an intron is retained, the bracket marks the continuous RNA, including that intron.*

One gene can then give several different proteins, and the cell can control which one it makes. A well-studied example comes from the gene for calcitonin, a hormone made in the thyroid. In nerve cells the RNA of the same gene is processed differently, including a different RNA end, and gives an mRNA for a different peptide, called CGRP (Amara et al., 1982). Alternative processing can change the RNA or protein made from one locus. Some splice variants change a UTR, and others are degraded.

Whether a variant gives a sensible protein depends on the reading frame. The ribosome reads the mRNA in consecutive groups of three bases from the start codon, so the grouping of every later base depends on how many bases come before it. This grouping is called the reading frame, and Part 5 describes it in detail. If an internal coding exon whose length is a multiple of three is left out, the codons after the join keep their grouping, and the protein loses the amino acids of that exon. A new codon formed across the join can still change one amino acid. If the exon's length is not a multiple of three, every codon after the join is read out of step. Exon 2 of HBB, with 223 bases, is of the second kind, and the section on the protein from HBB shows what skipping it would do.

There are exceptions in the other direction too. About 5% of the genes in the set above have no introns, so there is nothing to splice. And some RNAs never become mRNA, because the RNA itself is the product.

The finished mRNA leaves the nucleus through a **nuclear pore**, a channel in the membrane around the nucleus. For nuclear HBB, the next step takes place at ribosomes in the cytosol.

> [!question]- Intron 1 of HBB has 130 bases, which is not a multiple of three, and removing it does not disturb the reading frame. Skipping exon 2, with 223 bases, does. Why the difference?
> The reading frame is defined on the mRNA, which never contains the intron. Removing an intron of any length leaves the mRNA as it should be. Skipping exon 2 removes 223 bases from the mRNA itself, and since $223 = 3 \times 74 + 1$, every codon after the join is shifted by one base.

> [!question]- In the made-up gene, suppose the 5′ UTR had 120 bases instead of 100 and the 3′ UTR were unchanged. What would be wrong?
> The coding sequence would have $1{,}000 - 120 - 150 = 730$ bases, and 730 is not divisible by three. A coding sequence always consists of whole codons, so the lengths of the UTRs and the coding sequence cannot be chosen independently.

> [!question]- Why does balanced accuracy on windows wholly inside a coding segment or intron fail to establish exon-boundary accuracy?
> The scoring question is different. A window classifier provides a score for a segment supplied in the input. It is not trained to locate the boundary within a mixed window. A model for gene annotation also needs candidate joins, lengths, reading-frame constraints, and a way to compare whole transcript structures.

## Part 5. From messenger RNA to protein

### Codons

The second codon in HBB's messenger RNA is `GUG`. At this point the ribosome needs to add valine to the chain. How do those three bases bring valine into reach?

Valine arrives attached to a small RNA molecule called **transfer RNA**, or **tRNA**. One end holds the valine. At the other end are three bases, `CAC`, that line up with `GUG` on the messenger RNA. G pairs with C, U pairs with A, and G pairs with C. The three bases on the tRNA are its **anticodon**. When they pair with the codon, they hold the carrier in place so the ribosome can add its valine to the chain.

![A transfer RNA holds valine at one end while its CAC anticodon pairs with the GUG codon on the messenger RNA.](files/dna-trna-valine.svg)

*The dashed lines show base pairing. The solid attachment at the top connects valine to the tRNA. The ribosome, which holds the RNAs in place, is left out of the drawing.*

An enzyme attaches valine to the tRNA before it reaches the ribosome. A tRNA carrying its amino acid is called **charged**. We will return to how the enzyme loads the carrier after following what happens inside the ribosome. [Molecular Biology of the Cell, translation](https://www.ncbi.nlm.nih.gov/books/NBK26829/).

The **genetic code** describes which codons correspond to which amino acids. With four RNA bases, three positions give $4^3=64$ possible triplets. In the standard code, 61 specify amino acids and three, UAA, UAG and UGA, signal a stop.

Several codons can call for the same amino acid. GCU, GCC, GCA and GCG all call for alanine. At the third position of some codons, pairing is flexible enough for a single tRNA to read more than one of them.

Why is three the smallest possible group size for this kind of code? Two bases would give only $4^2=16$ combinations, too few for 20 amino acids. Three gives room for all 20 and for stop signals. This count tells us how many distinct messages can fit in a triplet. Which triplets correspond to particular amino acids is a property of the translation machinery. [NCBI, standard genetic code](https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi).

The dictionary below uses the standard code and represents a stop with an asterisk. The function `read` starts at a supplied position, reads complete RNA triplets, and either stops at a stop codon or runs out of complete triplets. The wrapper `translate` takes the first AUG as a shortcut. We will check where that shortcut works for HBB and where it fails.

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

#### Reading frames

A stretch of the new HBB RNA will be read in groups of three. Those groups, called **codons**, specify amino acids or mark the end of the chain. The first group fixes how all the later groups line up. For example, `AUGGUGCAU` can be split as `AUG GUG CAU`. Starting one base later gives `UGG UGC` with two bases left over. These are different **reading frames**, meaning different ways of grouping the same string into successive triplets. A ribosome needs the finished RNA sequence and a start position to read in the intended frame.

![Three ways to divide the same nine HBB bases into triplets. Only the first is used for HBB here.](files/dna-frames.svg)

*The lower rows show the meaning of the complete triplets in other frames. They illustrate grouping. The ribosome normally starts this chain at AUG in the first row.*

The first codon read determines the frame. How does the machinery find it? Proteins bind the cap and help recruit the small subunit of the ribosome with an initiator tRNA carrying methionine. That complex travels along the 5′ part of the mRNA. At a suitable AUG, the anticodon pairs with AUG and the large subunit joins. This positions the first amino acid and leaves room for the next tRNA beside it. Bases surrounding AUG help determine how often the complex starts there. An AUG encountered inside an already translated stretch specifies another methionine without restarting the process. [Mechanism of eukaryotic translation initiation](https://pmc.ncbi.nlm.nih.gov/articles/PMC34618/), [Kozak's start-context experiment](https://pubmed.ncbi.nlm.nih.gov/3943125/).

Once the frame is fixed, each later triplet is read in that grouping. A substitution in the coding region can change the amino acid, leave it the same, or introduce an early stop. An insertion or deletion of one coding base changes how downstream triplets are grouped. In this table the groups are drawn over the same region of HBB, so the effect of changing one base or adding one base is visible.

| RNA, codons 6 to 11 of HBB | Change | Protein |
| --- | --- | --- |
| `CCU GAG GAG AAG UCU GCC` | None | Pro-Glu-Glu-Lys-Ser-Ala |
| `CCU GAA GAG AAG UCU GCC` | G to A in codon 7 | Pro-Glu-Glu-Lys-Ser-Ala |
| `CCU GUG GAG AAG UCU GCC` | A to U in codon 7 | Pro-Val-Glu-Lys-Ser-Ala |
| `CCU GAG UAG AAG UCU GCC` | G to U in codon 8 | Pro-Glu, then stop |
| `CCU GAG AGA GAA GUC UGC C` | A inserted after codon 7 | Pro-Glu-Arg-Glu-Val-Cys |

The third row is the change that causes sickle cell disease. In the fourth, the chain ends after seven amino acids. In the last, every codon after the insertion is read one base out of step.

The same reasoning predicts what happens when three neighboring letters are deleted. The groups after the gap fall back into their old places, so a three-base deletion reduces the length by one residue. Its effect on the protein depends on which residue is lost and what happens at the join. If the deletion lies across two codons, the amino acid at the join may change as well.

#### Choosing the start codon

The start codon is found by a search. Cap-binding proteins recruit the small subunit of the ribosome, together with the initiator tRNA carrying methionine. The initiation complex moves along the 5′ UTR toward the 3′ end. This movement is called **scanning**. Each time an AUG passes, the anticodon of the methionine tRNA can pair with it. If it does, the ribosome stops, its large subunit joins, and translation begins.

An AUG can pair with the initiator anticodon, but forming a stable initiation complex depends on its context. Whether the ribosome stops depends on the bases around it. Marilyn Kozak changed these bases one at a time in a gene for the insulin precursor and found that the amount of protein varied over a 20-fold range, with `ACCAUGG` as the best context (Kozak, 1986). Two positions matter most. Position −3, three bases before the A of the AUG, should be A or G, and position +4, the base right after the AUG, should be G. A survey of 699 vertebrate mRNAs by Kozak (1987) found a strong preference for A or G at −3. These frequencies describe annotated start contexts rather than a single complex’s probability of stopping. HBB has A at −3 and G at +4:

```python
mrna[45:54]          # ACACCAUGG
mrna[47], mrna[53]   # ('A', 'G')
```

When the context is weak, some ribosomes pass the first AUG and start at a later one. This is called **leaky scanning**. If the later AUG is in the same frame, the result is a shorter version of the protein that lacks its beginning. If it is in another frame, the result is an unrelated chain. In HBB the next AUG starts 64 bases downstream of the usual AUG. Since 64 leaves a remainder of one when divided by three, it sets a different frame. In the reference mRNA, counting the complete triplets from that downstream AUG up to the first in-frame stop gives 39 amino acids. That count assumes that initiation occurred there. It gives no frequency for downstream initiation. In some genes, leaky scanning contributes to the production of two proteins from one mRNA.

Scanning also shows a limitation of `translate`, which starts at the first AUG. The real start codon is not always the first. Some 5′ UTRs contain an AUG before the annotated start. Ribosomes may start at such an upstream AUG, translate a short stretch and stop, and some of them then resume scanning. For HBB the first AUG is the right one, because its 5′ UTR contains none.

#### The protein from HBB

For HBB, the first AUG comes after the 50 untranslated bases, and the function returns the 147 amino acids of beta-globin:

```python
mrna.find("AUG")     # 50
protein = translate(mrna)
len(protein)         # 147
protein[:10]         # MVHLTPEEKS
```

The numbers can be checked against each other. A protein of 147 amino acids needs $3 \times 147 = 441$ bases, plus 3 for the stop codon, which gives the 444 bases of coding sequence found earlier. The mRNA has 628 because it also contains the untranslated regions.

The code also makes it possible to see what happens if an earlier step goes wrong. The first line below translates the RNA with its introns left in. The rest repeats the splicing with a cut that is off by one base:

```python
translate(pre_mrna)  # introns left in: 61 long
off = [(0, 142), (273, 495), (1345, 1608)]
bad = "".join(pre_mrna[a:b] for a, b in off)
translate(bad)       # one base off: 60 long
```

Both results are much too short. Both strings leave the intended frame. In a model of independently drawn, equally likely codons, the chance of a stop at each triplet is $3/64$. If $W$ is the expected number of draws through the first stop, the first draw always counts. With probability $61/64$ it is a sense codon and we expect another $W$ draws from there. Thus $W=1+(61/64)W$, or $W=64/3$, about 21 draws including the stop. This is a toy background calculation. Real introns and shifted coding frames have biased and dependent bases. The actual positions of stops here come from the strings we passed to the code. As with the wrong strand, Python reports no error. An unexpectedly short result is a reason to check the strand, coordinates and exon boundaries. Actual cells can retain or degrade some of these abnormal RNAs, so translation by this program is a conditional calculation.

Leaving out a whole exon has the same effect if its length is not a multiple of three. Exon 2 of HBB has 223 bases, one more than a multiple of three:

```python
skipped = "".join(pre_mrna[a:b] for a, b in [(0, 142), (1345, 1608)])
len(translate(skipped))                  # 83
translate(skipped)[:30] == protein[:30]  # True
```

The first 30 amino acids are correct, because their codons lie in exon 1. After the join every codon is read one base out of step.

The substitution that causes sickle cell disease can now be traced to the DNA. Six codons precede residue 7, so its coding bases are 19 through 21. Position 20 on the HBB coding strand changes from A to T in HbS. Thus DNA `GAG` becomes `GTG`, and RNA `GAG` becomes `GUG`. The latter is decoded as valine (V) in place of glutamate (E).

```python
sickle = mrna[:69] + "U" + mrna[70:]
translate(sickle)[:10]  # MVHLTPVEKS
```

If the G before that A is replaced by A instead, the codon becomes AAG, which stands for lysine. This variant is known as hemoglobin C, and its effects are much milder, although it alters the same amino acid. The genetic code tells us which amino acid changes. How much harm the change does depends on where the amino acid sits in the folded protein and on what replaces it.

Translation also loses information. An mRNA sequence, a start and the genetic code determine the order of residues in the initial chain. Several coding sequences can produce the same chain because most amino acids have several codons. For example, with AUG fixed as the start, there are four choices for the next codon (valine) and two for the one after that (histidine). Their choices are independent in this enumeration, so these first three positions allow $1\times4\times2=8$ triplet strings. Multiply the number of codons for each remaining residue along the reference chain, then multiply by three to allow any standard stop codon. The result is about $10^{74}$ coding strings. The count excludes the UTRs and leaves open which messages a cell would express efficiently.

### Translation

Before the first peptide bond forms, the initiator tRNA still holds methionine at AUG. A second charged tRNA pairs with the neighboring GUG and carries valine. The ribosome holds the two tRNAs so that valine's free amino group is close to the carbon that links methionine to its tRNA.

![Three successive ribosome states. Separate tRNAs hold methionine and valine, the new Met–Val chain stays attached only to the valine tRNA, and movement brings CAU into the open site.](files/dna-hbb-peptide-transfer.svg)

*The mRNA runs 5′ to 3′ from left to right. The tRNA anticodons are shown 3′ to 5′ so their bases align with the codons. Above each anticodon, a stem stands for the rest of the tRNA. The line from a residue to its carrier denotes a covalent attachment. The RNA and protein parts of the ribosome are shown together as the shaded area.*

Valine's amino nitrogen forms a peptide bond to methionine's carboxyl carbon. As it does so, the bond holding methionine to its original tRNA breaks. The Met–Val chain is now attached **only to the valine tRNA**, through the carboxyl end of valine. The ribosome advances by one codon. The spent tRNA can leave, the carrier with Met–Val moves into the position that held methionine, and the next codon, CAU, is ready for a histidine tRNA. The same transfer then puts Met–Val onto histidine. Every advance exposes the next codon, and every transfer lengthens the chain at its carboxyl end. [Peptide transfer mechanism](https://pmc.ncbi.nlm.nih.gov/articles/PMC1810234/).

The ribosome positions the tRNAs and catalyzes the transfer. Its own RNA contributes to the active site, and other proteins help deliver charged tRNAs. At the stop codon, a release factor helps free the chain from its final tRNA. [Ribosome catalysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC2656218/).

The next drawing shows the same events in order of time, from top to bottom. Each vertical line is one of the molecules involved, and each arrow shows what one of them passes to or does to another.

![Sequence diagram of the translation of beta-globin with the participants mRNA, ribosome, charged tRNA and release factor, from the start codon AUG to the stop codon UAA](files/dna-translation-sequence.svg)

*Sequence diagram of the translation of beta-globin, from its start codon to its stop codon.*

At the end, the mRNA is unchanged and can be used again. One mRNA is normally translated many times, often by several ribosomes at once, one behind the other.

#### Loading the tRNA

The ribosome checks whether the anticodon fits the codon. It does not check whether the tRNA carries the right amino acid. If a tRNA with the anticodon for valine were loaded with another amino acid, the ribosome would build that one into the protein without noticing.

The correct pairing has to be made earlier, when the tRNA is loaded, or charged. This is done by enzymes called **aminoacyl-tRNA synthetases**, one kind for each amino acid. These enzymes establish which cargo each tRNA carries. The ribosome then matches the loaded carrier to a codon. Together the two selections implement the correspondence represented by the dictionary. Release factors supply the stop interpretation.

A tRNA ready for charging ends in CCA. The amino acid attaches to an oxygen on the final A's ribose, at the 2′ or 3′ position. The synthetase first activates the amino acid using **ATP**, adenosine triphosphate. Adenosine is adenine attached to ribose. The three phosphates give ATP its name and have the same α, β and γ positions shown earlier. Pβ and Pγ leave as pyrophosphate. The rest is **AMP**, adenosine monophosphate, with just Pα. At this intermediate stage the amino acid is attached to AMP, forming what the reaction below calls **aminoacyl-AMP**. In the second step the enzyme transfers that amino acid to the tRNA, forming **aminoacyl-tRNA**, and lets AMP go. The arrows show the reactants on the left and the products on the right. [Ibba and Söll, aminoacyl-tRNA synthesis](https://doi.org/10.1146/annurev.biochem.69.1.617).

$$
\begin{aligned}
\text{amino acid} + \text{ATP} &\rightarrow \text{aminoacyl-AMP} + \text{pyrophosphate} \\
\text{aminoacyl-AMP} + \text{tRNA} &\rightarrow \text{aminoacyl-tRNA} + \text{AMP}
\end{aligned}
$$

Another enzyme splits the pyrophosphate into two phosphates, which releases more energy and makes the first step practically irreversible. The amino acid is now attached through an ester bond to its carrier. Once that residue is at the growing end of the chain, the ester link makes transfer to the next amino group favorable. The cost of each peptide bond is thus paid in advance, when the tRNA is charged.

Recognizing the tRNA is the easier half of the task. A tRNA is a large molecule, and the synthetase can touch it in many places, often including the anticodon. Amino acids are small, and some differ very little. Valine and isoleucine differ by one carbon atom and its hydrogens. The pocket of the synthetase for isoleucine is shaped for isoleucine, but valine is smaller and also fits, only a little less well, so the enzyme sometimes attaches valine to AMP. A second site on the same enzyme deals with this. It is too small for isoleucine but large enough for valine, and it breaks the bond of a valine that reaches it, so that very little valine ends up on the tRNA for isoleucine (Fersht, 1977). For valine and isoleucine, the two sites solve two different problems. The first selects a substrate that fits. The editing site removes the smaller of these two when it is selected by mistake.

#### Speed and mistakes

To see how length affects the time and reliability of translation, take two residues per second and one substitution per 10,000 positions as example inputs. One can divide each chain length by the assumed speed to obtain the times in the table. The same error rate per residue gives different probabilities of an entirely correct chain. [Translation-rate measurements and their variation](https://pmc.ncbi.nlm.nih.gov/articles/PMC5314775/), [textbook fidelity estimate](https://www.ncbi.nlm.nih.gov/books/NBK26829/). Write $n$ for the number of residues in the chain and $\varepsilon$ (epsilon) for the assumed probability of a substitution at any one position. The probability that one position is correct is $1-\varepsilon$. In this model substitutions are independent, so to find $P_{\rm correct}$, the probability that every position is correct, multiply $n$ factors of $1-\varepsilon$.

$$
P_{\rm correct}=(1-\varepsilon)^n
$$

| Protein | Amino acids | Time for one ribosome | Chance of no mistakes |
| --- | --: | --: | --: |
| Beta-globin | 147 | 74 seconds | 99% |
| Dystrophin | 3,685 | 31 minutes | 69% |
| Titin | 35,991 | 5 hours | 3% |

This calculation rests on two simplifying assumptions. It takes the chance of a mistake to be the same at every position, although it depends on the codon and on how many competing tRNAs of similar shape are present. It also takes mistakes at different positions to be independent, although a condition that raises the error rate, such as a shortage of one amino acid, affects many positions of the same chain. The numbers in the table show orders of magnitude rather than measured values.

An error-free chain and a functional chain are different outcomes. The effect of a substitution depends on which residue changed and what the chain needs to do. The formula nevertheless shows why the error rate has to be low. If it were one in 1,000, only 1 in 40 dystrophin molecules would be free of mistakes. A substitution made during translation and a substitution in DNA affect different numbers of molecules. It affects one protein molecule, which will be broken down, while a change in the DNA affects every RNA and every protein made from that copy of the gene, and is passed on when the cell divides.

#### The source of the amino acids

The first part described the three sources of the free amino acids in the cytosol, which are food, the breakdown of old proteins and manufacture inside the cell. Translation connects to this supply through the synthetases. They take amino acids from the pool and load them onto tRNA, and only loaded tRNA can be used by the ribosome.

The nine essential amino acids are histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan and valine. If one of them runs short, its tRNAs are no longer loaded fast enough, and ribosomes slow down or stop at the codons for it. A shortage affects chains that require that residue. Human beta-globin itself has no isoleucine, while many other chains do. Ribosomes can slow or stall when a needed charged tRNA is scarce.

Amino acids carry electric charges and cannot cross the hydrophobic interior of the cell membrane without help, which is why the transport proteins are needed.

![Dietary protein is digested, its amino acids pass from the blood through membrane transporters into the free amino acid pool in the cytosol, which protein recycling and metabolism also supply. Synthetases charge tRNA, and the ribosome joins the amino acids in the order given by mRNA from the nucleus](files/dna-amino-acid-supply.svg)

*The three routes into the common supply are digestion, recycling and synthesis. The synthetase step makes those free amino acids available to the ribosome as cargo. The mRNA supplies the order.*

#### Folding and finishing

A growing chain can begin to fold while it still emerges from the ribosome. Some chains need chemical changes, cofactors or partners before they can do their work. The chain tends to fold so that the hydrophobic amino acids end up inside, away from the water. The order of the amino acids determines where the hydrophobic ones are along the chain, and so it largely determines the shape. Some proteins need the help of other proteins, called **chaperones**, to fold correctly.

Many proteins are then cut, modified chemically, or combined with other chains. Mature beta-globin has lost its first methionine, so it contains 146 residues. Two beta-globin chains then combine with two alpha-globin chains, which are made from another gene, to form hemoglobin.

Proteins that will leave the cell take a different route. Antibodies are an example. Their chains are made by ribosomes on the surface of the endoplasmic reticulum, a system of membranes in the cell, and pass into it as they grow. A sequence near the start of each growing antibody chain directs the ribosome to the ER. The chains enter the compartment as they grow, where they are folded and assembled. They are processed further on their way out of the cell. This route is called the secretory pathway.

> [!question]- The A three bases before the start codon of HBB is changed to U. What would you expect to happen?
> A purine at position −3 strongly favors initiation in the tested scanning contexts. With a U there, more ribosomes would pass the start codon during scanning. Some could pass the usual AUG. If the next AUG, 64 bases downstream, were used, the shifted frame would specify a short chain unrelated to beta-globin. Less beta-globin would be made from each mRNA, although the chains that are made would be normal.

> [!question]- If the ribosome made one mistake in every 1,000 amino acids, what share of beta-globin chains would be free of mistakes?
> With $\varepsilon=1/1{,}000=0.001$ and $n=147$, the probability of a completely correct chain is $P_{\rm correct}=(1-0.001)^{147}\approx0.86$, or 86%. That compares with about 99% at the illustrative rate of one in 10,000.

> [!question]- Where does the energy for transferring the growing chain to the next amino acid come from?
> From the activated ester link to the tRNA that holds the growing chain. The synthetase made this bond using ATP, which was split into AMP and pyrophosphate, so the energy for each peptide bond was paid when the tRNA was charged.

## Part 6. Regulation and the flow of information

### From a signal to a protein

Parts 3 through 5 followed the same HBB molecule on its way from DNA to a chain. We can now ask what happens upstream of that process. One way to change the amount of RNA a cell makes is to change which regulatory proteins are active. The next figure puts that control point on the map of the cell.

![A cell with its nucleus. An external chemical signal reaches the nucleus, where polymerase transcribes DNA into pre-mRNA with exons and introns, and RNA processing gives mature mRNA. The mRNA leaves through a nuclear pore into the cytoplasm, where a ribosome on the mRNA joins amino acids into a chain that is folded and processed further](files/dna-cell-places.svg)

*Where the steps happen in a human cell. The three exons keep their colors after processing. The colors of the amino acids are not related to them. The dashed path shows the signal being relayed, often from a receptor at the cell surface. It leaves out the intermediate proteins. Blue, green and rust identify the RNA exons in the nucleus. The separate amino acid circles show the local supply. The tRNAs that deliver those amino acids are omitted from this overview.*

The sequence diagram shows the same pathway in time. Its steps are drawn in order for clarity. Different transcripts and ribosomes can act at once, and a polymerase can continue copying while the emerging RNA is being processed. Here “nascent” means the RNA is still being made, and “polyadenylation” is addition of the poly-A tail.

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

Several steps can change the output. The molecular state of the cell affects how often transcription begins at a promoter. RNA stability affects how long each finished transcript is available, and translation initiation affects how often it makes a chain. For a protein that will be secreted, production and release also have different time courses. Later we will examine insulin, where a cell can change how much protein reaches the blood before making another copy of its gene’s RNA.

A cell's usual set of active genes depends on its identity and developmental history. Many genes are expressed under ordinary conditions and respond to changes in cell state without requiring an external trigger for each transcript.

### The central dogma

For the sequence operations in the HBB walkthrough, we can set the enzymes aside briefly and compare the inputs and outputs. Transcription builds a complementary RNA. Splicing connects stretches in that RNA. Translation reads the surviving coding triplets from a start.

| Step | Sequence given | Operation | Product recorded |
| --- | --- | --- | --- |
| Replication | The two parental DNA strands | Build one complement for each strand | Two DNA duplexes |
| Transcription | Template DNA, written 5′ to 3′ | Reverse complement, using U in the product | RNA written 5′ to 3′ |
| Splicing | Precursor RNA plus the positions of its introns | Remove the introns and join the exons | The joined, templated portion of the mRNA |
| Translation | mRNA and a start position | Read triplets in that frame through the first in-frame stop | Sequence of the new chain |

The table groups together operations that can be represented with strings. Crick had a narrower question when he described **sequence information**: can the units in one molecule determine, unit by unit, the order in a newly made molecule? On this definition, splicing changes an existing RNA by joining its pieces. Transcription, replication and translation transfer sequence information to a different molecule.

Crick organized the possible transfers among DNA, RNA and protein into a matrix in 1970. The labels below reflect his historical categories. “General” marks the familiar routes shared broadly among organisms. “Special” marks proposed or observed transfers in particular biological or experimental contexts.

| From | To DNA | To RNA | To protein |
| --- | --- | --- | --- |
| DNA | General | General | Special |
| RNA | Special | Special | General |
| Protein | Excluded for sequence transfer | Excluded for sequence transfer | Excluded for sequence transfer |

RNA can template DNA. Telomerase uses an RNA template to extend chromosome ends. Reverse transcription also occurs in some viruses, and some viruses copy RNA into RNA. Crick listed direct DNA-to-protein transfer as a special possibility. The HBB sequence reaches the ribosome in an RNA copy.

The **central dogma** refers to the last row. A protein can influence whether a gene is transcribed. A protein can also affect the conformation of another protein. In both cases it is the interaction between molecules that has an effect. The order of the amino acids in one protein is not being copied, residue by residue, into DNA, RNA or a new protein. [Crick, 1970](https://doi.org/10.1038/227561a0), [telomerase mechanism](https://www.ncbi.nlm.nih.gov/books/NBK26826/).

### Numbers of mRNA and protein molecules

A developing red blood cell and a liver cell have essentially the same inherited DNA. They use different sets of genes because they have different regulatory proteins and different regions of DNA available for those proteins to bind. Even within one kind of cell, a gene can turn up or down over time. An RNA measurement at one moment counts molecules that are still present from earlier transcription. To interpret it, we need to account for both how RNA is made and how it is lost.

Imagine an HBB-expressing cell under constant conditions. Let $t$ be elapsed time in hours, and let $m(t)$ and $p(t)$ be the mean numbers of mature HBB mRNAs and beta-globin chains per cell at that time. We will often write $m$ and $p$ without the time argument. The model holds four rates constant:

| Symbol | Meaning | Units |
| --- | --- | --- |
| $k_m$ | Rate at which one cell adds mature HBB mRNA to its RNA pool | mRNA molecules per cell per hour |
| $k_p$ | Rate at which one mRNA produces new beta-globin chains | chains per mRNA per hour |
| $\gamma_m$ | Loss rate for an individual mRNA | per hour |
| $\gamma_p$ | Loss rate for an individual beta-globin chain | per hour |

The subscripts $m$ and $p$ refer to mRNA and protein. The Greek letter $\gamma$ (gamma) marks a loss rate per molecule.

![HBB DNA supplies a template for production of mRNA, counted by m. The mRNA supports production of beta-globin chains, counted by p. Each pool loses molecules over time.](files/dna-expression-pools.svg)

*The arrows between boxes represent production directed by a template. Making protein does not consume the mRNA. The downward arrows represent losses from the two pools.*

Over a short interval $\Delta t$, the RNA pool gains about $k_m\Delta t$ molecules per cell. If the probability that any one mRNA is lost in the interval is about $\gamma_m\Delta t$, a pool of $m$ molecules per cell loses about $m\gamma_m\Delta t$ on average. Over the same interval each mRNA makes about $k_p\Delta t$ chains, so the protein pool gains about $mk_p\Delta t$ and loses about $p\gamma_p\Delta t$. Divide the change in each pool by $\Delta t$ and take the short-interval limit. The result describes how fast the average counts change:

$$
\frac{dm}{dt}=k_m-\gamma_m m,
\qquad
\frac{dp}{dt}=k_p m-\gamma_p p.
$$

At steady state, the inflow to each pool equals its loss. Write $m_*$ and $p_*$ for these steady-state counts. Setting the two derivatives to zero gives $k_m=\gamma_m m_*$ and $k_p m_*=\gamma_p p_*$. For positive loss rates, dividing by the respective rate gives

$$
m_*=\frac{k_m}{\gamma_m},
\qquad
p_*=\frac{k_p m_*}{\gamma_p}.
$$

How does the short-interval loss rate translate into the fraction left after an hour or a day? Let $T$ be the time from the start of observation until a molecule is lost, and write $S(t)=\Pr(T>t)$ for the probability that it is still present at time $t$. Use $\gamma$ for the constant loss rate of whichever molecule we are considering, $\gamma_m$ for an mRNA or $\gamma_p$ for a chain. A molecule that has survived to time $t$ survives the next short interval $\Delta t$ with probability approximately $1-\gamma\Delta t$. Multiplying by the probability of getting to $t$ gives $S(t+\Delta t)\approx S(t)(1-\gamma\Delta t)$. Subtract $S(t)$, divide by $\Delta t$, and take the limit to get $dS/dt=-\gamma S$. Since we start with a molecule that is present, $S(0)=1$. Integrating $(1/S)dS/dt=-\gamma$ from 0 to $t$ gives $\ln S(t)=-\gamma t$. Thus

$$
\Pr(T>t)=S(t)=e^{-\gamma t},
\qquad
\Pr(T\leq t)=1-e^{-\gamma t}.
$$

The **half-life** $t_{1/2}$ is the time at which the survival probability is one half. Setting $S(t_{1/2})=1/2$ and taking natural logs gives $-\gamma t_{1/2}=\ln(1/2)=-\ln2$, so

$$
t_{1/2}=\frac{\ln 2}{\gamma}.
$$

If the cell stops making mature mRNA ($k_m=0$), each molecule present at that time survives with probability $e^{-\gamma_m t}$. Multiplying that probability by the starting mean count $m(0)$ gives the mean count at time $t$, $m(t)=m(0)e^{-\gamma_m t}$.

For an mRNA with a half-life of 10 hours, the loss rate is $\gamma_m=\ln 2/(10\,\mathrm{h})\approx0.0693\,\mathrm{h}^{-1}$. After one hour the chance of loss is $1-e^{-\gamma_m(1\,\mathrm{h})}\approx0.067$. After 24 hours the exponent is $-\gamma_m(24\,\mathrm{h})\approx-1.66$, giving a loss probability of about 0.81. In both calculations the exponent is dimensionless: the rate per hour multiplies the time in hours. The simple product $\gamma_m\Delta t$ approximates a probability only for short intervals.

For a worked example, take $k_m=2$ mRNAs per cell per hour and $k_p=100$ chains per mRNA per hour. Use half-lives of 10 hours for the mRNA and 50 hours for a chain. These are illustrative inputs. The RNA pool has $m_*=2/(\ln 2/10)\approx29$ molecules per cell. That many mRNAs produce $k_p m_*\approx2{,}900$ chains per cell per hour. The chain loss rate is $\gamma_p=\ln 2/(50\,\mathrm{h})$, so dividing the production rate by $\gamma_p$ gives $p_*\approx210{,}000$ chains per cell. There are far more chains than RNA molecules in this example because each RNA can be translated repeatedly and each chain lasts longer.

Three things follow from the model. At steady state, the mRNA abundance in this model depends on the ratio $k_m / \gamma_m$. Starting from the same baseline, doubling $k_m$ doubles $m_*$. Doubling the mRNA half-life halves $\gamma_m$ and also doubles $m_*$. An RNA count alone cannot distinguish those two changes.

Inferring protein abundance from RNA alone would require knowing $k_p$ and $\gamma_p$ as well. Those rates can differ from gene to gene.

If transcription stops, $k_m$ is zero and half of the mRNA is left after one half-life, a quarter after two, and so on. The half-life therefore sets how quickly the level can fall after the gene is switched off. After transcription stops, the surviving mRNAs continue to produce protein while protein molecules already present are lost. Those are two time scales. An existing protein can also change activity, move to another compartment or be secreted, all without its destruction. The model here describes abundance under its stated production and loss assumptions.

In real cells many genes are transcribed in bursts. Even two cells with the same rates can contain different numbers of RNA molecules when sampled, especially when the average number is small.

#### Insulin

Insulin is the hormone that lowers the concentration of glucose in the blood. It is made in the beta cells of the pancreas, whose name has nothing to do with beta-globin, and they respond to a rise in glucose at several of the steps described above, each on its own time scale.

The fastest response releases already stored insulin. Glucose enters the beta cells and is broken down, and the amount of ATP rises relative to ADP, adenosine diphosphate, which has two phosphates. The ATP/ADP change closes ATP-sensitive potassium channels in the cell membrane. Fewer potassium ions leave the cell. The voltage across the membrane changes, channels for calcium ions open, and the calcium ions that flow in cause small membrane sacs filled with insulin to fuse with the cell membrane and release their contents into the blood (Rorsman and Ashcroft, 2018). This begins within minutes. The insulin was made earlier and stored, so in terms of the model the cell has only moved protein from inside to outside.

The second response changes how many chains each insulin mRNA makes per hour, the parameter $k_p$ in the model. An experiment on rat pancreatic islets found that glucose could increase proinsulin synthesis by increasing translation of mRNA already present (Itoh and Okamoto, 1980). The cell refills its stores without waiting for new mRNA.

Over longer periods high glucose can also increase transcription of the insulin gene, INS. If processing keeps pace, this increases $k_m$, the rate at which mature insulin mRNAs enter the pool. According to the model, the amount of mRNA then approaches its new level over a few mRNA half-lives, so its time scale depends on how fast mature INS mRNA is made and lost in that cell. The acute release, the use of existing mRNA and sustained control of transcription are distinct effects. The two-pool model does not include a separate store or secretion flux.

### Exceptions and limits

The Python code is simpler than a cell in several ways. Ribosomes do not always start at the first AUG, as described above. Mitochondria transcribe and translate their own DNA with their own machinery, and they use a slightly different table, in which UGA stands for tryptophan and not for stop. Sequence databases usually write mRNA with T instead of U, and then `translate` finds no AUG and returns an empty string.

A reference genome gives a sequence and a coordinate system. A genome sequencing experiment samples DNA from a particular specimen. Those data can show which variants and sequences are present. To see which genes a cell is using, we need a different measurement.

| Measurement | What is observed | What is still unknown |
| --- | --- | --- |
| Genome sequencing | DNA sequence and variation | Which RNAs and proteins the cell had at sampling |
| Single-cell RNA sequencing | Reads from captured RNA, often summarized as counts by gene and cell | Production and decay rates, protein amounts, and RNAs that were missed at capture |
| Protein mass spectrometry | Peptides detected in the sample, used to infer proteins | The complete set of protein molecules and, usually, their spatial structures |

In a typical single-cell RNA sequencing assay, some RNA molecules are captured and copied into DNA for sequencing. Copying that DNA can make captured material easier to detect. It cannot recover an RNA molecule that was missed at capture. A zero in the resulting table can therefore mean that a cell had no molecules from a gene or that none were captured. The counts also often combine transcripts from the same gene. [[single-cell-rna-sequencing|Single-Cell RNA Sequencing]] follows an RNA molecule through that measurement. [Practical Considerations for Single-Cell Genomics](https://pmc.ncbi.nlm.nih.gov/articles/PMC9479272/).

### Antibody genes

Most nucleated cells retain essentially the same inherited genome. Developing B cells provide an instructive exception: in those cells, the DNA that supplies a chain of an antibody is physically rearranged. The distinction matters because splicing also joins pieces, but splicing acts on the RNA copy.

A typical antibody is assembled from two identical heavy chains and two identical light chains. Each of its two binding sites includes parts of both a heavy and a light chain. The body can produce binding sites with a great range of shapes and chemical properties. It achieves part of this variety by making the variable part of a chain from pieces inherited in the genome.

The heavy-chain locus on chromosome 14 contains sets of **V, D and J segments**, followed by sequences for the constant part of the heavy chain. The letters stand for variable (V), diversity (D) and joining (J). Each type supplies a different piece of the variable region. During B-cell development, the machinery selects one D and one J segment and joins them, then joins a V segment to that DJ. The result is one rearranged DNA sequence. A light-chain locus uses V and J, with no D required for its variable region. [Molecular Biology of the Cell, antibody diversity](https://www.ncbi.nlm.nih.gov/books/NBK26860/), [Tonegawa](https://doi.org/10.1038/302575a0).

![Successive states of an antibody heavy-chain locus. Separate V, D and J segments are selected from inherited DNA. D joins J, then V joins DJ, producing a new connected variable region.](files/dna-antibody-rearrangement.svg)

*Each row shows DNA at a later stage of B-cell development. The colors distinguish V, D and J segments as they are brought together. Brackets show which pieces will be brought together next. The intervening DNA is absent from the subsequent row. After rearrangement the cell still has to transcribe the locus and splice its RNA.*

To see what segment choice contributes, use the approximate catalog in the cited textbook: about 51 V segments, 27 D segments and 6 J segments in the heavy-chain locus. Counts depend on the reference and on which segments are classed as functional. If each possible choice were viable, choosing one of each would give $51\times27\times6=8{,}262$ combinations of segment labels. The multiplication counts choices at three successive stages. It is neither a count of working chains nor a count of circulating antibodies. A heavy chain can pair with different light chains, and the exact sequences at the two joins can also vary.

The enzymes RAG1 and RAG2 recognize short signals beside the segments. Each signal includes two conserved stretches with intervening DNA of either 12 or 23 base pairs. The usual pairing combines a short spacer with a long one. The structural picture is that the complex holds the two pieces of DNA in different bent conformations, with help from a DNA-bending protein. Those contacts constrain which signals can be paired. [RAG complex structures](https://pmc.ncbi.nlm.nih.gov/articles/PMC4690471/), [structural analysis of spacer selectivity](https://pmc.ncbi.nlm.nih.gov/articles/pmid/29628308/).

As the pieces are joined, some bases can be removed and others added. The resulting sequence can change amino acids in the binding region. It can also change the frame in which the downstream part is read. For the chain to make sense in the standard code, the retained reading frame has to continue through the joins. A net addition or removal of a multiple of three bases preserves downstream codon boundaries. A remainder of one or two shifts them. If we assume the three possible remainders are equally likely, only the zero-remainder case preserves the frame, so the probability is one third. This is a model of the length change. An in-frame join can still contain a stop or yield a chain that cannot work. In some cases a developing B cell can make another attempt using its other copy of the chromosome.

Once a productive DNA sequence exists, the cell transcribes it, splices the RNA between retained regions, and translates the mRNA. The reordered DNA persists in that cell and its descendants. That is the larger consequence of modifying the template instead of removing a piece of one RNA copy. Related rearrangements occur at T-cell receptor loci. The later selection of antibody-producing cells and changes in the constant region belong to the biology of the immune response.

> [!question]- An mRNA has a half-life of 10 hours. If transcription of its gene stops, what fraction is left after one day?
> One day is $24/10=2.4$ half-lives. Using $\gamma_m=\ln 2/(10\,\mathrm{h})$ in the survival formula gives $e^{-\gamma_m(24\,\mathrm{h})}=2^{-2.4}\approx0.19$, about a fifth.

> [!question]- If each mRNA makes protein twice as fast, what happens to the steady-state mRNA and protein counts in the worked example?
> Increasing $k_p$, the production rate per mRNA, leaves both $k_m$ and $\gamma_m$ unchanged. So $m_*=k_m/\gamma_m$ stays at about 29 mRNAs per cell. The expression $p_*=k_p m_*/\gamma_p$ doubles because only $k_p$ changed. The new steady state is about 420,000 chains per cell. If the cell starts at the old steady state, it approaches the new one over several days. With the RNA count fixed, the new constant production term is $\gamma_p p_*$. The protein equation becomes $dp/dt=\gamma_p(p_*-p)$, so the gap $p_*-p$ shrinks at the same fractional rate $\gamma_p$ that governs chain loss. It halves every 50 hours.

> [!question]- Suppose that each rearrangement is in frame with probability 1/3, independently of any other. If a B cell can try once on each of its two copies of chromosome 14, what share of B cells end up with an in-frame heavy chain?
> A cell fails only if both attempts fail, which under these assumptions has probability $(2/3)^2 = 4/9$. The share that succeeds is $1 - 4/9 = 5/9$, about 56%.

## Which genes to read

We have followed HBB through several distinct kinds of observation. Its locus occupies 1,608 bases in the annotated reference interval. The selected spliced transcript has 628 templated bases, of which 444 form the coding sequence through the stop. Since the ribosome uses three bases per codon, that gives 148 codons, one of which ends translation. The 147-residue chain that results folds, loses its first methionine as it matures and joins other molecules in hemoglobin.

A developing red blood cell can make large quantities of that product. A liver cell carries essentially the same inherited HBB sequence while making a different set of RNAs and proteins. This is why the object a model receives matters. A genomic foundation model can start from DNA bases and their local sequence context. scGPT and CellGemma use representations of gene expression in cells, so their inputs reflect which RNAs are present when a cell is sampled. AlphaFold starts from protein sequence and predicts where the residues are arranged in space. [scGPT](https://www.nature.com/articles/s41592-024-02201-0), [CellGemma](https://gemma.ai/models/cellgemma/model-card/), [AlphaFold](https://www.nature.com/articles/s41586-021-03819-2).

The next questions follow from those differences in what is measured. Which physical interactions keep a cell expressing one set of genes over time? Which transcripts does a single-cell experiment actually capture? How does an amino acid sequence restrict the available structures? Each question starts from something a cell has made and asks which parts of that process the data let us infer.

## References

- [Crick (1970). Central dogma of molecular biology.](https://doi.org/10.1038/227561a0)
- [Tame and Vallone (1998). Deoxy human hemoglobin. Protein Data Bank entry 1A3N.](https://doi.org/10.2210/pdb1a3n/pdb)
- [Harrington et al. (1997). The high resolution crystal structure of deoxyhemoglobin S.](https://doi.org/10.1006/jmbi.1997.1253) Protein Data Bank entry 2HBS.
- [Garrell et al. (1979). Cross-sectional views of hemoglobin S fibers by electron microscopy and computer modeling.](https://doi.org/10.1073/pnas.76.3.1140)
- [Kato et al. (2018). Sickle cell disease.](https://doi.org/10.1038/nrdp.2018.10)
- [Khatter et al. (2015). Structure of the human 80S ribosome.](https://doi.org/10.1038/nature14427) Protein Data Bank entry 4UG0.
- [Milo and Phillips (2015). Cell Biology by the Numbers. How big is a human cell?](http://book.bionumbers.org/how-big-is-a-human-cell/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. The compartmentalization of cells.](https://www.ncbi.nlm.nih.gov/books/NBK26907/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. Chromosomal DNA and its packaging.](https://www.ncbi.nlm.nih.gov/books/NBK26834/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. The initiation and completion of DNA replication in chromosomes.](https://www.ncbi.nlm.nih.gov/books/NBK26826/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From DNA to RNA.](https://www.ncbi.nlm.nih.gov/books/NBK26887/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. From RNA to protein.](https://www.ncbi.nlm.nih.gov/books/NBK26829/)
- [Alberts et al. (2002). Molecular Biology of the Cell, 4th edition. The generation of antibody diversity.](https://www.ncbi.nlm.nih.gov/books/NBK26860/)
- [Tennyson et al. (1995). The human dystrophin gene requires 16 hours to be transcribed and is cotranscriptionally spliced.](https://doi.org/10.1038/ng0295-184)
- [Morales et al. (2022). A joint NCBI and EMBL-EBI transcript set for clinical genomics and research.](https://doi.org/10.1038/s41586-022-04558-8) The gene lengths are from [release 1.0](https://ftp.ncbi.nlm.nih.gov/refseq/MANE/MANE_human/release_1.0/) of this set.
- [Amara et al. (1982). Alternative RNA processing in calcitonin gene expression generates mRNAs encoding different polypeptide products.](https://doi.org/10.1038/298240a0)
- [Kozak (1986). Point mutations define a sequence flanking the AUG initiator codon that modulates translation by eukaryotic ribosomes.](https://doi.org/10.1016/0092-8674(86)90762-2)
- [Kozak (1987). An analysis of 5′-noncoding sequences from 699 vertebrate messenger RNAs.](https://doi.org/10.1093/nar/15.20.8125)
- [Burge and Karlin (1997). Prediction of complete gene structures in human genomic DNA.](https://doi.org/10.1006/jmbi.1997.0951)
- [Tiwari et al. (1997). Prediction of probable genes by Fourier analysis of genomic sequences.](https://doi.org/10.1093/bioinformatics/13.3.263)
- [Fersht (1977). Editing mechanisms in protein synthesis. Rejection of valine by the isoleucyl-tRNA synthetase.](https://doi.org/10.1021/bi00624a034)
- [Ibba and Söll (2000). Aminoacyl-tRNA synthesis.](https://doi.org/10.1146/annurev.biochem.69.1.617)
- [Itoh and Okamoto (1980). Translational control of proinsulin synthesis by glucose.](https://doi.org/10.1038/283100a0)
- [Rorsman and Ashcroft (2018). Pancreatic β-cell electrical activity and insulin secretion. Of mice and men.](https://doi.org/10.1152/physrev.00008.2017)
- [Tonegawa (1983). Somatic generation of antibody diversity.](https://doi.org/10.1038/302575a0)
- [Luger et al. (1997). Crystal structure of the nucleosome core particle at 2.8 Å resolution.](https://doi.org/10.1038/38444)
- [Schwanhäusser et al. (2011). Global quantification of mammalian gene expression control.](https://doi.org/10.1038/nature10098) Measures the rates in the model above for thousands of genes. Its protein numbers were [corrected in 2013](https://doi.org/10.1038/nature11848).
- [Piovesan et al. (2019). On the length, weight and GC content of the human genome.](https://doi.org/10.1186/s13104-019-4137-z)
- [Nurk et al. (2022). The complete sequence of a human genome.](https://doi.org/10.1126/science.abj6987)
- [Genome Reference Consortium. Chromosome lengths in GRCh38.p14.](https://web.archive.org/web/20230131183525/https://www.ncbi.nlm.nih.gov/grc/human/data)
- [UCSC Genome Browser. Chromosome bands for GRCh38, used in the drawing of the chromosomes.](https://hgdownload.soe.ucsc.edu/goldenPath/hg38/database/cytoBand.txt.gz)
