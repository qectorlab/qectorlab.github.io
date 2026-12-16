import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=5,
    rounds=5,
    after_clifford_depolarization=0.005,
)
dem = circuit.detector_error_model(decompose_errors=True)
dec = qm.DemDecoder.from_dem_str(
    str(dem), method="sparse_blossom", enable_correlations=True
)

shots = 2_000
sampler = circuit.compile_detector_sampler(seed=7)
dets, obs = sampler.sample(shots, separate_observables=True)
preds = dec.decode_batch_to_observables(dets.astype(np.uint8))
fails = int(np.count_nonzero(preds[:, 0] != obs[:, 0].astype(np.uint8)))
print(f"logical errors (correlated SparseBlossom): {fails} / {shots}")
