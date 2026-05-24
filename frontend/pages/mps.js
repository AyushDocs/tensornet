export default function MPSPage() {
  return (
    <>
      <h1>Matrix Product States</h1>

      <h2>The problem</h2>
      <p>
        A quantum state of <span className="math">N</span> spin-&frac12; particles needs <span className="math">2<sup>N</sup></span>
        amplitudes. For <span className="math">N=50</span>, that's about 10<sup>15</sup> numbers —
        impossible to store on any classical computer.
      </p>

      <p>
        But most physically relevant states (ground states of local Hamiltonians) don't explore the full Hilbert space.
        They live in a small corner defined by the <strong>area law of entanglement</strong>. Tensor networks
        exploit this compression.
      </p>

      <h2>The MPS representation</h2>
      <p>
        Instead of a single vector of size <span className="math">2<sup>N</sup></span>, an MPS stores <span className="math">N</span>
        tensors, each of size at most <span className="math">D &times; 2 &times; D</span>:
      </p>

      <div className="highlight" style={{ textAlign: 'center', fontSize: '1.1rem', fontFamily: 'Times New Roman, serif', color: '#79c0ff' }}>
        |&psi;&rang; = &Sigma; A<sub>1</sub>[&sigma;<sub>1</sub>] A<sub>2</sub>[&sigma;<sub>2</sub>] ... A<sub>n</sub>[&sigma;<sub>n</sub>] |&sigma;<sub>1</sub>&sigma;<sub>2</sub>...&sigma;<sub>n</sub>&rang;
      </div>

      <p>
        The <span className="math">σ</span> indices are the <strong>physical</strong>
        dimensions (2 for a qubit). The <span className="math">D</span> indices are the
        <strong>bond</strong> dimensions — they control how much entanglement the MPS can capture.
      </p>

      <div className="highlight">
        <strong>Key insight:</strong> A larger bond dimension <span className="math">D</span> means more entanglement.
        The maximum possible entanglement entropy across any bond is <span className="math">log₂(D)</span> bits.
        The area law says we only need <span className="math">D ≈ poly(N)</span> rather than <span className="math">D ≈ exp(N)</span>.
      </div>

      <h2>Bond dimensions</h2>
      <p>
        Imagine cutting the chain into left and right halves. The bond at the cut carries
        the entanglement between the two halves. Each bond has a dimension <span className="math">Dᵢ</span>:
      </p>

      <pre style={{ background: 'none', border: 'none', padding: '12px 0', fontFamily: 'monospace', color: '#8b949e', overflowX: 'auto' }}>{`Site:   0      1      2      3     ...   N-1
        ●──────●──────●──────●─── ... ──●
Bond: 1    D₁     D₂     D₃     D₄   ...   1`}</pre>

      <p>
        The first and last bonds are always 1 (nothing to the left of site 0 or the right of site N-1).
        The middle bonds can be up to our chosen <span className="math">D</span>.
      </p>

      <h2>Canonical forms</h2>
      <p>
        An MPS can be transformed without changing the quantum state it represents — this is called a
        <strong>gauge freedom</strong>. Two important gauges:
      </p>

      <ul>
        <li><strong>Left-canonical form:</strong> Each tensor satisfies <span className="math">&Sigma;<sub>&sigma;</sub> A<sup>(&sigma;)&dagger;</sup> A<sup>(&sigma;)</sup> = I</span>. Achieved by sweeping left→right with QR decomposition.</li>
        <li><strong>Right-canonical form:</strong> Each tensor satisfies <span className="math">&Sigma;<sub>&sigma;</sub> A<sup>(&sigma;)</sup> A<sup>(&sigma;)&dagger;</sup> = I</span>. Achieved by sweeping right→left with QR decomposition.</li>
      </ul>

      <p>
        Canonical forms are crucial for DMRG: they make the environment calculations simple and stable.
      </p>

      <h2>Implementation Details</h2>
      <p>
        The Matrix Product State representation, including canonicalization sweeps, is implemented from scratch using NumPy. You can explore the full implementation or experiment with it in Jupyter:
      </p>
      <ul>
        <li>View the complete implementation in <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/mps.py" target="_blank" rel="noopener noreferrer">mps.py on GitHub</a>.</li>
        <li>Experiment with building and canonicalizing states in the <a href="https://github.com/AyushDocs/tensornet/blob/main/notebooks/01-AyushDocs-MPSBasics.ipynb" target="_blank" rel="noopener noreferrer">MPS Basics Notebook</a>.</li>
      </ul>

      <h2>Computing expectation values</h2>
      <p>
        The expectation value <span className="math">&lang;&psi;|O|&psi;&rang;</span> is computed by contracting the tensor network from left to right, combining the bra (conjugated MPS), operator (MPO), and ket (MPS) site-by-site.
      </p>
      <p>
        To see how this site-by-site tensor contraction is implemented, refer to the <code>expect_mpo</code> method in <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/mps.py" target="_blank" rel="noopener noreferrer">mps.py on GitHub</a>.
      </p>
    </>
  )
}
