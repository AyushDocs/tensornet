export default function DMRGPage() {
  return (
    <>
      <h1>DMRG Algorithm</h1>

      <p>
        The <strong>Density Matrix Renormalization Group (DMRG)</strong> is the leading algorithm
        for finding ground states of 1D quantum systems using MPS. It's a variational algorithm:
        it iteratively improves the MPS to minimize <span className="math">&lang;&psi;|H|&psi;&rang;</span>.
      </p>

      <h2>The big idea</h2>
      <p>
        Instead of optimizing all <span className="math">N</span> sites at once (which is as hard as
        the original problem), DMRG optimizes <strong>two sites at a time</strong> while keeping the
        rest fixed. This is called the <strong>two-site DMRG</strong>.
      </p>

      <div className="highlight">
        <strong>Analogy:</strong> Like fitting a long snake into a box. Instead of moving the whole
        snake at once, you wiggle one segment at a time while keeping the rest still, then move to the
        next segment. After many passes (sweeps), the snake settles into the box.
      </div>

      <h2>The sweep</h2>
      <p>
        A full DMRG iteration consists of two half-sweeps:
      </p>

      <ul>
        <li><strong>Left → Right:</strong> Start at sites (0,1), optimize, move to (1,2), optimize, ... up to (N-2, N-1)</li>
        <li><strong>Right → Left:</strong> Start at (N-2, N-1), optimize, move left to (N-3, N-2), ... back to (0,1)</li>
      </ul>

      <p>
        This is one complete <strong>sweep</strong>. Usually 2-10 sweeps are enough for convergence.
      </p>

      <h2>Step by step</h2>

      <h3>1. Build the environment</h3>
      <p>
        Before optimizing sites (i, i+1), we contract everything to the left of site i and everything
        to the right of site i+1. These are called the <strong>left environment</strong> and
        <strong>right environment</strong>.
      </p>

      <pre style={{ background: 'none', border: 'none', padding: '12px 0', fontFamily: 'monospace', color: '#8b949e', overflowX: 'auto' }}>{`El[i] = contraction of sites 0..i-1 (bra, MPO, ket)
  shape: (D_bra_left, D_mpo_left, D_ket_left)

Er[i+2] = contraction of sites i+2..N-1 (bra, MPO, ket)
  shape: (D_bra_right, D_mpo_right, D_ket_right)`}</pre>

      <h3>2. Form the two-site wavefunction</h3>
      <div className="highlight" style={{ textAlign: 'center', fontSize: '1.1rem', fontFamily: 'Times New Roman, serif', color: '#79c0ff' }}>
        &theta; = A[i] &otimes; A[i+1] &nbsp; &nbsp; &mdash; &nbsp; &nbsp; shape: (D<sub>left</sub>, d, d, D<sub>right</sub>)
      </div>

      <h3>3. Build the effective Hamiltonian</h3>
      <p>
        The effective Hamiltonian <span className="math">H<sub>eff</sub></span> acts only on sites (i, i+1).
        It's built by contracting the environments with the MPO tensors at sites i and i+1.
      </p>

      <div className="highlight" style={{ textAlign: 'center', fontSize: '1.1rem', fontFamily: 'Times New Roman, serif', color: '#79c0ff' }}>
        H<sub>eff</sub> = E<sub>l</sub>[i] &otimes; W[i] &otimes; W[i+1] &otimes; E<sub>r</sub>[i+2]
      </div>

      <h3>4. Solve the eigenvalue problem</h3>
      <div className="highlight" style={{ textAlign: 'center', fontSize: '1.1rem', fontFamily: 'Times New Roman, serif', color: '#79c0ff' }}>
        H<sub>eff</sub> |&theta;&rang; = E |&theta;&rang;
      </div>
      <p>
        The ground state eigenvector gives the optimal two-site tensor &theta;.
      </p>

      <h3>5. SVD truncation</h3>
      <p>
        The singular value decomposition (SVD) of &theta; is performed to truncate the bond dimension to our budget <span className="math">D</span>. This step keeps only the largest <span className="math">D</span> singular values and discards the rest.
      </p>
      <p>
        For details on how the SVD truncation and tensor updates are implemented, see the sweeping logic in <a href="https://github.com/AyushDocs/tensornet/blob/main/src/tensornet/dmrg.py" target="_blank" rel="noopener noreferrer">dmrg.py on GitHub</a> and run the simulation in the <a href="https://github.com/AyushDocs/tensornet/blob/main/notebooks/02-AyushDocs-IsingDMRG.ipynb" target="_blank" rel="noopener noreferrer">Ising DMRG Notebook</a>.
      </p>

      <p>
        The SVD finds the optimal low-rank approximation. The discarded singular values correspond
        to the entanglement that doesn't fit in our bond dimension budget. The truncation error
        is the sum of discarded squared singular values.
      </p>

      <h2>Convergence</h2>
      <p>
        After each sweep, we compute the energy <span className="math">E = &lang;&psi;|H|&psi;&rang;</span>.
        The algorithm converges when the energy stops changing:
      </p>

      <div className="highlight" style={{ textAlign: 'center', fontSize: '1.1rem', fontFamily: 'Times New Roman, serif', color: '#79c0ff' }}>
        |E<sub>new</sub> - E<sub>old</sub>| &lt; tolerance
      </div>

      <p>
        Typical convergence: 2-6 sweeps for the 1D Ising model with bond dimension D=8-16.
      </p>

      <h2>Entanglement entropy</h2>
      <p>
        After convergence, the Schmidt coefficients <span className="math">&lambda;<sub>i</sub></span>
        (singular values at the center bond) give the entanglement entropy:
      </p>

      <div className="highlight" style={{ textAlign: 'center', fontSize: '1.1rem', fontFamily: 'Times New Roman, serif', color: '#79c0ff' }}>
        S = - &Sigma; &lambda;<sub>i</sub><sup>2</sup> log<sub>2</sub>(&lambda;<sub>i</sub><sup>2</sup>) &nbsp; &nbsp; &mdash; &nbsp; &nbsp; where &Sigma; &lambda;<sub>i</sub><sup>2</sup> = 1
      </div>

      <p>
        For a gapped system, <span className="math">S</span> saturates as <span className="math">D</span>
        increases (area law). For a critical system, <span className="math">S</span> grows logarithmically with
        <span className="math">D</span>.
      </p>
    </>
  )
}
