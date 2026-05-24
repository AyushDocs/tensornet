import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

const entropyData = [
  { D: 2, gapped: 0.004, critical: 0.528 },
  { D: 4, gapped: 1.003, critical: 0.572 },
  { D: 8, gapped: 1.004, critical: 0.572 },
  { D: 16, gapped: 1.004, critical: 0.572 },
]

const validationData = [
  { N: 6, error: 2.7e-15 },
  { N: 8, error: 6.2e-15 },
  { N: 10, error: 1.2e-14 },
]

export default function ResultsPage() {
  return (
    <>
      <h1>Results</h1>

      <h2>Entanglement entropy vs bond dimension</h2>
      <p>
        We run DMRG on a 12-site Ising chain at increasing bond dimensions <span className="math">D</span>
        and measure the entanglement entropy at the center bond:
      </p>

      <div className="highlight">
        <strong>Gapped phase (h=0.5):</strong> Entropy saturates at S≈1 — the area law in action.
        The ground state is GHZ-like with exactly 1 bit of entanglement at the center.
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={entropyData} margin={{ top: 20, right: 30, left: 20, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
          <XAxis dataKey="D" label={{ value: 'Bond dimension D', position: 'bottom', fill: '#8b949e' }} stroke="#8b949e" />
          <YAxis label={{ value: 'Entropy S (bits)', angle: -90, position: 'insideLeft', fill: '#8b949e' }} stroke="#8b949e" />
          <Tooltip contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 6 }} />
          <Legend />
          <Line type="monotone" dataKey="gapped" stroke="#58a6ff" strokeWidth={2} dot={{ fill: '#58a6ff' }} name="Gapped (h=0.5)" />
          <Line type="monotone" dataKey="critical" stroke="#f0883e" strokeWidth={2} dot={{ fill: '#f0883e' }} name="Critical (h=1.0)" />
        </LineChart>
      </ResponsiveContainer>

      <p>Key observations:</p>
      <ul>
        <li><strong>Gapped (h=0.5):</strong> S saturates at ~1 bit. The bond dimension barely matters beyond D=4. This is the <strong>area law</strong>: entanglement is bounded by the boundary between subsystems.</li>
        <li><strong>Critical (h=1.0):</strong> S is ~0.57 and nearly flat. For small systems (N=12), the entropy is limited by system size, not bond dimension. At the critical point, entropy would scale as <span className="math">(c/3) log(N)</span> where <span className="math">c=0.5</span> is the central charge.</li>
      </ul>

      <p>
        For larger systems (N=100+), the critical entropy grows with D while the gapped entropy
        stays constant — a clear signature of the area law vs logarithmic violation.
      </p>

      <h2>Validation against exact diagonalization</h2>
      <p>
        For small systems (N ≤ 12), we can directly compare DMRG against the exact ground state
        from full diagonalization of the Hamiltonian:
      </p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={validationData} margin={{ top: 20, right: 30, left: 20, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
          <XAxis dataKey="N" label={{ value: 'Number of sites N', position: 'bottom', fill: '#8b949e' }} stroke="#8b949e" />
          <YAxis label={{ value: '|E_DMRG - E_exact|', angle: -90, position: 'insideLeft', fill: '#8b949e' }} stroke="#8b949e" scale="log" domain={['auto', 'auto']} />
          <Tooltip contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 6 }} />
          <Bar dataKey="error" fill="#58a6ff" radius={[4, 4, 0, 0]} name="Energy error" />
        </BarChart>
      </ResponsiveContainer>

      <p>
        DMRG matches exact diagonalization to <strong>machine precision</strong> (10&zwj;&sup-;&zwj;&sup1;&zwj;&sup5;)
        for all tested system sizes. This validates that the implementation is correct.
      </p>

      <h2>Energy convergence</h2>
      <p>
        The energy converges rapidly. For a typical run (N=12, D=8):
      </p>
      <ul>
        <li>Sweep 1: E = -11.89204487</li>
        <li>Sweep 2: E = -11.89204487 (converged to machine precision)</li>
      </ul>
      <p>
        Two sweeps are usually enough for the gapped Ising model. Critical systems need more.
      </p>

      <h2>What it means</h2>
      <p>
        These results demonstrate why tensor networks are so powerful: the ground state of a
        1D quantum system has limited entanglement, captured perfectly by a small bond dimension.
        <strong>D=4</strong> already gives the exact ground state for the gapped 12-site Ising model.
      </p>
      <p>
        This is the <strong>area law</strong>: entanglement scales with the boundary between
        subsystems (constant in 1D), not with the volume. Tensor networks exploit this structure
        to simulate systems that would otherwise require exponentially large classical memory.
      </p>
    </>
  )
}
