const n=`import sinter
import stim
from qector_mega.sinter_plugin import qector_decoders


def main():
    tasks = [
        sinter.Task(
            circuit=stim.Circuit.generated(
                "surface_code:rotated_memory_z",
                distance=d,
                rounds=d,
                after_clifford_depolarization=p,
            ),
            json_metadata={"d": d, "p": p},
        )
        for d in (3, 5)
        for p in (0.002, 0.004)
    ]

    stats = sinter.collect(
        num_workers=2,
        tasks=tasks,
        decoders=["qector_sparse"],
        custom_decoders=qector_decoders(),
        max_shots=2_000,
        max_errors=50,
    )
    by_point = lambda s: (s.json_metadata["d"], s.json_metadata["p"])
    for s in sorted(stats, key=by_point):
        print(s.json_metadata, s.errors, "/", s.shots)


if __name__ == "__main__":
    main()
`;export{n as s};
