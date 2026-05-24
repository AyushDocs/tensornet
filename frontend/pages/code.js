export default function CodePage() {
  return (
    <>
      <h1>Code Walkthrough</h1>
      <p>
        The implementation of the tensor network simulator is located in the <code>src/tensornet/</code> directory. Each module is written in clean, educational NumPy code. Below is an overview of the modules and links to the source files on GitHub.
      </p>

      <h2>mps.py — Matrix Product States</h2>
      <p>
        Contains the core data structure representing a Matrix Product State (MPS) as a list of 3-index NumPy arrays.
      </p>
      <ul>
        <li><strong>MPS class:</strong> Manages the list of site tensors and provides methods for boundary shapes and canonicalization sweeps.</li>
        <li><strong>Left & Right Canonicalization:</strong> Sweeps through the chain performing QR decompositions to move the gauge center.</li>
        <li><strong>Overlap:</strong> Computes the inner product <span className="math">&lang;&psi;|&phi;&rang;</span> by contracting the two networks from left to right.</li>
      </ul>
      <p>
        Explore the source code on GitHub: <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/mps.py" target="_blank" rel="noopener noreferrer">src/tensornet/mps.py</a>.
      </p>

      <h2>ising.py — Transverse-Field Ising Model</h2>
      <p>
        Defines the Hamiltonian for the 1D transverse-field Ising model:
        <span className="math">H = -J &Sigma; Z<sub>i</sub>Z<sub>i+1</sub> - h &Sigma; X<sub>i</sub></span>.
      </p>
      <ul>
        <li><strong>Matrix Product Operator (MPO):</strong> Represents the Hamiltonian as a chain of 4-index operator tensors (acting on local physical states).</li>
        <li><strong>MPO Construction:</strong> Builds the local site operators (identity, spin operators) and aggregates them into the MPO format.</li>
      </ul>
      <p>
        Explore the source code on GitHub: <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/ising.py" target="_blank" rel="noopener noreferrer">src/tensornet/ising.py</a>.
      </p>

      <h2>dmrg.py — Two-Site DMRG</h2>
      <p>
        Implements the Density Matrix Renormalization Group optimization sweeps to find ground states.
      </p>
      <ul>
        <li><strong>Ground State Search:</strong> Performs sweeping optimization over pairs of adjacent sites.</li>
        <li><strong>Effective Hamiltonian Construction:</strong> Contracts the left environment, local MPO tensors, and right environment to form the local active subspace.</li>
        <li><strong>Local Eigensolver & SVD:</strong> Solves the local active subspace problem using <code>scipy</code> or <code>numpy</code> eigensolvers and updates the tensors via SVD truncation.</li>
      </ul>
      <p>
        Explore the source code on GitHub: <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/dmrg.py" target="_blank" rel="noopener noreferrer">src/tensornet/dmrg.py</a>.
      </p>

      <h2>utils.py — Entanglement & SVD Utilities</h2>
      <p>
        Helper functions to extract properties of the MPS and handle numerical truncation.
      </p>
      <ul>
        <li><strong>Schmidt Coefficients:</strong> Computes the singular values at any given bond of the MPS.</li>
        <li><strong>Entanglement Entropy:</strong> Computes the Von Neumann entanglement entropy <span className="math">S = -&Sigma; &lambda;<sub>i</sub><sup>2</sup> log<sub>2</sub>(&lambda;<sub>i</sub><sup>2</sup>)</span>.</li>
      </ul>
      <p>
        Explore the source code on GitHub: <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/utils.py" target="_blank" rel="noopener noreferrer">src/tensornet/utils.py</a>.
      </p>

      <h2>Jupyter Notebooks</h2>
      <p>
        For detailed walkthroughs, practical cases, and numerical convergence plots, check out the interactive Jupyter Notebooks in the repository:
      </p>
      <ol>
        <li><a href="https://github.com/AyushDocs/tensornet/blob/main/notebooks/01-AyushDocs-MPSBasics.ipynb" target="_blank" rel="noopener noreferrer">01-AyushDocs-MPSBasics.ipynb</a> — Basic creation, canonicalization, and overlaps of MPS.</li>
        <li><a href="https://github.com/AyushDocs/tensornet/blob/main/notebooks/02-AyushDocs-IsingDMRG.ipynb" target="_blank" rel="noopener noreferrer">02-AyushDocs-IsingDMRG.ipynb</a> — Sweeping DMRG optimization on the transverse-field Ising model.</li>
        <li><a href="https://github.com/AyushDocs/tensornet/blob/main/notebooks/03-AyushDocs-EntanglementEntropy.ipynb" target="_blank" rel="noopener noreferrer">03-AyushDocs-EntanglementEntropy.ipynb</a> — Measurement of the entanglement entropy scaling and validation of the area law.</li>
        <li><a href="https://github.com/AyushDocs/tensornet/blob/main/notebooks/04-AyushDocs-Validation.ipynb" target="_blank" rel="noopener noreferrer">04-AyushDocs-Validation.ipynb</a> — Benchmarking and comparing DMRG energies with exact diagonalization.</li>
      </ol>
    </>
  )
}
