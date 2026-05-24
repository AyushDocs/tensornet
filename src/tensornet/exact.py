import numpy as np
from scipy.linalg import eigh


def exact_ground_state(H: np.ndarray) -> tuple:
    eigvals, eigvecs = eigh(H)
    return eigvals[0], eigvecs[:, 0]
