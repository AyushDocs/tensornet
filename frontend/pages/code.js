export default function CodePage() {
  return (
    <>
      <h1>Code Walkthrough</h1>
      <p>
        The implementation is in <code>src/tensornet/</code>. Each module is ~50-100 lines of
        clean NumPy code. Here's what each file does.
      </p>

      <h2>mps.py — MPS class</h2>
      <p>
        The core data structure: a list of 3-index NumPy arrays.
      </p>

      <pre><code>{`class MPS:
    def __init__(self, tensors):
        self.tensors = tensors  # list of (D_left, d, D_right) arrays

    @property
    def bond_dims(self):
        return [t.shape[0] for t in self.tensors] + [self.tensors[-1].shape[2]]`}</code></pre>

      <p>
        Building an MPS is as simple as creating a list of tensors with compatible bond dimensions.
        The <code>bond_dims</code> property returns <code>[1, D₁, D₂, ..., D{'{_{N-1}}'}, 1]</code>.
      </p>

      <pre><code>{`def overlap(self, other):
    """⟨ψ|ϕ⟩ — contract tensor network left to right."""
    D = np.array([[1.0 + 0.0j]])
    for i in range(self.N):
        temp = np.tensordot(D, self.tensors[i].conj(), axes=([0], [0]))
        D = np.tensordot(temp, other.tensors[i], axes=([0, 1], [0, 1]))
    return D[0, 0]`}</code></pre>

      <h2>ising.py — Ising Hamiltonian</h2>
      <p>
        The transverse-field Ising model <span className="math">H = -J &Sigma; Z&zwj;&zwj;iZ&zwj;&zwj;i+1 - h &Sigma; X&zwj;&zwj;i</span>.
      </p>

      <p>
        Represented as a <strong>Matrix Product Operator (MPO)</strong> — essentially an MPS where
        each tensor is a 2×2 operator matrix instead of a scalar.
      </p>

      <pre><code>{`class IsingHamiltonian:
    def __init__(self, N, J=1.0, h=0.5):
        self.sx = np.array([[0, 1], [1, 0]])
        self.sz = np.array([[1, 0], [0, -1]])
        self.id = np.eye(2)

    def mpo_tensors(self):
        # MPO bond dimension is 3 for the Ising model
        # Each entry is a 2×2 operator
        for i in range(N):
            if i == 0:      # left boundary: 1 × 3
                W[0, 0] = -h * sx   # X field
                W[0, 1] = -J * sz   # ZZ interaction
                W[0, 2] = I         # identity
            elif i == N-1:  # right boundary: 3 × 1
                ...
            else:           # bulk: 3 × 3
                ...
        return W`}</code></pre>

      <h2>dmrg.py — Two-site DMRG</h2>
      <p>
        The main algorithm. The key function is <code>ground_state(self, mpo, bond_dim)</code>:
      </p>

      <pre><code>{`def ground_state(self, initial_mps=None):
    # 1. Initialize with a random MPS (left-canonical + normalized)
    mps = initial_mps or random_mps(N, d, D)
    mps = mps.left_canonicalize().normalize()

    # 2. Build initial left and right environments
    El = [identity]
    for i in range(N):
        El[i+1] = update_left_env(El[i], A[i], W[i])

    Er = [None] * (N+1); Er[N] = identity
    for i in range(N-1, -1, -1):
        Er[i] = update_right_env(Er[i+1], A[i], W[i])

    # 3. Sweep until convergence
    for sweep in range(max_sweeps):
        mps, El = sweep_left_right(mps, El, Er)
        mps, Er = sweep_right_left(mps, El, Er)
        energy = mps.expect_mpo(mpo)

        if abs(energy - prev_energy) < tol:
            break
        prev_energy = energy`}</code></pre>

      <p>
        The <code>_sweep_left_right</code> function optimizes each pair of adjacent sites:
      </p>

      <pre><code>{`def _sweep_left_right(self, mps, El, Er):
    for i in range(N - 1):
        # Build effective Hamiltonian
        H_eff = contract(El[i], W[i], W[i+1], Er[i+2])

        # Form two-site wavefunction
        θ = contract(A[i], A[i+1])  # (D_L, d, d, D_R)

        # Solve local eigenvalue problem
        eigvals, eigvecs = np.linalg.eigh(H_eff)
        θ = eigvecs[:, 0].reshape(D_L, d, d, D_R)

        # SVD truncation
        U, S, Vt = np.linalg.svd(θ.reshape(D_L*d, d*D_R))
        k = min(bond_dim, len(S))

        # Update tensors
        A[i]   = U[:,:k].reshape(D_L, d, k)        # left-canonical
        A[i+1] = (Vt[:k] * S[:k,None]).reshape(k, d, D_R)

        # Update left environment for next site
        El[i+1] = update_left_env(El[i], A[i], W[i])`}</code></pre>

      <h2>utils.py — Entanglement entropy</h2>

      <pre><code>{`def schmidt_coeffs(mps, bond):
    """Singular values (Schmidt coefficients) at a given bond."""
    mixed = mps.mixed_canonical(bond)  # center at 'bond'
    A = mixed.tensors[bond]
    _, S, _ = np.linalg.svd(A.reshape(A.shape[0], -1))
    return S

def entanglement_entropy(singular_values):
    """S = -Σ λ² log₂(λ²)"""
    p = singular_values ** 2
    p = p / p.sum()
    return -np.sum(p * np.log2(p + 1e-15))`}</code></pre>

      <h2>How to run it</h2>
      <p>From the project directory:</p>
      <pre><code>{`pip install numpy scipy matplotlib jupyter
jupyter notebook notebooks/`}</code></pre>

      <p>
        Run the notebooks in order:
      </p>
      <ol>
        <li><strong>01-mps-basics</strong> — create MPS, canonicalize, compute overlaps</li>
        <li><strong>02-ising-dmrg</strong> — find the Ising model ground state with DMRG</li>
        <li><strong>03-entanglement-entropy</strong> — the key result: entropy vs bond dimension</li>
        <li><strong>04-validation</strong> — compare DMRG against exact diagonalization</li>
      </ol>
    </>
  )
}
