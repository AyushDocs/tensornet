export default function MPSPage() {
  return (
    <>
      <h1>Matrix Product States</h1>

      <h2>The problem</h2>
      <p>
        A quantum state of <span className="math">N</span> spin-&frac12; particles needs <span className="math">2&zwj;&supN;</span>
        amplitudes. For <span className="math">N=50</span>, that's about 10&zwj;&sup1;&zwj;&sup5; numbers —
        impossible to store on any classical computer.
      </p>

      <p>
        But most physically relevant states (ground states of local Hamiltonians) don't explore the full Hilbert space.
        They live in a small corner defined by the <strong>area law of entanglement</strong>. Tensor networks
        exploit this compression.
      </p>

      <h2>The MPS representation</h2>
      <p>
        Instead of a single vector of size <span className="math">2&zwj;&supN;</span>, an MPS stores <span className="math">N</span>
        tensors, each of size at most <span className="math">D &times; 2 &times; D</span>:
      </p>

      <pre><code>{`|ψ⟩ = Σ A₁[σ₁] A₂[σ₂] ... Aₙ[σₙ] |σ₁σ₂...σₙ⟩`}</code></pre>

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

      <pre><code>{`Site:   0      1      2      3     ...   N-1
        ●──────●──────●──────●─── ... ──●
Bond: 1    D₁     D₂     D₃     D₄   ...   1`}</code></pre>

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
        <li><strong>Left-canonical form:</strong> Each tensor satisfies <span className="math">&Sigma;&zwj;&sigma; A&#x207D;&zwj;&sigma;&#x207E;† A&#x207D;&zwj;&sigma;&#x207E; = I</span>. Achieved by sweeping left→right with QR decomposition.</li>
        <li><strong>Right-canonical form:</strong> Each tensor satisfies <span className="math">&Sigma;&zwj;&sigma; A&#x207D;&zwj;&sigma;&#x207E; A&#x207D;&zwj;&sigma;&#x207E;† = I</span>. Achieved by sweeping right→left with QR decomposition.</li>
      </ul>

      <p>
        Canonical forms are crucial for DMRG: they make the environment calculations simple and stable.
      </p>

      <h2>Code</h2>
      <pre><code>{`class MPS:
    def __init__(self, tensors):
        self.tensors = tensors  # list of (D_left, d, D_right) arrays

    def left_canonicalize(self):
        for i in range(N - 1):
            Q, R = np.linalg.qr(A[i].reshape(D_left*d, D_right))
            A[i] = Q.reshape(D_left, d, k)       # left-canonical
            A[i+1] = R @ A[i+1]                   # absorb R → next site

    def right_canonicalize(self):
        for i in range(N-1, 0, -1):
            Q, R = np.linalg.qr(A[i].reshape(D_left, d*D_right).T)
            A[i] = Q.T.reshape(k, d, D_right)    # right-canonical
            A[i-1] @= R.T                        # absorb → previous site`}</code></pre>

      <h2>Computing expectation values</h2>
      <p>
        The expectation <span className="math">&lang;&psi;|O|&psi;&rang;</span> is computed by
        contracting the tensor network from left to right. The bra (conjugated MPS), operator,
        and ket (MPS) are contracted site by site.
      </p>

      <pre><code>{`def expect_mpo(self, mpo):
    D = [[[1.0]]]  # (1, 1, 1) identity tensor
    for A, W in zip(self.tensors, mpo):
        D = contract(D, A.conj())    # add bra
        D = contract(D, W)           # add MPO
        D = contract(D, A)           # add ket
    return D[0,0,0]`}</code></pre>
    </>
  )
}
