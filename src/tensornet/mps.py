import numpy as np
from typing import List


class MPS:
    def __init__(self, tensors: List[np.ndarray]):
        self.tensors = [t.copy() for t in tensors]

    @property
    def N(self) -> int:
        return len(self.tensors)

    @property
    def bond_dims(self) -> List[int]:
        dims = [1]
        for t in self.tensors:
            dims.append(t.shape[2])
        return dims

    @classmethod
    def random(cls, N: int, phys_dim: int, bond_dim: int) -> 'MPS':
        bonds = [1]
        for i in range(1, N):
            max_possible = min(phys_dim ** i, phys_dim ** (N - i))
            bonds.append(min(bond_dim, max_possible))
        bonds.append(1)
        tensors = []
        for i in range(N):
            t = np.random.randn(bonds[i], phys_dim, bonds[i + 1]) + 1j * np.random.randn(bonds[i], phys_dim, bonds[i + 1])
            tensors.append(t.astype(complex))
        return cls(tensors)

    @classmethod
    def product_state(cls, states: List[int]) -> 'MPS':
        tensors = []
        for s in states:
            t = np.zeros((1, 2, 1))
            t[0, s, 0] = 1.0
            tensors.append(t)
        return cls(tensors)

    def copy(self) -> 'MPS':
        return MPS([t.copy() for t in self.tensors])

    def left_canonicalize(self) -> 'MPS':
        tensors = [t.copy() for t in self.tensors]
        for i in range(self.N - 1):
            D_left, d, D_right = tensors[i].shape
            M = tensors[i].reshape(D_left * d, D_right)
            Q, R = np.linalg.qr(M)
            k = Q.shape[1]
            tensors[i] = Q.reshape(D_left, d, k)
            tensors[i + 1] = np.tensordot(R, tensors[i + 1], axes=([1], [0]))
        return MPS(tensors)

    def right_canonicalize(self) -> 'MPS':
        tensors = [t.copy() for t in self.tensors]
        for i in range(self.N - 1, 0, -1):
            D_left, d, D_right = tensors[i].shape
            M = tensors[i].reshape(D_left, d * D_right)
            Q, R = np.linalg.qr(M.T)
            k = Q.shape[1]
            tensors[i] = Q.T.reshape(k, d, D_right)
            R_abs = R.T
            tensors[i - 1] = np.tensordot(tensors[i - 1], R_abs, axes=([2], [0]))
        return MPS(tensors)

    def normalize(self) -> 'MPS':
        norm = self.norm()
        if norm > 0:
            self.tensors[-1] = self.tensors[-1] / norm
        return self

    def norm(self) -> float:
        return np.sqrt(np.abs(self.overlap(self)))

    def overlap(self, other: 'MPS') -> complex:
        D = np.array([[1.0 + 0.0j]])
        for i in range(self.N):
            temp = np.tensordot(D, self.tensors[i].conj(), axes=([0], [0]))
            D = np.tensordot(temp, other.tensors[i], axes=([0, 1], [0, 1]))
        return D[0, 0]

    def expect_mpo(self, mpo: List[np.ndarray]) -> complex:
        D = np.array([[[1.0 + 0.0j]]])
        for i in range(self.N):
            Ac = self.tensors[i].conj()
            A = self.tensors[i]
            W = mpo[i]
            t = np.tensordot(D, Ac, axes=([0], [0]))
            t = np.tensordot(t, W, axes=([0, 2], [0, 2]))
            D = np.tensordot(t, A, axes=([0, 3], [0, 1]))
        return D[0, 0, 0]

    def expectation(self, ops: List[np.ndarray]) -> float:
        mpo = [op.reshape(1, 1, op.shape[0], op.shape[1]) for op in ops]
        return np.real(self.expect_mpo(mpo))

    def mixed_canonical(self, center: int) -> 'MPS':
        tensors = [t.copy() for t in self.tensors]
        for i in range(center):
            Dl, d, Dr = tensors[i].shape
            Q, R = np.linalg.qr(tensors[i].reshape(Dl * d, Dr))
            k = Q.shape[1]
            tensors[i] = Q.reshape(Dl, d, k)
            tensors[i + 1] = np.tensordot(R, tensors[i + 1], axes=([1], [0]))
        for i in range(self.N - 1, center, -1):
            Dl, d, Dr = tensors[i].shape
            Q, R = np.linalg.qr(tensors[i].reshape(Dl, d * Dr).T)
            k = Q.shape[1]
            tensors[i] = Q.T.reshape(k, d, Dr)
            tensors[i - 1] = np.tensordot(tensors[i - 1], R.T, axes=([2], [0]))
        return MPS(tensors)
