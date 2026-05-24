import sys
sys.path.insert(0, '../src')

import numpy as np
from tensornet import MPS, IsingHamiltonian, DMRG

N = 4
J = 1.0
h = 0.5

ising = IsingHamiltonian(N, J, h)

H_exact = ising.full_matrix()
eigvals = np.linalg.eigvalsh(H_exact)
E0_exact = eigvals[0]
print(f'Exact ground state energy (N={N}): {E0_exact:.10f}')

mpo = ising.mpo_tensors()
dmrg = DMRG(mpo, bond_dim=16, max_sweeps=20, tol=1e-12)
mps_gs, energy = dmrg.ground_state()

print(f'DMRG ground state energy (N={N}): {energy:.10f}')
print(f'Absolute error: {abs(energy - E0_exact):.2e}')
print(f'Converged in {len(dmrg.energies)} sweeps')
print(f'Energies: {dmrg.energies}')

# Test expectation value calculation
sz = np.array([[1.0, 0.0], [0.0, -1.0]], dtype=complex)
for i in range(N):
    ops = [sz if j == i else np.eye(2, dtype=complex) for j in range(N)]
    val = mps_gs.expectation(ops)
    print(f'<Z_{i}> = {val:.6f}')

