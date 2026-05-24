import numpy as np
from typing import List, Optional, Tuple

from .mps import MPS


class DMRG:
    def __init__(self, mpo: List[np.ndarray], bond_dim: int, max_sweeps: int = 20, tol: float = 1e-10):
        self.mpo = mpo
        self.N = len(mpo)
        self.bond_dim = bond_dim
        self.max_sweeps = max_sweeps
        self.tol = tol
        self.energies = []

    def ground_state(self, initial_mps: Optional[MPS] = None) -> Tuple[MPS, float]:
        N = self.N
        D = self.bond_dim
        d = self.mpo[0].shape[-1]

        if initial_mps is None:
            tensors = []
            for i in range(N):
                Dl = 1 if i == 0 else D
                Dr = 1 if i == N - 1 else D
                t = np.random.randn(Dl, d, Dr) + 0.01j * np.random.randn(Dl, d, Dr)
                tensors.append(t.astype(complex))
            mps = MPS(tensors)
        else:
            mps = initial_mps.copy()

        mps = mps.left_canonicalize()
        mps.normalize()

        El = [None] * (N + 1)
        Er = [None] * (N + 1)
        El[0] = np.array([[[1.0 + 0.0j]]])
        Er[N] = np.array([[[1.0 + 0.0j]]])

        for i in range(N):
            El[i + 1] = self._update_left_env(El[i], mps.tensors[i], self.mpo[i])
        for i in range(N - 1, -1, -1):
            Er[i] = self._update_right_env(Er[i + 1], mps.tensors[i], self.mpo[i])

        energy_old = float('inf')
        for sweep in range(self.max_sweeps):
            mps, El = self._sweep_left_right(mps, El, Er)
            mps, Er = self._sweep_right_left(mps, El, Er)

            energy = float(np.real(mps.expect_mpo(self.mpo)))
            self.energies.append(energy)

            if abs(energy - energy_old) < self.tol:
                break
            energy_old = energy

        return mps, energy

    def _sweep_left_right(self, mps: MPS, El: List, Er: List) -> Tuple[MPS, List]:
        tensors = mps.tensors

        for i in range(self.N - 1):
            A_i = tensors[i]
            A_j = tensors[i + 1]
            W_i = self.mpo[i]
            W_j = self.mpo[i + 1]
            El_i = El[i]
            Er_j = Er[i + 2]

            Dl, d, Dm = A_i.shape
            Dml, _, Dr = A_j.shape

            theta = np.tensordot(A_i, A_j, axes=([2], [0]))
            theta_vec = theta.reshape(Dl * d * d * Dr)

            H_eff = self._build_effective_hamiltonian(El_i, Er_j, W_i, W_j)

            eigvals, eigvecs = np.linalg.eigh(H_eff)
            theta_vec = eigvecs[:, 0]
            theta = theta_vec.reshape(Dl, d, d, Dr)

            theta_matrix = theta.reshape(Dl * d, d * Dr)
            U, S, Vt = np.linalg.svd(theta_matrix, full_matrices=False)

            k = min(self.bond_dim, len(S))
            U = U[:, :k]
            S = S[:k]
            Vt = Vt[:k, :]

            tensors[i] = U.reshape(Dl, d, k)
            tensors[i + 1] = (Vt * S[:, np.newaxis]).reshape(k, d, Dr)

            El[i + 1] = self._update_left_env(El_i, tensors[i], W_i)

        return MPS(tensors), El

    def _sweep_right_left(self, mps: MPS, El: List, Er: List) -> Tuple[MPS, List]:
        tensors = mps.tensors

        for i in range(self.N - 2, -1, -1):
            A_i = tensors[i]
            A_j = tensors[i + 1]
            W_i = self.mpo[i]
            W_j = self.mpo[i + 1]
            El_i = El[i]
            Er_j = Er[i + 2]

            Dl, d, Dm = A_i.shape
            Dml, _, Dr = A_j.shape

            theta = np.tensordot(A_i, A_j, axes=([2], [0]))
            theta_vec = theta.reshape(Dl * d * d * Dr)

            H_eff = self._build_effective_hamiltonian(El_i, Er_j, W_i, W_j)

            eigvals, eigvecs = np.linalg.eigh(H_eff)
            theta_vec = eigvecs[:, 0]
            theta = theta_vec.reshape(Dl, d, d, Dr)

            theta_matrix = theta.reshape(Dl * d, d * Dr)
            U, S, Vt = np.linalg.svd(theta_matrix, full_matrices=False)

            k = min(self.bond_dim, len(S))
            U = U[:, :k]
            S = S[:k]
            Vt = Vt[:k, :]

            tensors[i] = (U * S[np.newaxis, :]).reshape(Dl, d, k)
            tensors[i + 1] = Vt.reshape(k, d, Dr)

            Er[i + 1] = self._update_right_env(Er_j, tensors[i + 1], W_j)

        return MPS(tensors), Er

    def _build_effective_hamiltonian(self, El: np.ndarray, Er: np.ndarray,
                                     Wi: np.ndarray, Wj: np.ndarray) -> np.ndarray:
        Dl, mpo_l, _ = El.shape
        Dr, mpo_r, _ = Er.shape
        d = Wi.shape[-1]

        t1 = np.tensordot(El, Wi, axes=([1], [0]))
        t1 = np.tensordot(t1, Wj, axes=([2], [0]))
        t1 = np.tensordot(t1, Er, axes=([4], [1]))
        t1 = t1.transpose(0, 2, 4, 6, 1, 3, 5, 7)
        H = t1.reshape(Dl * d * d * Dr, Dl * d * d * Dr)
        H = (H + H.conj().T) / 2
        return H

    def _update_left_env(self, El: np.ndarray, A: np.ndarray, W: np.ndarray) -> np.ndarray:
        Ac = A.conj()
        t = np.tensordot(El, Ac, axes=([0], [0]))
        t = np.tensordot(t, W, axes=([0, 2], [0, 2]))
        return np.tensordot(t, A, axes=([0, 3], [0, 1]))

    def _update_right_env(self, Er: np.ndarray, A: np.ndarray, W: np.ndarray) -> np.ndarray:
        Ac = A.conj()
        t = np.tensordot(Er, Ac, axes=([0], [2]))
        t = np.tensordot(t, W, axes=([0, 3], [1, 2]))
        return np.tensordot(t, A, axes=([0, 3], [2, 1]))
