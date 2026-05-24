import numpy as np
from typing import List


class IsingHamiltonian:
    def __init__(self, N: int, J: float = 1.0, h: float = 0.5):
        self.N = N
        self.J = J
        self.h = h

        self.sx = np.array([[0.0, 1.0], [1.0, 0.0]], dtype=complex)
        self.sy = np.array([[0.0, -1.0j], [1.0j, 0.0]], dtype=complex)
        self.sz = np.array([[1.0, 0.0], [0.0, -1.0]], dtype=complex)
        self.id = np.eye(2, dtype=complex)

    def mpo_tensors(self) -> List[np.ndarray]:
        N = self.N
        J = self.J
        h = self.h
        d = 2
        W = []
        zero = np.zeros((d, d), dtype=complex)

        for i in range(N):
            if i == 0:
                tensor = np.zeros((1, 3, d, d), dtype=complex)
                tensor[0, 0] = -h * self.sx
                tensor[0, 1] = -J * self.sz
                tensor[0, 2] = self.id
            elif i == N - 1:
                tensor = np.zeros((3, 1, d, d), dtype=complex)
                tensor[0, 0] = self.id
                tensor[1, 0] = self.sz
                tensor[2, 0] = -h * self.sx
            else:
                tensor = np.zeros((3, 3, d, d), dtype=complex)
                tensor[0, 0] = self.id
                tensor[1, 0] = self.sz
                tensor[2, 0] = -h * self.sx
                tensor[2, 1] = -J * self.sz
                tensor[2, 2] = self.id
            W.append(tensor)
        return W

    def full_matrix(self) -> np.ndarray:
        d = 2
        N = self.N
        dim = d ** N
        H = np.zeros((dim, dim), dtype=complex)

        sx = self.sx
        sz = self.sz
        id2 = self.id

        for i in range(N):
            op_list = [id2] * N
            op_list[i] = sx
            H += -self.h * self._kron_list(op_list)

        for i in range(N - 1):
            op_list = [id2] * N
            op_list[i] = sz
            op_list[i + 1] = sz
            H += -self.J * self._kron_list(op_list)

        return H

    def _kron_list(self, ops: List[np.ndarray]) -> np.ndarray:
        result = ops[0]
        for op in ops[1:]:
            result = np.kron(result, op)
        return result
