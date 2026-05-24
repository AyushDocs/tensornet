import numpy as np
from typing import List, Tuple


def entanglement_entropy(singular_values: np.ndarray, eps: float = 1e-15) -> float:
    prob = singular_values ** 2
    prob = prob / (prob.sum() + eps)
    prob = prob[prob > eps]
    entropy = -np.sum(prob * np.log2(prob))
    return entropy


def schmidt_coeffs(mps, bond: int) -> np.ndarray:
    """Schmidt coefficients (singular values) at bond between sites bond-1 and bond."""
    mixed = mps.mixed_canonical(bond)
    A = mixed.tensors[bond]
    _, S, _ = np.linalg.svd(A.reshape(A.shape[0], -1), full_matrices=False)
    return S


def truncate_svd(M: np.ndarray, max_bond: int, eps: float = 1e-14) -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    U, S, Vt = np.linalg.svd(M, full_matrices=False)
    if eps > 0:
        keep = S > eps
        U = U[:, keep]
        S = S[keep]
        Vt = Vt[keep, :]
    if len(S) > max_bond:
        U = U[:, :max_bond]
        S = S[:max_bond]
        Vt = Vt[:max_bond, :]
    return U, S, Vt
