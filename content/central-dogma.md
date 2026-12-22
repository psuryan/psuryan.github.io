---
title: "How Cells Read the Genome"
subtitle: "An Introduction to Molecular Biology for Machine Learning Researchers"
date: 2023-05-16
---

If our bodies are capable of manufacturing proteins, why do we need to eat them?

Consider what happens when you eat an egg. The egg contains many different proteins, and the most abundant one in the white is called ovalbumin. Your digestive system breaks these proteins down into smaller molecules, many of which enter your bloodstream and find their way into individual cells throughout your body. Some are used as fuel. Others are used as building material, so that part of a chicken's egg this morning may later be part of a human muscle, an enzyme in your liver or an antibody circulating in your blood.

How does that happen? And what determines which of these molecules your body manufactures? To answer these questions, we first need to understand what a protein is.

## Part 1. Proteins and the information to make them

### What is a protein?

Imagine that we could take a single protein molecule, carefully unfold it and stretch out one of its chains. Some proteins consist of one chain and others of several. If we could examine the chain at sufficiently high resolution, we would find a row of smaller units, each chemically bonded to the next. Each unit was once a separate small molecule called an amino acid.

The drawing below shows this for beta-globin, a protein that we will follow through the whole article. It is one of the components of hemoglobin, the molecule with which red blood cells carry oxygen through the body. Folded, a beta-globin chain is a compact object less than 5 nanometers across, where a nanometer (nm) is a billionth of a meter. Stretched out, the same chain would be about 50 nm long and would consist of 147 amino acids in a row.

![A folded beta-globin chain and a hemoglobin molecule of four chains, the same beta-globin chain stretched out to about 50 nanometers as a row of 147 units, and its first ten units enlarged, each one an amino acid](files/dna-intro-protein.svg)

*From folded protein to amino acids. The folded structures at the top are to scale and were determined with X-rays (PDB entry 1A3N). They are drawn as ribbons that follow the chain through space, with individual atoms left out except in the heme, which is described below. The orange part is the beginning of the chain. Its first amino acid is missing from the folded structure because the cell removes it after the chain has been made. The stretched-out chain is drawn at a smaller scale, with its own scale bar.*

To see why the order of these units matters, we first need to know what one unit is.

### What is an amino acid?

An amino acid is a small molecule of between 10 and 27 atoms. Its atoms are held together by **covalent bonds**, in which two neighboring atoms share a pair of electrons. Covalent bonds are strong. At body temperature they practically never break by themselves, and making or breaking one is a chemical reaction. In the drawings below, each line between two atoms is a covalent bond, and a double line is a double bond, in which two pairs of electrons are shared. The letters are the usual chemical symbols: C for carbon, H for hydrogen, N for nitrogen, O for oxygen and S for sulfur. A label such as CH₃ is shorthand for a carbon atom with three hydrogen atoms attached to it.

Every amino acid is built around one carbon atom, called the central carbon or alpha carbon. A carbon atom forms four covalent bonds, and the central carbon uses them to bond to four partners:

![The general structure of an amino acid: an amino group, a central carbon carrying a hydrogen atom and a side chain R, and a carboxyl group](files/dna-amino-acid.svg)

*The parts of an amino acid. R stands for the side chain, which is different in each kind of amino acid.*

On one side the central carbon is bonded to an **amino group**, a nitrogen atom with two hydrogen atoms, written H₂N. On the other side it is bonded to a **carboxyl group**, a carbon atom with a double bond to one oxygen atom and a single bond to an OH group. The third bond goes to a single hydrogen atom. The fourth goes to the **side chain**, which is written R when we want to speak of any amino acid at once. The side chain is the part that differs from one amino acid to another. Two of the 20 standard amino acids depart slightly from this pattern. In glycine the side chain is itself a hydrogen atom, so its central carbon carries two hydrogens. In proline the side chain bends back and is bonded to the nitrogen of the amino group, forming a ring.

The name comes from the two groups. The carboxyl group is an acid, which means that in water it tends to release the hydrogen of its OH group as a positively charged ion, and is left with a negative charge. The amino group tends to take up such an ion and becomes positively charged. In a cell the groups of a free amino acid usually carry these charges, but the drawings show the uncharged form, in which the atoms are easier to follow.

Cells use 20 standard kinds of amino acid to make proteins. Four of them are drawn below.

![Glycine, alanine, valine and glutamic acid drawn side by side. The amino group, central carbon with its hydrogen and carboxyl group are the same in all four and shaded blue. The side chains, shaded amber, are a hydrogen atom, a methyl group, a branched group of three carbons, and a chain ending in a second carboxyl group](files/dna-amino-acids-four.svg)

*Four of the 20 amino acids. The part shaded blue is the same in all of them. The side chain, shaded amber, takes the place of R.*

In glycine the side chain is a single hydrogen atom, which makes glycine the smallest amino acid. In alanine it is a CH₃ group. Valine has a branched side chain of three carbon atoms and their hydrogens. Glutamic acid has a chain of two carbon atoms that ends in a second carboxyl group, and in the cell this group carries a negative charge. Across the 20 amino acids the side chains differ in size, in shape, in electric charge and in how they behave towards water. These differences are the reason why the order of amino acids in a chain matters, as we will see shortly.

### How are amino acids joined?

Amino acids are joined through the parts that they share, not through their side chains. The carbon atom of the carboxyl group of one amino acid forms a covalent bond with the nitrogen atom of the amino group of the next. The OH of the carboxyl group and one hydrogen atom of the amino group are released, and together they form a molecule of water:

![Methionine and valine are joined by a peptide bond between the carbon of the carboxyl group of methionine and the nitrogen of the amino group of valine, and an OH and an H are released as water](files/dna-peptide-bond.svg)

*Methionine and valine, the first two amino acids of beta-globin, joined into a chain of two. The red line is the new bond. The drawing shows only the net change, as explained below.*

The new bond is called a **peptide bond**. The chain of two again has a free amino group at one end and a free carboxyl group at the other, so a third amino acid can be added in the same way, then a fourth, and so on. The result is a **polypeptide**, a chain whose backbone repeats the same three atoms, nitrogen, central carbon and carboxyl carbon, with one side chain attached to each central carbon. The two ends of the chain are different, one with a free amino group and the other with a free carboxyl group, so the chain has a direction. Inside the chain, the amino and carboxyl groups have become part of peptide bonds and no longer carry the charges of a free amino acid. Charges remain at the two ends and on side chains such as that of glutamic acid.

The drawing shows the starting materials and the products, but not how the cell gets from one to the other. In a cell, two free amino acids never react with each other like this. The bond is made by a molecular machine called the ribosome, which receives each amino acid already attached to a carrier molecule. The energy for the bond was supplied when the amino acid was attached to the carrier. Both steps are described in Part 5. The peptide bond that results is the same.

Peptide bonds are covalent and hold the chain together. When the chain folds, parts of it that are far apart along the chain come into contact, and these contacts are held by much weaker attractions, which can come apart without breaking the chain. Cooking an egg breaks such contacts and unfolds the proteins of the white, but leaves the chains intact. Digestion breaks the peptide bonds themselves.

### How can a protein be written as a sequence?

Since the backbone has the same repeating form throughout, a chain is described completely by listing its side chains in order, beginning at the end with the free amino group. Each of the 20 amino acids has a conventional one-letter symbol, for example G for glycine, A for alanine and V for valine. Not every symbol is an initial, because several names begin with the same letter. Glutamic acid is E, for example, because G was already taken by glycine.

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
beta_globin = "MVHLTPEEKS..."
```

Each character stands for one amino acid in the chain, that is, for one central carbon with its hydrogen, its share of the backbone, and the side chain that the letter names. The string leaves out everything that is the same at every position and keeps only what differs, which is the kind of side chain and its place in the order. That two letters are neighbors in the string means that the two amino acids are joined by a peptide bond. The first character is the end with the free amino group.

The complete chain initially contains 147 amino acids. To manufacture one copy of it, a cell must join those 147 amino acids in exactly this order.

### Why does the order matter?

The side chains of amino acids differ in how they interact with their surroundings. Some, such as the side chain of glutamic acid, carry an electric charge. Others contain oxygen or nitrogen atoms and interact readily with water. Others again, such as those of valine and leucine, consist entirely of carbon and hydrogen. These side chains tend to cluster together when surrounded by water. They are called **hydrophobic**, from the Greek for water-fearing.

When a chain has been made, these differences decide how it arranges itself. Hydrophobic side chains tend to end up on the inside, away from the water, while charged ones tend to stay on the surface. As a result the chain folds into a compact three-dimensional structure. Which side chains end up inside depends on where they are along the chain, so the order of the amino acids largely determines the shape. What the protein can do depends on this shape. Beta-globin, for example, folds around a flat, iron-containing group of atoms called heme, and it is the heme that binds oxygen.

A single folded chain is not always a working protein. Hemoglobin consists of four chains, two of beta-globin and two of a similar protein called alpha-globin, each with its own heme, as the first drawing of this part shows.

### One wrong amino acid

We can see how sensitive the relationship between sequence and function can be by changing a single letter.

```python
normal = "MVHLTPEEKS..."
mutant = "MVHLTPVEKS..."
```

At position seven, glutamic acid has been replaced with valine. The drawing of four amino acids above shows what this means for the molecule. The side chain of glutamic acid ends in a carboxyl group that is negatively charged in the cell and surrounded by water. The side chain of valine is of similar size, but it consists only of carbon and hydrogen, has no charge and is hydrophobic. Position seven lies on the surface of the folded chain. The altered chain still folds in almost the same way, but a small region on the surface of hemoglobin that used to be charged is now hydrophobic.

When hemoglobin has given up its oxygen, its shape shifts slightly, and a hydrophobic pocket, formed mainly by the side chains of a phenylalanine and a leucine, becomes accessible on its surface. The new valine of one hemoglobin molecule fits into the pocket of another. The second molecule can bind a third in the same way, and as more join, the molecules form long, stiff fibers. These fibers can distort a red blood cell and make it rigid, so that it has difficulty passing through small blood vessels.

This is the molecular basis of sickle cell disease. In the medical literature the substitution is often described as a change at position six, because the cell normally removes the initial methionine and the remaining 146 amino acids were traditionally counted from the valine that follows it.

![Four scales of sickle cell disease: one amino acid changed in the sequence, two hemoglobin molecules touching where the new valine fits into a pocket, a fiber of many molecules, and a normal and a sickled red blood cell](files/dna-intro-sickle.svg)

*One substitution at four scales, each with its own scale bar. In the sequence, amber letters are hydrophobic amino acids, blue ones interact readily with water, and purple ones are charged. The two molecules in contact are a crystal structure of sickle cell hemoglobin without oxygen (PDB entry 2HBS), with beta-globin in blue and alpha-globin in gray. The box shows the contact enlarged. A fiber contains 14 strands of hemoglobin molecules, each drawn here as a ball. A red blood cell is hundreds of times wider than a fiber, so the blue lines in the last drawing are not to scale.*

A change to one amino acid out of 147 can thus make a person seriously ill. The cell's task is therefore more demanding than producing chains of amino acids. It has to produce particular chains, each with its amino acids in the right order, and it has to do so reliably.

### Where do the instructions come from?

Suppose we supply a cell with an adequate quantity of all 20 amino acids. We have provided the raw materials required to manufacture beta-globin. We have also provided the raw materials required to manufacture thousands of other proteins. How does the cell know which amino acid to select first, which one to select next, and when to stop?

Even if we restrict ourselves to chains of exactly 147 amino acids, the number of possible sequences is enormous. At the first position, we could choose any one of 20 amino acids. For each of those choices, we could choose any of the 20 at the second position. There are therefore

$$
20 \times 20 = 400
$$

possible sequences of two amino acids. A third position increases the number to $20^3 = 8{,}000$, and continuing the argument to the length of beta-globin gives

$$
\underbrace{20\times20\times\cdots\times20}_{147\text{ positions}}
=20^{147}
\approx 1.78\times10^{191}.
$$

Most of these hypothetical chains would be of no use to a cell, and many would not fold into a stable structure at all. Still, a cell that has only the ingredients has nothing to tell it which of the chains to make. To single out one sequence among $20^{147}$ takes $\log_2 20^{147} \approx 635$ bits, and none of those bits are contained in a mixture of free amino acids.

We could go further and fill a container with exactly the amino acids that one chain of beta-globin contains, 18 valines, 18 leucines, 15 alanines and so on down to two methionines, two tryptophans and two cysteines, with no isoleucine at all. Nothing is missing and nothing is left over. This narrows the possibilities, but by less than one might expect.

If the 147 amino acids were all different, they could be arranged in $147!$ orders. Exchanging two of the 18 valines produces the same chain, so this count includes each distinct chain once for every way of rearranging the valines among themselves, which is $18!$ times, and likewise for every other kind of amino acid. If amino acid $i$ occurs $n_i$ times, the number of distinct chains with this composition is the multinomial coefficient

$$
\frac{147!}{\prod_i n_i!}.
$$

With the complete sequence of beta-globin, the calculation takes a few lines:

```python
from collections import Counter
from math import factorial, prod, log2

beta_globin = (
    "MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDL"
    "STPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLH"
    "VDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH"
)
counts = Counter(beta_globin)
orders = factorial(147) // prod(factorial(n) for n in counts.values())

f"{orders:.2e}"                  # '1.15e+161'
log2(orders)                     # 535.0
log2(20**147) - log2(orders)     # 100.3
```

The container still allows $1.15 \times 10^{161}$ different chains, and choosing one of them takes 535 bits. Knowing the composition has supplied about 100 of the 635 bits, and the rest is in the order. The composition says how many amino acids of each kind are present, and the order says which one comes where. For a protein the order carries by far the larger part of the information. A mixture of amino acids, however carefully measured out, contains the composition and nothing else.

Somewhere inside the cell, there must be information that specifies the sequence of beta-globin. There must also be a physical mechanism that can use this information to assemble a chain. Since cells divide, the information also has to be kept in a form that can be copied and passed on.

In human cells, this information is stored in deoxyribonucleic acid, more commonly known as DNA. DNA is also a long chain of small units, but the units are different from amino acids, and none of them end up in the protein. The DNA is only consulted, and it can be consulted again for the next protein.

Before examining its chemical structure, it is useful to establish where all these molecules are located relative to one another.

### A brief tour of a human cell

Imagine that we could shrink ourselves down to a few nanometers, about the size of a hemoglobin molecule, and enter a typical human cell. Many human cells are approximately 10 to 30 micrometers across. One micrometer (µm) is 1,000 nm, so a cell measuring 20 µm across would span 20,000 nm. At our new size, crossing it would be like walking several kilometers.

The first structure we would encounter is the cell membrane, a thin layer that separates the interior of the cell from its surroundings. It is made of lipid molecules, each with a head that interacts readily with water and two long hydrophobic tails. In water these molecules arrange themselves into a sheet two molecules thick, with the tails turned inwards, away from the water on both sides. Most amino acids carry charges and cannot pass through the hydrophobic interior of this sheet on their own. Embedded in the membrane are proteins that let particular substances, including amino acids, enter and leave the cell.

Once inside, we would find ourselves in water crowded with dissolved molecules, many of them proteins. Before long we would come to a large compartment with a boundary of its own, made of two membranes, one inside the other. This is the nucleus, where nearly all of the cell's DNA is stored. The DNA is divided among 46 separate molecules in most human cells. The nucleus is approximately 5 to 10 µm across, although its size varies considerably among cell types.

Everything between the nucleus and the cell membrane is called the cytoplasm. It contains a number of smaller compartments, and the fluid around them is called the cytosol. Among the molecules dissolved in the cytosol is a supply of free amino acids, which are not part of any protein.

Distributed throughout the cytoplasm are molecular machines called ribosomes. They are much smaller than the nucleus, measuring approximately 25 to 30 nm across, and a cell can contain millions of them. A ribosome joins amino acids together in a particular order and so manufactures a protein. Some ribosomes float freely in the cytosol. Others are attached to the rough endoplasmic reticulum, a system of folded membranes connected to the outer membrane of the nucleus. They make mostly proteins that will leave the cell or become part of a membrane.

![Cross-section of a human cell 20 micrometers across, with a nucleus 8 micrometers across that contains the DNA, ribosomes and amino acids in the cytosol, ribosomes on the rough endoplasmic reticulum, a magnified nuclear pore and a magnified ribosome](files/dna-intro-cell.svg)

*A simplified cross-section of a human cell. The outlines of the cell and the nucleus are to scale. At this scale a ribosome would be less than a thousandth of the width of the cell and could not be seen, so ribosomes, amino acids, pores and membranes are drawn far too large, and only a few of each are shown. Many other structures are left out. The circles below show a nuclear pore and a ribosome enlarged, each with its own scale bar. The shape of the ribosome was determined by electron microscopy (PDB entry 4UG0), and its two colors are its two parts.*

This arrangement creates a problem. The instructions for manufacturing a protein reside inside the nucleus, while the machinery that assembles the protein operates outside it. How do the instructions get from one place to the other?

The cell makes a separate molecular copy of the relevant portion of its DNA. The copy is made of a chemically related substance called ribonucleic acid, or RNA. The original DNA remains inside the nucleus and is not changed. The cell uses it as a pattern along which it assembles an entirely new molecule from small building blocks that are already present in the nucleus.

After several processing steps, the resulting RNA molecule can leave the nucleus through one of the openings in the surrounding membranes, which are called nuclear pores. Because this type of RNA carries genetic information to the machinery that makes proteins, it is called messenger RNA, or mRNA. Once an mRNA reaches the cytosol, a ribosome can bind to it, and the sequence of the mRNA then determines the order in which amino acids are joined.

The mRNA does not bring the amino acids with it. They arrive by an entirely different route.

### Where do the amino acids come from?

Suppose a ribosome is about to manufacture a chain of beta-globin. The mRNA specifies which amino acid belongs at each of the 147 positions. But where are those 147 molecules physically located before the work begins?

They are in the cytosol, in the supply of free amino acids mentioned above. The ribosome only joins amino acids and does not make them, so the supply has to be replenished continually as the cell manufactures proteins. Some of the molecules come from food, and others are recovered when the cell breaks down its own old proteins. The cell can also make several kinds of amino acids from other small molecules.

The egg we started with takes the first of these routes. Digestive enzymes in the stomach and small intestine cut its proteins into short chains and individual amino acids. (An enzyme is a protein that makes a particular chemical reaction go faster.) Cells lining the intestine absorb these products and cut most of the remaining short chains into single amino acids, which then enter the bloodstream. The bloodstream distributes them throughout the body, and transport proteins in the cell membranes let them into individual cells.

By this point nothing about an amino acid shows that it came from ovalbumin. The order in which the amino acids were joined in the egg was lost when the bonds between them were cut. Digestion leaves at most the composition of the protein, and the amino acids soon mix with those from other proteins. The information in the order is gone. A cell can use them in an entirely different protein, in an order determined by its own mRNA.

The human body can make many of the amino acids it requires, but nine of the 20 standard ones cannot be made in sufficient quantities. These are known as essential amino acids, and they must be obtained through the diet.

This answers the question with which we began. Our cells can manufacture proteins because they possess machinery that joins amino acids into chains, together with the information about the order. Eating protein supplies the raw materials, among them the nine kinds of amino acids that our cells cannot make for themselves.

![Two pathways meet at the ribosome. Amino acids from egg protein pass through the small intestine, the bloodstream and the cell membrane into a pool in the cytosol. Sequence information passes from DNA to RNA to messenger RNA, which leaves the nucleus through a pore. Transfer RNA brings the amino acids to the ribosome on the messenger RNA](files/dna-intro-pathways.svg)

*Matter and information on their way to a ribosome (schematic, not to scale). Solid arrows follow amino acids, drawn as small balls whose colors stand for different kinds. Dashed arrows follow the sequence, which is copied from DNA into RNA. The RNA is a physical molecule too, but none of its material becomes part of the protein. Transfer RNA, described later, is a small RNA molecule that carries a single amino acid to the ribosome.*

Because the two pathways are largely separate, two cells can have access to essentially the same supply of amino acids and still manufacture very different proteins. A developing red blood cell in the bone marrow uses these amino acids mainly to manufacture hemoglobin, while a plasma cell, a type of immune cell, uses them to manufacture antibodies. The difference arises largely from which instructions each cell copies into mRNA and makes available to its ribosomes.

Human red blood cells lose their nucleus while they mature, and soon afterwards their ribosomes. A mature red blood cell in the bloodstream therefore has neither the instructions nor the machinery, and it has to rely for the rest of its life on the hemoglobin it made earlier.

### How does a molecule store information?

If we were implementing protein synthesis in software, we might begin by storing the amino acid sequence of every protein in a collection of strings.

```python
proteins = {
    "beta_globin": "MVHLTPEEKS...",
    "insulin_precursor": "MALWMRLLPL...",
}
```

Given the name of a protein, retrieving its sequence would be straightforward. The cell faces a related problem, but it does not store the sequence in the alphabet of the protein. Proteins are built from 20 standard amino acids, whereas DNA is built from only four kinds of units, which are written as four letters.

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

Each amino acid corresponds to a group of three DNA letters. To see why the groups cannot be smaller, suppose we tried to represent each amino acid with a single letter. We could then distinguish only four amino acids. Two letters would give us $4^2 = 16$ combinations, which is still insufficient for 20. With three letters, we have

$$
4^3 = 64
$$

combinations. Three is therefore the smallest fixed number of letters from a four-letter alphabet that can represent all 20 amino acids. Since there are 64 combinations, some amino acids can have more than one, as glutamic acid does with `GAG` and `GAA`.

This calculation establishes the capacity of the representation. It does not explain how the genetic code evolved, since evolution is not obliged to find the shortest code, and it does not explain how a cell physically implements one. This article is about the second question.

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

> [!question]- A container holds exactly the amino acids of one beta-globin chain, and a chain is made from them in an order chosen at random. What is the chance that it is beta-globin?
> There are $147!/\prod_i n_i! \approx 1.15 \times 10^{161}$ distinct orders of this composition, all equally likely, and exactly one of them is beta-globin. The chance is therefore about $10^{-161}$, or $2^{-535}$, since $\log_2 (1.15 \times 10^{161}) \approx 535$.

> [!question]- With a four-letter alphabet, three letters per amino acid is the minimum. How many letters would be needed with an alphabet of two letters, as in a computer?
> There are 20 amino acids and a stop signal to distinguish, 21 cases in all. Four letters from a two-letter alphabet give $2^4 = 16$ combinations, which is too few, and five give $2^5 = 32$. Five letters would therefore be needed.

> [!question]- A mature red blood cell has neither a nucleus nor ribosomes. What does this mean for its hemoglobin?
> The cell has neither the instructions nor the machinery to make new hemoglobin. The hemoglobin it carries was all made before the nucleus and the ribosomes were lost, and damaged molecules cannot be replaced. When the cell wears out, it is removed from the blood and the body makes new red blood cells in the bone marrow.

## Part 2. DNA

### The chemical structure of a nucleotide

Each letter of a DNA sequence stands for one **nucleotide**, a small molecule of a little over 30 atoms. It consists of a phosphate, a sugar called deoxyribose, and a base. The phosphate and the sugar are the same in every nucleotide, and they are the parts that link the nucleotides into a chain. The base varies. It can be adenine (A), thymine (T), guanine (G) or cytosine (C). An A in a DNA sequence therefore means that the nucleotide at that position has the base adenine.

Since the links are made only by the parts that never change, any nucleotide can follow any other, and every possible sequence of letters can be built. A molecule that is to store arbitrary text needs this property.

![Structure of a DNA nucleotide: a phosphate bonded through oxygen to the 5 prime carbon of deoxyribose, and adenine on the 1 prime carbon](files/dna-nucleotide.svg)

*A DNA nucleotide with the base adenine. Unlabeled corners are carbon atoms, and most hydrogen atoms are left out.*

The drawing shows how the parts are connected. Deoxyribose has five carbon atoms, numbered 1′ to 5′. The mark is read "prime". The atoms of the base are numbered too, and the prime shows that a number refers to the sugar and not to the base. Four of the carbons, 1′ to 4′, form a five-membered ring together with an oxygen atom. The fifth carbon, 5′, is attached to 4′ and lies outside the ring, but it is still part of the sugar, which is why the blue shading includes it.

Three of the five carbons matter for what follows. The 1′ carbon holds the base. The 5′ carbon is bonded to an oxygen atom, and that oxygen is bonded to the phosphorus of the phosphate. The 3′ carbon holds an OH group, an oxygen atom with a hydrogen atom attached, and this is the place where the next nucleotide can be added.

![Chemical structures of adenine, guanine, cytosine, thymine and uracil](files/dna-bases.svg)

*The bases. A and G have two rings, the others have one. The line at the bottom of each is the bond to the 1′ carbon of the sugar.*

To make a chain, the phosphate on the 5′ carbon of one nucleotide is bonded to the oxygen on the 3′ carbon of the one before it. The two sugars are then connected through the phosphate, and this connection is called a **phosphodiester bond**. Repeating the step many times gives a long **backbone** in which sugars and phosphates alternate, with one base sticking out from each sugar. The backbone looks the same along its whole length. Two pieces of DNA of equal length can therefore differ only in the order of their bases, and that order is called the **sequence**.

The way the units are linked has a consequence that will come up in almost every later section. Each link runs from a 3′ carbon to a 5′ carbon, always the same way round, so the two ends of a chain are different. At one end there is a 5′ carbon with no nucleotide before it. At the other end there is a 3′ carbon with no nucleotide after it. They are called the **5′ end** and the **3′ end**, and they give the chain a direction, much as a line of English has a direction. By convention, sequences are written from the 5′ end to the 3′ end. `ATG` and `GTA` are therefore different molecules, in the same way that "was" and "saw" are different words.

RNA is a chain of the same design with two chemical differences. Its sugar is ribose, which has an OH group on the 2′ carbon where deoxyribose has only a hydrogen atom. The extra group makes RNA easier to break, which suits a temporary copy better than a permanent record. The second difference is that RNA has the base uracil (U) where DNA has thymine. The two bases are nearly the same. Thymine has one additional small group of atoms, the H₃C in the drawing, on a side that is not involved in pairing with other bases. U can therefore play the same part in RNA that T plays in DNA.

#### Bits and nanometers

Since DNA is both a text and an object, a stretch of it has an amount of information and also a physical length. Both follow from the number of letters.

To specify one letter out of four takes $\log_2 4 = 2$ bits, for example 00, 01, 10 and 11. A sequence of $n$ letters can therefore hold at most $2n$ bits. It holds less if parts of it are predictable from other parts, and real genomes do contain many repeats, which a compression program could exploit.

The length is best given in nanometers. A single nucleotide is roughly 1 nm across. In the double helix described in the next section, the bases lie flat on top of one another, and each one adds 0.34 nm to the length. Together:

$$
\text{information} \le 2n \text{ bits}, \qquad \text{length} = 0.34\, n \text{ nm}
$$

One millimeter of DNA is thus about 2.9 million letters and holds up to 735 kB. The second formula also works in reverse. Given the length of a stretched-out piece of DNA, dividing by 0.34 nm gives the number of its letters.

### Base pairs

A single chain is enough to hold a sequence, but it gives the cell no way to copy it. DNA in cells normally consists of two chains, called **strands**, and the relation between the two is what makes copying possible.

The strands are wound around each other in a **double helix**, with the backbones on the outside and the bases pointing inwards. There, each base on one strand meets a base on the other. Only two combinations fit well: A with T, and G with C.

Two properties of the bases explain why. The first is width. A and G have two rings and are wide, while C and T have one ring and are narrow. If two wide bases met, they would not fit between the backbones, and two narrow ones would leave a gap. One wide base and one narrow base always give the same total width, so the helix can keep a constant diameter whatever its sequence.

Width alone would also allow A with C, or G with T. These are excluded by the second property. Along the edge of each base there are atoms that can form **hydrogen bonds**. A hydrogen bond is not a covalent bond, since no electrons are shared between the two bases. It is a much weaker electrical attraction. Nitrogen and oxygen atoms pull the shared electrons of their covalent bonds towards themselves, so a hydrogen atom bonded to one of them is left with a slight positive charge, and the nitrogen or oxygen atom itself carries a slight negative charge. A slightly positive hydrogen on one base is attracted to a slightly negative nitrogen or oxygen atom on the base opposite, and this attraction is a hydrogen bond. It forms well only if the two atoms are close and the hydrogen points almost straight at its partner. In the standard geometry of the double helix, the edges of A and T match in this way at two places, and those of G and C at three. A with C, or G with T, would put two hydrogen atoms, or two atoms without a hydrogen, opposite each other in that geometry, so these pairs fit poorly.

![On the left a double helix 2 nanometres wide. On the right four base pairs drawn flat, with sugar and phosphate backbones running in opposite directions, two hydrogen bonds between A and T and three between G and C](files/dna-strands.svg)

*Left: the double helix. Right: four base pairs drawn flat, with phosphates (P) and sugars (pentagons). Solid lines are covalent bonds and dashed lines are hydrogen bonds. The arrows point from 5′ to 3′.*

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

For that to be practical, it must be possible to separate the strands without breaking them, and the bonds in DNA have the right strengths. The links along a backbone are covalent bonds, in which atoms share electrons. They are far stronger than the forces between the strands, so the strands can be pulled apart while each stays whole. The width of the bases and the hydrogen bonds between them, described above, decide which bases pair. They do less for the stability of the helix than their number suggests, because water molecules, whose hydrogen atoms are also bonded to oxygen, form hydrogen bonds with the separated bases instead, and pairing gains little over that. Most of the stability comes from stacking. The flat base pairs lie on top of one another like coins. Neighboring pairs attract each other, and their flat faces, like hydrophobic side chains, tend to stay together rather than face the surrounding water. This holds the helix together. Each of these interactions is weak on its own, but a long helix has millions of them. A long double helix is therefore stable as a whole, and can still be opened locally.

The helix is 2 nm wide and makes one full turn about every 10.5 base pairs, or 3.6 nm.

### The genome

The **genome** is all of the DNA of a cell. In human cells almost all of it is in the nucleus, which is enclosed by a membrane.

The human genome has about 3.1 billion letters, and almost every cell in the body contains all of them. They are not in one molecule but are divided among separate ones, the **chromosomes**. A chromosome is one long double-stranded DNA molecule together with the proteins that package it. In a program, a genome is accordingly a list of separate strings of different lengths.

Most human cells have 46 chromosomes. They received 23 from the mother and 23 from the father, and the two sets correspond to each other. Chromosome 1 from the mother and chromosome 1 from the father carry the same genes in the same order, and so on for the chromosomes numbered 1 to 22, which are called **autosomes**. The remaining pair are the sex chromosomes, usually XX or XY.

The 3.1 billion letters refer to one set of 23, which is called **haploid**. At two bits per letter, this set would fill about 770 MB in a computer. A cell with both sets is **diploid** and has about 6.3 billion base pairs, or 12.6 billion nucleotides, since each pair consists of two. The reference genome lists 24 different chromosomes, not 23, because it includes both X and Y, and a single set has only one of them. Mitochondria, the parts of the cell that supply most of its energy, have a small DNA molecule of their own, which is not included in these numbers.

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

#### Two copies of each gene

Since the cell has two sets of chromosomes, it has two copies of every stretch of DNA on the autosomes, one from each parent. This includes the stretches that hold the instructions for proteins, which are called genes and are the subject of the next part. The two copies of a gene have nearly the same sequence but can differ in places.

![Two copies of chromosome 1, each a double strand of DNA, carrying the same gene with one base different](files/dna-parental-copies.svg)

*The two copies of a gene on chromosome 1. Each copy has two strands. One base is different.*

DNA thus comes in twos in two different senses. The two strands belong to one molecule. They are complementary, they contain the same information, and knowing one means knowing the other. The two parental copies are separate molecules, each with two strands of its own. They are not complementary to each other, and they can contain different information, so knowing one does not tell us the other. A cell therefore has four strands for each autosomal gene, but only two versions of it.

Both copies are often used to make RNA, though not always equally, and sometimes one of them is switched off. If one copy has a harmful change, the other can often still supply a working protein. This is why many inherited diseases appear only in people who received a changed copy from both parents.

### Packaging

The DNA of one haploid set, stretched out, would be about 1 m long, and both sets together about 2 m. All of it is inside a nucleus that is only 5–10 µm across. The thread is several hundred thousand times longer than its container.

In spite of its length the DNA takes up little room, because it is so thin. A double helix is roughly a cylinder with a radius of 1 nm. Its volume is the area of the circle times the length, $\pi \times (1 \text{ nm})^2 \times 2 \text{ m}$, which is about 6 µm³. That is between 1% and 10% of the volume of a nucleus of this size.

Fitting it in is therefore possible, but keeping it in order is hard. A loose thread of this length would tangle, and the cell has to be able to reach particular genes, copy everything, and later separate the copies. The DNA therefore needs to be wound up in a way that can be undone locally.

The first level of winding uses proteins called **histones**. The phosphates in the backbone of DNA carry negative electric charges, and histones carry many positive ones, so the two attract each other whatever the sequence is. Eight histones form a core, and about 147 base pairs of DNA wrap 1.65 times around it. The core together with its DNA is called a **nucleosome**. It is a disc about 11 nm across and 5.5 nm thick, and it holds a piece of DNA that would be 50 nm long if it were straight.

![One nucleosome drawn to scale from the front and the side: DNA 2 nanometres wide wrapped around eight histone proteins, forming a disc 11 nanometres across and 5.5 nanometres thick](files/dna-nucleosome.svg)

*One nucleosome, drawn to scale. The 11 nm is the width of the whole disc, including the DNA on both sides of the histones.*

A short stretch of DNA leads from each nucleosome to the next, like the thread between beads on a string. On average there is a nucleosome about every 200 base pairs, which makes about 30 million of them in a cell with both sets of chromosomes. The chain of nucleosomes is folded further, and DNA with its packaging proteins is called **chromatin**.

![DNA drawn at five scales: double helix, nucleosomes, folded chromatin, chromosomes in the nucleus and a condensed X-shaped chromosome](files/dna-packaging.svg)

*DNA at increasing scales. Only seven of the 46 chromosomes are drawn in the nucleus. Not to scale.*

Most pictures of chromosomes show short, thick bodies, often in the shape of an X. Chromosomes look like that only around the time a cell divides. The rest of the time they are long and loosely folded, and each stays mostly in its own region of the nucleus.

The sizes that have come up so far cover a very wide range, from a single base pair to all the DNA of a cell:

![Sizes on a scale where each step is ten times the last, from a base pair at 0.34 nanometres to all the DNA of a cell at 2 metres](files/dna-sizes.svg)

*Approximate sizes. Each mark on the scale is ten times the one above it. The pictures themselves are not to scale.*

### Replication

When a cell divides, each of the two new cells needs a complete genome. Before the division, the cell therefore makes a second copy of all its DNA, a process called **replication**.

Before it begins, there is one double helix. Proteins open the helix and separate its strands, and each strand then acts as a template. An enzyme called DNA polymerase moves along it. At each position the polymerase lets in only the nucleotide that pairs with the base on the template, and links it to the end of the new strand. Afterwards there are two double helices with the same sequence. Neither is entirely new, since each consists of one old strand and one new one.

#### Speed

DNA polymerase works fast for a molecule, but chromosomes are so long that the time needed is a real constraint. In human cells, copying advances at about 50 base pairs per second. If it started at one end of chromosome 1, which has 249 million base pairs, and ran to the other, it would take 58 days. Starting in the middle and working in both directions would still take 29 days. Yet human cells copy their whole genome in about 8 hours, a period called the **S phase**.

The solution is to start in many places at once. The starting places are called **origins**, and copying moves away from each of them in both directions. Suppose a chromosome has $L$ base pairs and $n$ evenly spaced origins, and that copying advances at speed $v$. There are then $2n$ points at which copying goes on, two for each origin. Each has to cover a stretch of $L/2n$ base pairs, so the time needed is

$$
t = \frac{L}{2 n v}
$$

For chromosome 1 to be finished in 8 hours, $n$ has to be at least 87. The real number is much higher, partly because the origins do not all start at the same time. The formula also shows what does not matter. A long chromosome need not take longer than a short one, as long as it has more origins in proportion.

#### Chromosomes during cell division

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

> [!question]- Write down the reverse complement of `ATGGTGCAT`, the first nine coding bases of HBB.
> Replacing each base by its partner gives `TACCACGTA`. Reversing the order gives `ATGCACCAT`. The same result comes from `reverse_complement("ATGGTGCAT")`.

> [!question]- Chromosome 21 has 46.7 million base pairs. How long is it stretched out, and how much storage does one copy need at two bits per base?
> The length is $0.34 \text{ nm} \times 46.7 \times 10^6 \approx 15.9 \text{ mm}$. The storage is $2 \times 46.7 \times 10^6 = 93.4$ million bits, or about 11.7 MB.

> [!question]- At 50 base pairs per second, how many evenly spaced origins does chromosome 21 need if it is to be copied in 8 hours?
> From $t = L / (2 n v)$, the number of origins is $n = L / (2 v t) = 46.7 \times 10^6 / (2 \times 50 \times 28{,}800) \approx 16.2$. At least 17 origins are needed.

## Part 3. Genes and transcription

### Genes

So far a DNA molecule is one long text without any divisions. To make one particular protein, the cell needs only a small part of it. A **gene** is a stretch of DNA that the cell copies into RNA in order to make something from it. In most of the genes discussed here, the product is a protein. In others it is the RNA itself.

The simplest design one could imagine for the gene of a protein would be a stretch that contains the code for its amino acids and nothing else. Real genes contain more, for reasons that come from how they are used. Something has to show where the copying should begin. The machine that reads the RNA needs some RNA in front of the code to attach to. And in most human genes, the code is interrupted by long stretches that do not belong to it and are removed from the RNA later.

The gene for beta-globin, which is called HBB, has all of these features and is short enough to draw with all its parts to scale. In the drawing, the DNA is at the top, the messenger RNA made from it is in the middle, and the protein is at the bottom.

![The beta-globin gene drawn to scale: a promoter, three exons with coding and untranslated parts, and two introns, with the messenger RNA and the protein below it](files/dna-gene-structure.svg)

*The beta-globin gene, to scale, with its messenger RNA drawn larger. The circles stand for the chain of amino acids and are not counted out. The numbers are explained in the second table.*

Reading the drawing from the left, the first part is the **promoter**. Proteins that start the copying bind to it, and the copying begins just after it, at the arrow. The promoter itself is not copied, so it never appears in the RNA.

From the arrow on, everything is copied into RNA, all 1,608 bases. Making this copy is called **transcription**. The copy contains two kinds of stretch in alternation, **exons** and **introns**. The introns, here 130 and 850 bases long, are cut out of the RNA and discarded. The three exons are joined, and the result is the messenger RNA, or **mRNA**, which has 628 bases.

The mRNA still contains more than the code for the protein. The first 50 bases of exon 1 and the last 134 bases of exon 3 are present in the mRNA and are never converted into amino acids. Converting the mRNA into protein is called **translation**, and these two stretches are therefore called **untranslated regions**, or UTRs. The one at the 5′ end of the mRNA is the **5′ UTR**, and the one at the 3′ end is the **3′ UTR**. The **coding sequence**, often abbreviated CDS, lies between them. It begins with the start codon and ends with the stop codon. In the gene it is in three pieces, namely the last 92 bases of exon 1, all 223 bases of exon 2 and the first 129 bases of exon 3.

The two UTRs have different jobs, which follow from where they are. A ribosome attaches near the 5′ end of the mRNA and has to travel through the 5′ UTR to reach the start codon, so the 5′ UTR affects how easily translation begins. The 3′ UTR lies beyond the stop codon, where ribosomes do not normally go. It carries binding sites for proteins and small RNA molecules that determine how long the mRNA survives and how often it is translated, and it contains the signal for adding the tail described later.

Introns and UTRs are often confused, since neither ends up in the protein. The difference is in what happens to them. Introns are removed from the RNA before it is used. UTRs stay in the mRNA and act there.

| Region of HBB | Base pairs | In the mRNA | In the protein |
| --- | --: | --- | --- |
| 5′ UTR | 50 | Yes | No |
| Coding sequence (CDS) | 444 | Yes | Yes |
| Introns | 980 | No | No |
| 3′ UTR | 134 | Yes | No |
| Whole gene | 1,608 | 628 bases | 147 amino acids |

The three coding pieces add up to 444 bases. Since each amino acid takes three, that is 148 groups: 147 for the amino acids and one for the signal to stop. The first piece has 92 bases, which is not a multiple of three. Intron 1 therefore falls in the middle of a group, and that group is complete only after the intron has been cut out and the exons have been joined. The cell cannot translate each exon separately and join the results.

In this gene 72% of the bases are noncoding, which means only that they are not translated. The word covers several different things, and the categories overlap. The UTRs are transcribed and stay in the mRNA but are not translated. The introns are transcribed and then removed. **Regulatory DNA**, which affects when and how strongly a gene is transcribed, includes the promoter, can lie inside introns, and can also lie far outside the gene. HBB depends on a group of such sequences that is tens of thousands of base pairs away. A stretch of DNA can therefore be noncoding, transcribed and regulatory at the same time. There are also genes without any coding sequence, because the RNA is the product. An example is the RNA in ribosomes, the machines that carry out translation. Because genes are divided into exons, the cell can also join the exons of one gene in different combinations.

Noncoding does not mean useless. Nor does it mean that every noncoding region has a known job. For most of the noncoding DNA of the human genome no function has been shown, and how much of it has one is still a matter of research.

#### Marks in the sequence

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

### Genes in a computer

To work with a gene in a program, one needs to say where it is. Four values are enough: the chromosome, a start position, an end position, and a strand.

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

### Lengths of genes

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

Only 3.6% of the made-up gene ends up as coding sequence, and 95% of it is intron. Real genes are similar in this respect, but their UTRs are less like the example. Across the 19,062 genes the median 5′ UTR has 133 bases and the median 3′ UTR about 1,060, so a typical 3′ UTR is nearly as long as a typical coding sequence.

#### The mean and the median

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

### Where transcription starts

The protein-coding genes, introns included, cover about 37% of the genome. Their coding sequences add up to only 33 million bases, about 1%. The proteins that start transcription therefore have to find a small number of starting points in a very long text.

The most obvious way to mark a starting point is a particular short sequence. Whether that can work depends on how often the sequence turns up by chance. To estimate this, suppose that the genome were a random string of $N$ letters. At any one position, the chance that the first letter of a given pattern matches is $1/4$, the chance that the first two match is $1/4 \times 1/4$, and for a pattern of $k$ letters it is $1/4^k$. There are about $N$ positions at which the pattern could start, so on each strand it is expected to appear about

$$
\frac{N}{4^k}
$$

times. The three letters `ATG` would appear once in every 64 positions, or about 48 million times. A pattern of nine letters would still appear about 12,000 times on each strand. The number of chance matches falls below one only at $k = 17$, because both strands together offer 6.2 billion positions, and $4^{16}$ is less than that while $4^{17}$ is more.

The same result can be obtained by counting bits. To point to one position among 6.2 billion takes $\log_2 (6.2 \times 10^9) \approx 32.5$ bits. A letter supplies at most 2, so at least 17 letters are needed. The real genome is not random and contains many repeats, so even 17 letters may not be enough.

Most proteins that bind DNA recognize a much shorter sequence, so one of them alone cannot find a gene. Cells combine several. Proteins called **transcription factors** each recognize a short sequence of their own. They bind to the promoter at the start of a gene and to other regulatory sequences called **enhancers**, which can be far away along the DNA and still come close to the promoter when the DNA forms a loop. Usually several transcription factors have to be bound before transcription starts. Each contributes a few letters, and together they supply enough information to single out a place.

Requiring a combination has another effect. Different types of cell contain different transcription factors, so the combination needed for a particular gene may be complete in one cell type and incomplete in another. This is how a nerve cell and a liver cell can have nearly the same DNA and make different proteins.

The packaging described in the previous part adds a further condition. A transcription factor has difficulty reaching a sequence that is wound tightly around histones. Cells can loosen or tighten particular regions, and this gives them another way to turn genes on and off. A gene may be present and undamaged, and the cell may contain the right transcription factors, and still the gene is not transcribed because its promoter is packed away. For this reason the sequence alone is not enough to predict which genes are active.

### Transcription

Replication copies everything once, and the copy is permanent. To make a protein, the cell needs only one gene, but it may need many copies of it, and only for a while. It makes these copies out of RNA, in a process called **transcription**.

Carrying the sequence out of the nucleus is only one advantage of making a copy. Copies also multiply the output. A cell has only two copies of most genes, but it can make many RNA molecules from each, and many protein molecules from every RNA. And since the RNA is broken down after a while, the cell can stop making a protein by no longer transcribing its gene.

For protein-coding genes the copying is done by an enzyme called **RNA polymerase II**. With the help of transcription factors it binds at the promoter and separates the two DNA strands over a short stretch. It then moves along the gene and reads one of the two strands, the **template strand**. At each base it takes a matching RNA nucleotide from the many that float around in the nucleus, and attaches it to the 3′ end of the growing RNA. Opposite a G it adds a C, opposite a C a G, opposite a T an A, and opposite an A a U, since RNA has U in place of T.

The loose nucleotides have three phosphates instead of one and are called ribonucleoside triphosphates. Two of the phosphates are split off when the nucleotide is added, and this releases the energy that drives the reaction.

As the polymerase moves on, the RNA comes away from the template and the DNA closes again behind it. Afterwards the gene is exactly as it was, and there is one additional RNA molecule. Another polymerase can start on the same gene before the first has finished.

#### The template strand and the coding strand

RNA can only be extended at its 3′ end, and it pairs with the template in the opposite direction, like the two strands of DNA. The polymerase therefore reads the template from its 3′ end towards its 5′ end while the RNA grows from its 5′ end towards its 3′ end. The following drawing shows this for the first nine coding bases of HBB:

![The template strand is read from its 3 prime end and the RNA grows from its 5 prime end, matching the coding strand with U in place of T](files/dna-transcription.svg)

*Transcription of the first nine coding bases of HBB, which code for Met-Val-His.*

The RNA in the drawing has the same sequence as the strand that was not read, except that it has U in place of T. The reason is that complementing twice leads back to the start. The template is the complement of the upper strand, and the RNA is the complement of the template. For this reason the upper strand is called the **coding strand**, although the polymerase never reads it. When the sequence of a gene is printed or stored under its name, it is the coding strand that is shown.

The two strands contain the same information, and yet it matters which of them is read. To read the upper strand, the polymerase has to move in the opposite direction, because it always travels from the 3′ end of its template towards the 5′ end:

![The upper strand of the same nine bases used as the template. RNA polymerase moves from right to left and the RNA reads AUGCACCAU from its 5 prime end](files/dna-other-strand.svg)

*The same nine base pairs with the other strand as the template.*

The RNA is now `AUGCACCAU`, a different sequence, which would be read as Met-His-His instead of Met-Val-His. The two strands contain equivalent information in the sense that one can be computed from the other. The RNA made from them is still different.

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

The time to transcribe a gene is its length divided by the speed of the polymerase. The speed was measured for the dystrophin gene and is about 2,400 bases per minute. At that speed HBB takes 40 seconds and a gene of median length takes 9 minutes. The dystrophin gene, with 2.09 million bases, takes more than 14 hours, nearly all of it spent on introns that are then thrown away.

These figures assume that the polymerase moves at a constant average speed. Measured speeds differ between genes and along a single gene, and the polymerase pauses at some places. It also does not stop where the RNA is cut for the poly-A tail, but continues for some distance, often more than a thousand bases, before it lets go of the DNA. The times above are therefore estimates of the order of magnitude.

> [!question]- How long does RNA polymerase II need to transcribe the made-up gene of 21,000 bases, and HBB, at 2,400 bases per minute?
> The made-up gene takes $21{,}000 / 2{,}400 = 8.75$ minutes, and HBB takes $1{,}608 / 2{,}400$ of a minute, about 40 seconds. In both cases the time depends on the length of the whole gene, introns included, and not on the length of the mRNA.

> [!question]- How often would the six letters `AATAAA` appear by chance in the 1,608 bases of HBB, and in one strand of the genome?
> A particular sequence of six letters appears at a given position with probability $1/4^6 = 1/4{,}096$. In HBB that gives $1{,}608 / 4{,}096 \approx 0.4$ expected matches, and in 3.1 billion bases about 760,000. The signal for the tail can therefore only work in combination with its surroundings and with the position of the gene.

## Part 4. From pre-mRNA to messenger RNA

### RNA processing

In human cells the RNA cannot be used as it comes off the DNA. It still contains the introns, and its ends are unprotected. At this stage it is called **pre-mRNA**, and three changes turn it into messenger RNA:

- A modified G, called the **cap**, is attached to the 5′ end.
- The introns are cut out and the exons are joined. This is called **splicing**, and it is done by the **spliceosome**, a large complex of RNA and proteins.
- The RNA is cut near its 3′ end, and a tail of about 200 A bases, the **poly-A tail**, is added there.

The cap and the tail deal with the ends. Cells contain enzymes that break RNA down starting from its ends, and an RNA without protection would soon be gone. The cap and the tail slow this down. They also help in translation, since the ribosome recognizes the cap when it attaches to the mRNA. The two marks show that an RNA has kept its beginning and its end, but not that it is finished. An RNA can carry a cap and a tail and still contain introns that have not yet been removed.

These steps do not wait for one another. The cap is added when only a short piece of RNA has been made, and many introns are removed while the polymerase is still transcribing the rest of the gene.

![DNA with three exons and two introns is transcribed by RNA polymerase II into pre-mRNA. The spliceosome removes the introns, and the mature mRNA with a 5 prime cap and a poly-A tail leaves through a nuclear pore complex into the cytoplasm](files/dna-splicing.svg)

*From DNA to a finished mRNA, for a gene with three exons. The steps are drawn one after another for clarity. In the nucleus transcription, capping and splicing overlap in time.*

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

One gene is a small sample. To check such statements, we can download a larger one in the same way as HBB. A random sample of 240 of the 19,062 genes, chosen among those between 3,000 and 80,000 bases long, contains 1,932 introns, and 99.2% of them begin with GU and end with AG. Most of the rest begin with GC or AU.

The estimate made earlier for promoters applies here too. GU and AG are only two letters long, so they must turn up by chance in many places. In the RNA of HBB they can be counted:

```python
starts = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "GU"]
ends = [i for i in range(len(pre_mrna)) if pre_mrna[i:i+2] == "AG"]

len(starts), len(ends)                              # (87, 81)
sum(e - s >= 60 for s in starts for e in ends)      # 3114
```

The last line counts the ways to choose a GU and a later AG at least 60 bases apart. There are 3,114 of them in this one short RNA, and only two are the real introns. The spliceosome can find those two because it uses the signals in combination, along with the bases around them, and because certain proteins bind to exons and mark them. The signals also vary from one intron to the next, and an intron may match the usual pattern well at one end and poorly at the other. Finding introns therefore resembles recognizing a statistical pattern more than searching for a word.

### Telling exons from introns

Suppose that we were given many stretches of sequence, some from exons and some from introns, and had to train a program to tell them apart. Any property that differs between the two groups would help. The clearest one is length:

![Histograms on a logarithmic scale of the lengths of human exons and introns. Exons cluster around a median of 133 bases, introns are spread widely around a median of 1,554](files/dna-exon-intron-lengths.svg)

*Lengths of the 201,090 exons and 182,028 introns in the same set of 19,062 genes. The heights show the share of exons or introns in each interval.*

Nearly 80% of exons are between 50 and 250 bases long. Introns are spread from under a hundred bases to more than a million, and 61% are longer than 1,000. A typical gene is therefore mostly intron, as in the made-up example of the previous part.

The composition differs as well. In HBB, 51% of the bases in the exons are G or C, but only 33% of those in the introns. In the sample of 240 genes the coding sequences have 53% G or C and the introns 44%. The difference holds on average, but it is small, and a single stretch of 100 bases can easily fall on the wrong side of it.

A stronger signal comes from the way coding sequence is read. Its letters are taken in groups of three, and the three positions of a codon are under different constraints. The middle base largely determines the chemical character of the amino acid. Every codon with U in the middle, for example, stands for a hydrophobic amino acid. The third base often makes no difference at all, as for alanine, whose codons are GCU, GCC, GCA and GCG. Each position therefore has its own typical composition. In the coding sequences of the sample:

| Base | First position | Second position | Third position |
| :-: | --: | --: | --: |
| A | 26.5% | 31.1% | 18.5% |
| C | 25.0% | 23.3% | 30.4% |
| G | 31.7% | 19.3% | 30.0% |
| U | 16.9% | 26.3% | 21.2% |

The pattern repeats with every codon, so coding sequence has a component that is periodic with a period of three bases. Introns are not read in groups and have no such component. A Fourier transform measures how strongly a sequence varies at each frequency, and it has long been used to find coding regions in this way (Tiwari et al., 1997). For each base, we mark the positions where it occurs and compute the transform of these marks. Summing over the four bases gives the power at frequency $f$,

$$
P(f) = \frac{1}{N} \sum_{b \in \{A, C, G, U\}} \Bigl| \sum_{j \,:\, x_j = b} e^{2 \pi i f j} \Bigr|^2,
$$

where $x_j$ is the base at position $j$ and $N$ is the length. A period of three bases corresponds to $f = 1/3$. For HBB we can compare the coding sequence with a stretch of intron of the same length:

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
freqs = [k / 444 for k in range(1, 223)]
spectrum_cds = [power(cds, f) for f in freqs]
spectrum_intron = [power(intron, f) for f in freqs]
```

![Power spectra of the coding sequence of HBB and of 444 bases of its second intron. The coding sequence has a single sharp peak at a frequency of one third, the intron does not](files/dna-period-three.svg)

*The power at each frequency, for the coding sequence of HBB and for the first 444 bases of its second intron. A frequency of 1/3 corresponds to a period of three bases. The rise at the far left of the lower panel comes from slow changes in composition along the intron.*

In the coding sequence, the power at $f = 1/3$ is 7.1, more than 11 times the median over all frequencies and higher than at any other frequency. In the intron it is 0.6, about the median. The calculation was not told where any codon begins, and the peak appears anyway.

These differences can be combined in a program that tells coding sequence from intron. A simple one models each kind of sequence as a Markov chain, in which the probability of each base depends on the $k$ bases before it. The probabilities are estimated by counting, in coding sequences for one model and in introns for the other, and a stretch of sequence is assigned to the model under which it is more probable:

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

The two terms that add 1 and 4 keep a combination that never occurred in training from getting a probability of zero. The 240 genes were split at random into two halves of 120. All training, including the choice of the threshold for the share of G and C in the first row of the table, used windows of 120 bases from the first half only. Testing used windows from the other half, 1,458 from coding sequences and 6,719 from introns, so no gene contributed to both.

The test set has more than four times as many intron windows as coding windows. A program that always answered "intron" would be right for 82% of them while learning nothing. The table therefore reports the **balanced accuracy**, the average of the shares answered correctly within each class. If $n_c$ of the coding windows are called coding out of $N_c$, and $n_i$ of the intron windows are called intron out of $N_i$, it is

$$
\text{BA} = \frac{1}{2} \left( \frac{n_c}{N_c} + \frac{n_i}{N_i} \right).
$$

Each class counts equally, whatever its size, and a program that always gives the same answer scores 50%:

| Model | Balanced accuracy |
| --- | --: |
| Share of G and C alone, threshold from training | 65% |
| Single bases, $k = 0$ | 66% |
| Two preceding bases, $k = 2$ | 74% |
| Five preceding bases, $k = 5$ | 81% |

The threshold chosen on the training windows was 52.5% G and C. The models with longer contexts do better, but the experiment does not show which dependencies between neighboring bases they use. The three-base pattern of codons is a likely contributor, since with $k = 5$ each base is predicted from the five bases before it, almost two codons. Other short-range patterns that differ between exons and introns may contribute as well.

This program solves a classification problem. It receives a window and returns one label for the whole of it. Annotating a gene is a different problem, called sequence labeling, in which every position receives its own label, as every word does when a sentence is tagged with parts of speech. For each base of HBB the label would say whether it belongs to the 5′ UTR, the coding sequence, an intron or the 3′ UTR, and the boundaries are the places where the label changes.

A classifier applied to windows cannot do this well. A window that straddles a boundary has no correct answer, and a classifier that is wrong for one window in five would put boundaries in many impossible places. The labels of neighboring bases are far from independent, however. An intron begins with GU and ends with AG, exons and introns alternate, the coding pieces of all the exons together must have a length divisible by three, and they must not contain a stop codon in the reading frame before the end. A labeling program considers only labelings that obey such rules and looks for the one with the highest total score, adding up scores like those of the Markov models within each region and scores for the signals at each boundary. The number of possible labelings grows exponentially with the length of the sequence, but when the score is a sum of local terms, dynamic programming finds the best one without listing them, in time that grows roughly in proportion to the length. Gene finders based on hidden Markov models, such as GENSCAN (Burge and Karlin, 1997), work in this way, and they also use the length distributions of exons and introns shown above.

The spliceosome faces a narrower version of this problem. It does not label every base, and it does not decide which exonic bases code for amino acids. It only has to find each intron in the precursor RNA and remove it. To do this it reads the signals at both ends of an intron and the branch point, proteins bound to the exons mark them, and the splicing of one intron affects the splicing of its neighbors. It has to be exact, because an error of one base at a boundary shifts the reading frame of everything that follows.

### Alternative splicing and exceptions

Since the exons are separate pieces, they do not have to be joined in the same way every time. In many genes an exon may be included in one mRNA and left out of another. This is called **alternative splicing**, and it takes several forms:

![Four kinds of alternative splicing, each shown as a pre-mRNA with the joins of two different mRNAs drawn above and below it: an exon included or skipped, one of two exons chosen, an exon ending at one of two positions, and an intron kept](files/dna-alt-splicing.svg)

*Four kinds of alternative splicing. The arcs above and below each pre-mRNA join the pieces that end up in two different mRNAs.*

One gene can then give several different proteins, and the cell can control which one it makes. The first case to be found was the gene for calcitonin, a hormone made in the thyroid. In nerve cells the RNA of the same gene is processed differently and gives an mRNA for a different peptide, called CGRP (Amara et al., 1982). The number of genes is therefore lower than the number of different proteins.

Whether a variant gives a sensible protein depends on the reading frame. The ribosome reads the mRNA in consecutive groups of three bases from the start codon, so the grouping of every later base depends on how many bases come before it. This grouping is called the reading frame, and Part 5 describes it in detail. If an internal coding exon whose length is a multiple of three is left out, the codons after the join keep their grouping, and the protein loses the amino acids of that exon. A new codon formed across the join can still change one amino acid. If the exon's length is not a multiple of three, every codon after the join is read out of step. Exon 2 of HBB, with 223 bases, is of the second kind, and the section on the protein from HBB shows what skipping it would do.

There are exceptions in the other direction too. About 5% of the genes in the set above have no introns, so there is nothing to splice. And some RNAs never become mRNA, because the RNA itself is the product.

The finished mRNA leaves the nucleus through a **nuclear pore**, a channel in the membrane around the nucleus. From here on, everything happens outside the nucleus.

> [!question]- Intron 1 of HBB has 130 bases, which is not a multiple of three, and removing it does not disturb the reading frame. Skipping exon 2, with 223 bases, does. Why the difference?
> The reading frame is defined on the mRNA, which never contains the intron. Removing an intron of any length leaves the mRNA as it should be. Skipping exon 2 removes 223 bases from the mRNA itself, and since $223 = 3 \times 74 + 1$, every codon after the join is shifted by one base.

> [!question]- In the made-up gene, suppose the 5′ UTR had 120 bases instead of 100 and the 3′ UTR were unchanged. What would be wrong?
> The coding sequence would have $1{,}000 - 120 - 150 = 730$ bases, and 730 is not divisible by three. A coding sequence always consists of whole codons, so the lengths of the UTRs and the coding sequence cannot be chosen independently.

> [!question]- A classifier labels 120-base windows correctly 81% of the time. Why is that not enough to find where the exons of a gene begin and end?
> A window answers only one question about 120 bases at once, so it cannot locate a boundary to the base, and a window that contains a boundary has no correct label. A wrong answer for one window in five would also produce many exons that are impossible, for example ones that break the reading frame. Finding the boundaries is a labeling problem, solved by searching for the labeling of every base that scores best while obeying the rules for signals, alternation and reading frame.

## Part 5. From messenger RNA to protein

### Codons

At this point the cell has an mRNA, a string of four letters, and needs a protein, a chain of 20 kinds of amino acid. Up to now every step has copied letters into letters by base pairing. That cannot work here, because there is no pairing between bases and amino acids. The step from one alphabet to the other needs a code, that is, an agreement about which letters stand for which amino acid.

The first part showed that three letters is the smallest number that gives at least 20 combinations. The same comparison can be made in bits. Choosing among 20 amino acids and a stop signal takes $\log_2 21 \approx 4.4$ bits. Two letters hold at most 4 bits and three hold up to 6.

As mentioned, a group of three letters in mRNA is called a **codon**. Of the 64 codons, 61 stand for amino acids and three, UAA, UAG and UGA, mean stop. The number of codons is much greater than the number of amino acids, so most amino acids have several. Alanine, for example, has GCU, GCC, GCA and GCG, and in this case the third letter makes no difference. The table that gives the amino acid for each codon is the **genetic code**. It is nearly the same in all living things, which is why a bacterium that is given a human gene without its introns can make the human protein.

The word "code" is used in two senses. The genetic code is the table, and it is the same for all genes. The sequence of a particular gene is a message written with it. When a gene has a mutation, the message has changed and the code has not.

The dictionary in the first part had nine entries and no stop signal. The version below has all 64 codons, written in RNA letters. The function `read` begins at a given position and ends at a stop codon, and `translate` looks for the position itself:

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

An mRNA has no spaces or commas between its codons. Nothing in the string `AUGGUGCAU` shows that it should be divided as `AUG GUG CAU`. If the reading begins one base later, the groups are `UGG UGC`, and if it begins two bases later, `GGU GCA`. If it begins three bases later, the original grouping returns, with the first codon missing. There are therefore three ways to divide any sequence, called **reading frames**, and they give completely different proteins:

![The sequence AUGGUGCAU read in threes from its first, second and third base, giving Met-Val-His, Trp-Cys and Gly-Ala](files/dna-frames.svg)

*The three reading frames of the first nine coding bases of HBB. Faded bases are not part of a complete codon.*

The ribosome needs a way to pick the right frame, and the **start codon** provides it. The ribosome usually attaches near the cap and moves along the 5′ UTR until it meets an AUG. Translation starts there, and this fixes how all the following letters are divided into groups. AUG is also the codon for methionine, so every new protein begins with methionine. Further AUGs inside the coding sequence do not start anything. They are read as ordinary codons for methionine.

Reading frames explain why some mutations do more harm than others. If one letter is replaced by another, only the codon that contains it changes, and all other codons stay as they were. The new codon may stand for the same amino acid, for a different one, or for stop, which ends the chain early. The table shows all three. If a letter is inserted or deleted, every codon after it is divided differently, and the rest of the protein is wrong:

| RNA, codons 6 to 11 of HBB | Change | Protein |
| --- | --- | --- |
| `CCUGAGGAGAAGUCUGCC` | None | Pro-Glu-Glu-Lys-Ser-Ala |
| `CCUGAAGAGAAGUCUGCC` | G to A in codon 7 | Pro-Glu-Glu-Lys-Ser-Ala |
| `CCUGUGGAGAAGUCUGCC` | A to U in codon 7 | Pro-Val-Glu-Lys-Ser-Ala |
| `CCUGAGUAGAAGUCUGCC` | G to U in codon 8 | Pro-Glu, then stop |
| `CCUGAGAGAGAAGUCUGCC` | A inserted after codon 7 | Pro-Glu-Arg-Glu-Val-Cys |

The third row is the change that causes sickle cell disease. In the fourth, the chain ends after seven amino acids. In the last, every codon after the insertion is read one base out of step.

The same reasoning predicts what happens when three neighboring letters are deleted. The groups after the gap fall back into their old places, so the protein loses one amino acid and is otherwise nearly unchanged. If the deletion lies across two codons, the amino acid at the join may change as well.

#### Choosing the start codon

The start codon is found by a search. The small subunit of the ribosome binds at the cap, together with the tRNA that carries methionine, and slides along the 5′ UTR towards the 3′ end. This movement is called **scanning**. Each time an AUG passes, the anticodon of the methionine tRNA can pair with it. If it does, the ribosome stops, its large subunit joins, and translation begins.

Three base pairs hold only weakly, and an AUG may be passed. Whether the ribosome stops depends on the bases around it. Marilyn Kozak changed these bases one at a time in a gene for the insulin precursor and found that the amount of protein varied over a 20-fold range, with `ACCAUGG` as the best context (Kozak, 1986). Two positions matter most. Position −3, three bases before the A of the AUG, should be A or G, and position +4, the base right after the AUG, should be G. In 699 vertebrate mRNAs, 97% had A or G at −3 (Kozak, 1987). In the sample of 240 genes the share is 83%, and 57% have G at +4. HBB has A at −3 and G at +4:

```python
mrna[45:54]          # ACACCAUGG
mrna[47], mrna[53]   # ('A', 'G')
```

When the context is weak, some ribosomes pass the first AUG and start at a later one. This is called **leaky scanning**. If the later AUG is in the same frame, the result is a shorter version of the protein that lacks its beginning. If it is in another frame, the result is an unrelated chain. In HBB the next AUG lies 64 bases after the start codon, in a different frame, and a ribosome starting there would make a chain of 39 amino acids that has nothing in common with beta-globin. The strong context of the real start codon keeps this rare. Some genes use leaky scanning deliberately, to make two proteins from one mRNA.

Scanning also shows a limitation of `translate`, which starts at the first AUG. The real start codon is not always the first. In 34% of the 5′ UTRs in the sample there is at least one AUG before the annotated start codon. Ribosomes may start at such an upstream AUG, translate a short stretch and stop, and some of them then resume scanning. For HBB the first AUG is the right one, because its 5′ UTR contains none.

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

Both results are much too short. Once the reading enters an intron or slips into another frame, the codons are effectively random. Three of the 64 mean stop, so a stop codon turns up after about 20 codons on average. As with the wrong strand, Python reports no error. A protein that is unexpectedly short is a typical sign of a mistake in the strand, the coordinates or the exon boundaries.

Leaving out a whole exon has the same effect if its length is not a multiple of three. Exon 2 of HBB has 223 bases, one more than a multiple of three:

```python
skipped = "".join(pre_mrna[a:b] for a, b in [(0, 142), (1345, 1608)])
len(translate(skipped))                  # 83
translate(skipped)[:30] == protein[:30]  # True
```

The first 30 amino acids are correct, because their codons lie in exon 1. After the join every codon is read one base out of step.

The substitution that causes sickle cell disease can now be traced to the DNA. One A in HBB is replaced by T, so the codon GAG becomes GUG, and the ribosome adds valine (V) in place of glutamic acid (E):

```python
sickle = mrna[:69] + "U" + mrna[70:]
translate(sickle)[:10]  # MVHLTPVEKS
```

If the G before that A is replaced by A instead, the codon becomes AAG, which stands for lysine. This variant is known as hemoglobin C, and its effects are much milder, although it alters the same amino acid. The genetic code tells us which amino acid changes. How much harm the change does depends on where the amino acid sits in the folded protein and on what replaces it.

Translation also loses information. Given an mRNA, the protein is determined. Given a protein, the mRNA is not, because most amino acids have several codons. Multiplying the number of possible codons for each of the 147 amino acids, and by three for the stop codons, gives about $10^{74}$ sequences that all code for beta-globin.

### Translation

The program looks up each codon in a dictionary. In a cell the table is not written down anywhere, and an amino acid cannot recognize a codon by itself. Something has to touch both, with one part that fits the codon and another that holds the amino acid.

This adaptor is a small RNA molecule called **transfer RNA** (tRNA). At one end it has three bases, the **anticodon**, which pair with a codon by the same rules that hold two strands of DNA together. (The match at the third letter can be looser, so some tRNAs can read more than one codon.) At the other end it carries the amino acid that belongs to that codon. The problem of matching a codon with an amino acid is thereby reduced to base pairing, which RNA can do. A tRNA that carries its amino acid is called **charged**.

The place where this happens is the **ribosome**, a large machine made of proteins and its own kind of RNA, ribosomal RNA. It holds the mRNA and the tRNAs in position and works in a cycle:

1. The ribosome starts at the start codon, with a tRNA that carries methionine.
2. Charged tRNAs arrive by chance and are tried out at the next codon. Most do not fit and leave again. One whose anticodon pairs with the codon stays.
3. The growing chain is now held next to the new amino acid. The ribosome joins the two with a **peptide bond**, the kind of bond that links the amino acids in every protein. It then moves on by one codon towards the 3′ end of the mRNA, and the tRNA that has given up its amino acid leaves.
4. Steps 2 and 3 repeat until a stop codon is reached. Normally no tRNA pairs with it. A protein called a **release factor** binds in its place, and the finished chain is let go.

![A ribosome holds two tRNAs whose anticodons pair with the codons AUG and GUG, joining methionine to valine, with the codon CAU next](files/dna-translation.svg)

*The start of the translation of beta-globin. The anticodons are written from 3′ to 5′, so that they line up with the codons.*

The next drawing shows the same events in order of time, from top to bottom. Each vertical line is one of the molecules involved, and each arrow shows what one of them passes to or does to another.

![Sequence diagram of the translation of beta-globin with the participants mRNA, ribosome, charged tRNA and release factor, from the start codon AUG to the stop codon UAA](files/dna-translation-sequence.svg)

*Sequence diagram of the translation of beta-globin, from its start codon to its stop codon.*

At the end, the mRNA is unchanged and can be used again. One mRNA is normally translated many times, often by several ribosomes at once, one behind the other.

#### Loading the tRNA

The ribosome checks whether the anticodon fits the codon. It does not check whether the tRNA carries the right amino acid. If a tRNA with the anticodon for valine were loaded with another amino acid, the ribosome would build that one into the protein without noticing.

The correct pairing has to be made earlier, when the tRNA is loaded, or charged. This is done by enzymes called **aminoacyl-tRNA synthetases**, one kind for each amino acid. These enzymes are what the dictionary in the program corresponds to, and the genetic code is the set of pairings that they make.

Every tRNA ends at its 3′ end with the bases CCA, and the amino acid is attached to the final A, at the OH group on its 2′ or 3′ carbon. An amino acid and a tRNA do not join by themselves in water, because the bond between them costs energy. The synthetase supplies it in two steps, both in the same pocket of the enzyme. First the amino acid reacts with ATP. ATP is a nucleotide like those of RNA, with the base A and three phosphates in a row instead of one. Splitting off its phosphates releases energy, and enzymes use this energy to drive reactions that would not happen by themselves. Two of the phosphates are split off together as pyrophosphate, and the amino acid is left attached to the rest, which is called AMP. Then the amino acid is passed from the AMP to the tRNA (Ibba and Söll, 2000):

$$
\begin{aligned}
\text{amino acid} + \text{ATP} &\rightarrow \text{aminoacyl-AMP} + \text{pyrophosphate} \\
\text{aminoacyl-AMP} + \text{tRNA} &\rightarrow \text{aminoacyl-tRNA} + \text{AMP}
\end{aligned}
$$

Another enzyme splits the pyrophosphate into two phosphates, which releases more energy and makes the first step practically irreversible. The bond between the amino acid and the tRNA is itself rich in energy, and the ribosome uses that energy when it forms the peptide bond. The cost of each peptide bond is thus paid in advance, when the tRNA is charged.

Recognizing the tRNA is the easier half of the task. A tRNA is a large molecule, and the synthetase can touch it in many places, often including the anticodon. Amino acids are small, and some differ very little. Valine and isoleucine differ by one carbon atom and its hydrogens. The pocket of the synthetase for isoleucine is shaped for isoleucine, but valine is smaller and also fits, only a little less well, so the enzyme sometimes attaches valine to AMP. A second site on the same enzyme deals with this. It is too small for isoleucine but large enough for valine, and it breaks the bond of a valine that reaches it, so that very little valine ends up on the tRNA for isoleucine (Fersht, 1977). The first site rejects amino acids that are too large, and the second rejects those that are too small.

#### Speed and mistakes

A ribosome in a human cell adds about 2 amino acids per second and makes about one mistake in every 10,000. A protein can consist of thousands of amino acids, though, so there are many opportunities for a mistake. Let $e$ be the chance of a mistake at each position. A single position is right with probability $1 - e$. For the whole protein to be right, all $n$ positions have to be right, and if mistakes occur independently, the probabilities multiply:

$$
P = (1 - e)^n
$$

| Protein | Amino acids | Time for one ribosome | Chance of no mistakes |
| --- | --: | --: | --: |
| Beta-globin | 147 | 74 seconds | 99% |
| Dystrophin | 3,685 | 31 minutes | 69% |
| Titin | 35,991 | 5 hours | 3% |

This calculation rests on two simplifying assumptions. It takes the chance of a mistake to be the same at every position, although it depends on the codon and on how many competing tRNAs of similar shape are present. It also takes mistakes at different positions to be independent, although a condition that raises the error rate, such as a shortage of one amino acid, affects many positions of the same chain. The numbers in the table show orders of magnitude rather than measured values.

Most single mistakes do little harm, so a molecule of titin with a few wrong amino acids can still work. The formula nevertheless shows why the error rate has to be low. If it were one in 1,000, only 1 in 40 dystrophin molecules would be free of mistakes. A mistake in translation is also less serious than a mistake in the DNA. It affects one protein molecule, which will be broken down, while a change in the DNA affects every RNA and every protein made from that copy of the gene, and is passed on when the cell divides.

#### The source of the amino acids

The first part described the three sources of the free amino acids in the cytosol, which are food, the breakdown of old proteins and manufacture inside the cell. Translation connects to this supply through the synthetases. They take amino acids from the pool and load them onto tRNA, and only loaded tRNA can be used by the ribosome.

The nine essential amino acids are histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan and valine. If one of them runs short, its tRNAs are no longer loaded fast enough, and ribosomes slow down or stop at the codons for it. Most proteins contain all 20 amino acids (beta-globin, which has no isoleucine, is an exception), so a shortage of one affects the production of almost every protein, however plentiful the other 19 are.

Amino acids carry electric charges and cannot cross the hydrophobic interior of the cell membrane without help, which is why the transport proteins are needed. (Human cells have a membrane but no cell wall, which plant cells do have.)

![Dietary protein is digested, its amino acids pass from the blood through membrane transporters into the free amino acid pool in the cytosol, which protein recycling and metabolism also supply. Synthetases charge tRNA, and the ribosome joins the amino acids in the order given by mRNA from the nucleus](files/dna-amino-acid-supply.svg)

*Where the amino acids come from, and where they meet the mRNA.*

#### Folding and finishing

The chain that leaves the ribosome is not yet a working protein. It is flexible, and it folds up, beginning while it is still being made. The chain tends to fold so that the hydrophobic amino acids end up inside, away from the water. The order of the amino acids determines where the hydrophobic ones are along the chain, and so it largely determines the shape. Some proteins need the help of other proteins, called **chaperones**, to fold correctly.

Many proteins are then cut, modified chemically, or combined with other chains. This is the stage at which beta-globin loses its first methionine and is left with 146 amino acids. Two beta-globin chains then combine with two alpha-globin chains, which are made from another gene, to form hemoglobin.

Proteins that will leave the cell take a different route. Antibodies are an example. Their chains are made by ribosomes on the surface of the endoplasmic reticulum, a system of membranes in the cell, and pass into it as they grow. There they are folded and assembled from four chains, and they are processed further on their way out of the cell. This route is called the secretory pathway.

> [!question]- The A three bases before the start codon of HBB is changed to U. What would you expect to happen?
> Position −3 is the most important position of the context. With a U there, more ribosomes would pass the start codon during scanning. Some would start at the next AUG, 64 bases further on and in another frame, and make a short chain unrelated to beta-globin. Less beta-globin would be made from each mRNA, although the chains that are made would be normal.

> [!question]- If the ribosome made one mistake in every 1,000 amino acids, what share of beta-globin chains would be free of mistakes?
> $P = (1 - 0.001)^{147} \approx 0.86$, so 86%, compared with 99% at the real rate of about one in 10,000.

> [!question]- The ribosome forms a peptide bond for every amino acid but does not consume ATP to do so. Where does the energy come from?
> From the bond between the amino acid and its tRNA. The synthetase made this bond using ATP, which was split into AMP and pyrophosphate, so the energy for each peptide bond was paid when the tRNA was charged.

## Part 6. Regulation and the flow of information

### From a signal to a protein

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

No single part of the cell decides what is made. A ribosome does not choose a gene. It translates whatever mRNA reaches it. Which mRNAs reach it depends on which genes are transcribed, and that depends on the transcription factors. These are proteins too, made from genes of their own, which are regulated by other transcription factors. Cells also regulate how often each mRNA is translated, and some release protein that they made earlier. The example of insulin, after the next section, shows all three.

Not every gene waits for a signal. Many are transcribed all the time because every cell needs their products.

### The central dogma

If we ignore the machinery and look only at the sequences, each step takes a string and produces another:

| Step | Input | Operation | Output |
| --- | --- | --- | --- |
| Replication | DNA | Build the complement of each strand | Two copies of the DNA |
| Transcription | A gene, one interval of the DNA | Copy, with U in place of T | RNA |
| Splicing | RNA | Delete some intervals, join the rest | Messenger RNA |
| Translation | Part of the messenger RNA | Look up each group of three | Protein |

At every step the order of the units in the product is determined, unit by unit, by the order of the units in something that already exists. Francis Crick used the word information in exactly this sense, for the sequence of units in DNA, RNA or protein. With three kinds of molecule there are nine conceivable transfers from one kind to another or to the same kind. In 1970 Crick sorted them into three groups:

| From | To DNA | To RNA | To protein |
| --- | --- | --- | --- |
| DNA | General | General | Special |
| RNA | Special | Special | General |
| Protein | Never observed | Never observed | Never observed |

The general transfers can take place in all cells, while the special ones occur only under particular circumstances. Some viruses, such as HIV, carry an enzyme called reverse transcriptase that copies RNA into DNA, and other viruses copy RNA into RNA. Protein has been made directly from DNA only in laboratory experiments.

The **central dogma** of molecular biology is Crick's statement about the last row. Once sequence information is in a protein, it does not get out again, neither into another protein nor into DNA or RNA. The central dogma is often quoted as the rule that DNA makes RNA and RNA makes protein. In that form reverse transcriptase would contradict it, but Crick's own statement allows the transfer from RNA to DNA.

DNA and RNA are both read by base pairing, so copying in either direction between them is chemically similar. No comparable mechanism is known that would read a protein.

The statement concerns only sequences. Proteins influence DNA in many other ways. Transcription factors decide which genes are copied, for example, and DNA polymerase is itself a protein. But neither of them passes the order of its own amino acids on to the DNA.

### Numbers of mRNA and protein molecules

The previous sections describe how a gene is turned on, but not how much protein results. A cell does not make a fixed amount and stop. It keeps making mRNA and protein while it also keeps breaking them down, and the amount present at any time is the balance between the two. The level of water in a sink with the tap running and the drain open is set in the same way.

To see what determines the level, let $m$ be the number of mRNA molecules from one gene and $p$ the number of protein molecules. Their rates of change are

$$
\frac{dm}{dt} = k_m - \gamma_m m, \qquad \frac{dp}{dt} = k_p m - \gamma_p p
$$

In the first equation, $k_m$ is the number of mRNA molecules made per hour. It does not depend on $m$, because the mRNA is copied from the gene and not from other mRNA. The second term, $\gamma_m m$, is the number lost per hour. It is proportional to $m$ because each molecule is broken down independently of the others and at the same constant rate $\gamma_m$, so twice as many molecules lose twice as many. The rate $\gamma_m$ has units of inverse time, for example per hour. It is not a probability. In a short interval $\Delta t$, a molecule is broken down with probability $\gamma_m \Delta t$, which holds only when $\gamma_m \Delta t$ is much smaller than 1. Without this term, $m$ would increase forever.

The second equation has the same form. The difference is that protein is made from mRNA, each molecule of which gives $k_p$ proteins per hour, so $m$ appears in the production term.

If $m$ is small, little is lost and the number rises. As it rises, the loss grows until it equals the production, and then $m$ stays constant. Setting both rates of change to zero gives the levels at which this happens:

$$
m = \frac{k_m}{\gamma_m}, \qquad p = \frac{k_p\, m}{\gamma_p}
$$

The probability for a longer interval follows from the rate. Let $T$ be the time until a particular molecule is broken down. A molecule that has survived to time $t$ survives a further short interval $\Delta t$ with probability $1 - \gamma \Delta t$, whatever its age, so $P(T > t + \Delta t) = P(T > t)\,(1 - \gamma \Delta t)$. In the limit of small $\Delta t$ this gives $dP(T > t)/dt = -\gamma\, P(T > t)$, and since $P(T > 0) = 1$,

$$
\begin{gathered} P(T > t) = e^{-\gamma t}, \\ P(T \le t) = 1 - e^{-\gamma t}. \end{gathered}
$$

The same exponential appears in the equation for $m$. With $k_m = 0$ its solution is $m(t) = m(0)\, e^{-\gamma_m t}$, the expected number of survivors among $m(0)$ molecules that each survive with probability $e^{-\gamma_m t}$. The rates are usually given as **half-lives**, the time $t_{1/2}$ after which half of the molecules are left. Setting $e^{-\gamma t_{1/2}} = 1/2$ gives

$$
t_{1/2} = \frac{\ln 2}{\gamma}.
$$

An mRNA with a half-life of 10 hours has $\gamma_m = 0.069$ per hour. Its chance of being broken down within one hour is $1 - e^{-0.069} = 0.067$, close to $\gamma_m$ times one hour because the interval is short compared with the half-life. Within a day the chance is $1 - e^{-1.66} = 0.81$, while $\gamma_m$ times 24 hours would be 1.66, which is not a probability. In these units $k_m$ is in molecules per hour, $k_p$ in proteins per mRNA molecule per hour, and both $\gamma$ per hour. With made-up values of 2 mRNAs per hour, an mRNA half-life of 10 hours, 100 proteins per mRNA per hour and a protein half-life of 50 hours, the formulas give about 29 mRNAs and 210,000 proteins. A gene can thus have several thousand times as many protein molecules as mRNA molecules.

Three things follow from the model. The first is that only the ratio $k_m / \gamma_m$ matters for the number of mRNA molecules. A gene that is transcribed twice as fast and one whose mRNA lasts twice as long end up with the same $m$, so counting mRNA cannot tell them apart.

The second is that the amount of mRNA does not tell us the amount of protein, because $p$ also depends on $k_p$ and $\gamma_p$, which differ from gene to gene.

The third concerns time. If transcription stops, $k_m$ is zero and half of the mRNA is left after one half-life, a quarter after two, and so on. The half-life therefore sets how quickly the level can fall after the gene is switched off. A protein that has to appear and disappear quickly needs a short half-life, and the cell pays for this by making many molecules that are soon destroyed. If the transcription of the gene in the example stopped now, most of its protein would still be there tomorrow.

The model assumes that the rates are constant. In real cells many genes are transcribed in bursts, and when there are only a few mRNA molecules, their number varies a lot from cell to cell, even among cells of the same type.

#### Insulin

Insulin is the hormone that lowers the concentration of glucose in the blood. It is made in the beta cells of the pancreas, whose name has nothing to do with beta-globin, and they respond to a rise in glucose at several of the steps described above, each on its own time scale.

The fastest response involves no gene at all. Glucose enters the beta cells and is broken down, and the ratio of ATP to ADP, the form ATP takes after giving up a phosphate, rises. ATP closes channels in the cell membrane through which potassium ions normally leave the cell. The voltage across the membrane changes, channels for calcium ions open, and the calcium ions that flow in cause small membrane sacs filled with insulin to fuse with the cell membrane and release their contents into the blood (Rorsman and Ashcroft, 2018). This begins within minutes. The insulin was made earlier and stored, so in terms of the model the cell has only moved protein from inside to outside.

The second response changes $k_p$. Glucose increases the rate at which the insulin mRNA already present is translated, without a corresponding change in the amount of mRNA (Itoh and Okamoto, 1980). The cell refills its stores without waiting for new mRNA.

The slowest response changes $k_m$. Over longer periods high glucose also increases the transcription of the insulin gene, INS. According to the model, the amount of mRNA then approaches its new level over a few mRNA half-lives, so this response takes hours, and it determines how much insulin the cell can make over days rather than over minutes.

### Exceptions and limits

The Python code is simpler than a cell in several ways. Ribosomes do not always start at the first AUG, as described above. Mitochondria transcribe and translate their own DNA with their own machinery, and they use a slightly different table, in which UGA stands for tryptophan and not for stop. Sequence databases usually write mRNA with T instead of U, and then `translate` finds no AUG and returns an empty string.

Everything described here had to be learned from measurements. DNA, RNA and protein can each be measured, and each measurement misses something:

| Method | Measures | Does not show |
| --- | --- | --- |
| Genome sequencing | DNA sequence | Which genes are transcribed |
| RNA sequencing | mRNA from each gene | Rates, or the amount of protein |
| Mass spectrometry | Proteins, through their fragments | Many of the rarer proteins |

The first gap follows from the fact that nearly all cells have the same genome, so its sequence cannot show what distinguishes them. The second follows from the model above, in which the level of mRNA determines neither the rates behind it nor the amount of protein. The third has to do with copying. Rare proteins are hard to detect because there is no way to make more of them from the sample. RNA can be turned into DNA by reverse transcriptase, and DNA can be copied as often as needed, so even the small amount of RNA in one cell can be measured. [[single-cell-rna-sequencing|Single-Cell RNA Sequencing]] describes how that is done.

### Antibody genes

Almost every cell in the body has the same DNA. The best-known exception is in the B cells of the immune system, and it is also where the biology of antibodies begins.

An antibody is a protein made of four chains, two identical heavy chains and two identical light chains. At the tips of the chains is a site that binds a particular molecule, for example on the surface of a virus. The body can make antibodies against an enormous variety of molecules, far more kinds than it has genes, so the sequences of the binding sites cannot be stored ready-made, one gene for each antibody.

Instead the inherited DNA contains the binding site in pieces. The region of chromosome 14 that codes for the heavy chain contains about 51 V segments, 27 D segments and 6 J segments (Alberts et al., 2002), in separate groups along the chromosome, followed by the parts that code for the rest of the chain. While a B cell develops, it cuts its DNA and joins one D segment to one J segment (Tonegawa, 1983), and then one V segment to the joined DJ. The DNA between them is removed from the chromosome. This is called **V(D)J recombination**. The light chains are assembled in the same way from V and J segments, without a D.

The exact numbers differ between sources, depending on which segments are counted as functional, and between people, whose versions of the region differ. With the numbers above, choosing one segment of each kind gives $51 \times 27 \times 6 = 8{,}262$ heavy chains, and each can be combined with many light chains. The cuts are made by two enzymes, RAG1 and RAG2, which recognize a signal next to every segment. It consists of a conserved sequence of 7 bases and one of 9 bases, separated by a spacer of either 12 or 23 bases. A segment with a 12-base spacer can only be joined to one with a 23-base spacer, which is why V joins D and D joins J, and V never joins V. The two spacer lengths have a physical reason. At 10.5 base pairs per turn of the helix, 12 bases are about one turn and 23 about two, so in both cases the two conserved sequences lie on the same side of the helix, where the enzymes can bind both.

The joints are not exact. A few bases may be removed from the cut ends, and an enzyme called terminal deoxynucleotidyl transferase adds a few bases at random, without a template. This adds further variety at exactly the place where the antibody binds its target. It also has a cost, which follows from the reading frame. If the number of bases removed and added is treated as random and unrelated to the reading frame, each of the three frames is equally likely, and in about two rearrangements out of three the J segment ends up in a different frame from the V segment. The chain is then useless. This is a simplification. It ignores, for example, joins that are in frame but create a stop codon, and V segments that do not work at all. A B cell whose first attempt fails can try again on its other chromosome 14, the one inherited from the other parent.

The rearranged gene is then used like any other. It is transcribed, its introns are spliced out, including one between the J segment and the constant part, and the mRNA is translated. But the change to the DNA is permanent, and every cell descended from that B cell carries it. Splicing edits a copy of a gene, while V(D)J recombination edits the gene itself. Which B cells survive, how their antibodies are improved by further mutation and how a single cell can switch to a different constant part are questions of antibody biology, and they build on the steps described here.

> [!question]- An mRNA has a half-life of 10 hours. If transcription of its gene stops, what fraction is left after one day?
> One day is 2.4 half-lives, so the fraction left is $2^{-2.4} \approx 0.19$, about a fifth.

> [!question]- With the example values of the model, what happens to the numbers of mRNA and protein if $k_p$ doubles?
> The number of mRNA molecules, $m = k_m / \gamma_m \approx 29$, does not depend on $k_p$ and stays the same. The number of protein molecules, $p = k_p m / \gamma_p$, doubles from about 210,000 to about 420,000. Since the protein has a half-life of 50 hours, the new level is approached over several days. Measuring the mRNA would show no change.

> [!question]- Suppose that each rearrangement is in frame with probability 1/3, independently of any other. If a B cell can try once on each of its two copies of chromosome 14, what share of B cells end up with an in-frame heavy chain?
> A cell fails only if both attempts fail, which under these assumptions has probability $(2/3)^2 = 4/9$. The share that succeeds is $1 - 4/9 = 5/9$, about 56%.

## Which genes to read

The article began with a protein and asked where the information to make it comes from. For beta-globin the answer can now be traced step by step. The order of its 147 amino acids is stored as a sequence of bases in the HBB gene. Base pairing lets the DNA be copied before every division and lets RNA polymerase transcribe the gene into pre-mRNA. The introns are spliced out and the ends are protected, and a ribosome reads the finished mRNA three bases at a time while charged tRNAs bring the matching amino acids. Each step can be written as an operation on strings, and each is carried out by molecules whose shapes and bonds make it work.

This explains how a cell reads a gene. It does not explain which genes a cell reads. The human genome contains about 20,000 protein-coding genes, and a neuron and a liver cell carry essentially the same set. Yet the neuron makes ion channels and the proteins of synapses, the liver cell makes albumin and the enzymes that break down drugs, and only the precursors of red blood cells fill themselves with hemoglobin. Promoters, transcription factors and the balance between synthesis and breakdown explain how one gene is turned up or down. They do not yet explain how thousands of genes are set together into a pattern that defines a type of cell, stays stable for years and is passed on when the cell divides.

How does a cell decide which instructions to read? That question is the subject of gene regulation, and it begins where this article ends.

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
