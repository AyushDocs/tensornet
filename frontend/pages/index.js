export default function Home() {
  return (
    <>
      <h1>Tensor Networks from Scratch</h1>
      <p>
        Simulating quantum systems is hard. A 50-qubit quantum state requires <span className="math">2&zwj;&sup5;&zwj;&sup0;</span> complex
        amplitudes — more numbers than atoms in a human body. This is the <strong>exponential wall</strong> of quantum
        simulation.
      </p>

      <div className="highlight">
        <strong>Tensor networks</strong> solve this by compressing quantum states into networks of smaller tensors.
        Instead of storing 2&zwj;&supN; amplitudes, they exploit the fact that most quantum states have limited
        entanglement — they follow an <strong>area law</strong> rather than a volume law.
      </div>

      <h2>What we built</h2>
      <ul>
        <li><strong>Matrix Product States (MPS)</strong> — the simplest and most widely used tensor network. A 1D chain of tensors, each with physical and bond dimensions.</li>
        <li><strong>Density Matrix Renormalization Group (DMRG)</strong> — the algorithm that finds ground states using MPS. Sweeps across the chain, optimizing two sites at a time.</li>
        <li><strong>1D Ising model</strong> — our testbed. A chain of spins with nearest-neighbor interactions and a transverse field.</li>
        <li><strong>Entanglement entropy</strong> — the key diagnostic. We measure how entropy scales with bond dimension, revealing the area law.</li>
      </ul>

      <h2>Why this matters</h2>
      <p>
        Every major quantum computing lab — Google, IBM, academic groups — uses tensor networks.
        They serve as classical benchmarks for quantum hardware, as hybrid algorithm components,
        and as the primary tool for simulating strongly correlated quantum systems.
      </p>
      <p>
        This project implements the core algorithms from scratch in NumPy/SciPy, with zero dependencies
        on quantum computing frameworks. The code is educational: short, readable, and focused on the math.
      </p>

      <h2>Project structure</h2>
      <pre><code>src/tensornet/
  mps.py       # MPS class (canonicalization, overlap, expectation)
  ising.py     # 1D Ising model (MPO + exact matrix)
  dmrg.py      # Two-site DMRG algorithm
  exact.py     # Exact diagonalization
  utils.py     # Entanglement entropy, SVD truncation

notebooks/
  01-mps-basics.ipynb
  02-ising-dmrg.ipynb
  03-entanglement-entropy.ipynb
  04-validation.ipynb</code></pre>

      <h2>Navigation</h2>
      <ul>
        <li><a href="/mps">Matrix Product States</a> — what they are and how they work</li>
        <li><a href="/dmrg">DMRG Algorithm</a> — how the ground state search works</li>
        <li><a href="/results">Results</a> — entanglement entropy vs bond dimension plots</li>
        <li><a href="/code">Code</a> — walk through the implementation</li>
        <li><a href="/frontend">Frontend</a> — how this site is built</li>
      </ul>
    </>
  )
}
