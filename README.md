# Tensor Networks

Matrix Product States and DMRG for quantum many-body simulation

## Getting started

```bash
pip install -r requirements.txt
```

Or with conda:

```bash
pip install numpy scipy matplotlib jupyter notebook
```

## Project structure

```
src/tensornet/       # Python library
  mps.py             #   Matrix Product State class
  ising.py           #   1D Ising model (MPO + exact matrix)
  dmrg.py            #   Two-site DMRG algorithm
  exact.py           #   Exact diagonalization
  utils.py           #   Entanglement entropy, SVD truncation

notebooks/           # Jupyter notebooks
  01-AyushDocs-MPSBasics.ipynb   #   Build MPS, canonical form, overlap
  02-AyushDocs-IsingDMRG.ipynb   #   DMRG ground state of Ising model
  03-AyushDocs-EntanglementEntropy.ipynb #   Entropy vs bond dimension
  04-AyushDocs-Validation.ipynb  #   Compare DMRG vs exact diagonalization
```

## Notebooks (run in order)

```bash
jupyter notebook notebooks/
```

## Physics

The transverse-field Ising model:

$$H = -J \sum_{\langle i,j \rangle} Z_i Z_j - h \sum_i X_i$$

We use Matrix Product States and the Density Matrix Renormalization Group
(DMRG) to find the ground state, then study how entanglement entropy scales
with bond dimension — a direct probe of the area law.
