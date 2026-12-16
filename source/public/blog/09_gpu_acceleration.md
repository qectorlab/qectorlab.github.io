# When a GPU helps a decoder

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [Release test results](https://doi.org/10.5281/zenodo.25176184) · [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013)

On the same Tesla T4, decoding a batch on the GPU beat one CPU thread at every point in a six-row comparison. Against eight CPU threads the GPU lost three of those comparisons. Both statements describe the same six batches.

The useful question is which CPU resources the job would actually have used. A process sharing a machine with seven other workers faces a different choice from a job that can reserve the whole host. We can work through that choice using the measurements in the release report. You can run the arithmetic on any machine with Python.

## Where the comparison starts and ends

Belief propagation exchanges estimates between checks and qubits. A batch of independent shots gives a GPU many similar calculations to perform at once. Before the device can start, the input must be available to it. If the caller expects a host array back, the output has to travel in the other direction too.

The published comparison starts with an array on the host and ends with an array on the host. It includes transfers over PCIe. The batch contains 10,000 shots. The CPU values come from the same host using either one or eight threads. The GPU values below use the double-precision r6 implementation of BP-OSD, which combines belief propagation with ordered-statistics decoding.

A measurement of the kernel alone would answer a different question. So would an application that keeps data on the device between several processing steps. Decide where your inputs originate and where the next consumer needs the result before drawing a comparison.

## Read the six rows twice

The values below are shots per second from [Table 32 of the release test report](https://doi.org/10.5281/zenodo.25176184), pages 45–46. The experiment forced the CUDA route on one Tesla T4 with an eight-vCPU host. Table 32 supersedes the earlier r5 results in Table 27. Each row identifies a code, a physical error percentage, the GPU rate, the one-thread rate and the eight-thread rate. The code prints dimensionless ratios calculated from those published values. It never calls a device.

```python
rows = [
    ("q70",   2, 63412, 26420, 99800),
    ("q70",   4, 29516,  6942, 25967),
    ("q102",  2, 39557, 20794, 73421),
    ("q102",  4, 16100,  3940, 14754),
    ("gross", 4, 15272,  4946, 17813),
    ("gross", 6, 12203,  1570,  5610),
]
for code, percent, gpu, one, eight in rows:
    print(code, percent, f"{gpu / one:.2f}", f"{gpu / eight:.2f}")
```

```text
q70 2 2.40 0.64
q70 4 4.25 1.14
q102 2 1.90 0.54
q102 4 4.09 1.09
gross 4 3.09 0.86
gross 6 7.77 2.18
```

A ratio above one favors the GPU. The report labels the last ratio 2.17. Dividing its printed rates, 12,203 by 5,610, gives 2.1752 to four decimal places, which rounds to 2.18 here. Look at the two q102 rows. The GPU processes fewer shots per second at the higher noise level. Yet its position relative to eight CPU threads improves. The CPU rate fell by a larger fraction. A rising speed ratio can coexist with a longer wait for the same number of shots.

The same pattern appears for the gross code. At 4 percent the eight-thread CPU finishes first. At 6 percent the GPU processes a little over twice as many shots per second. These are two sampled points. They do not locate a precise crossover or show what happens between them.

## Combine work by adding its cost

Imagine a queue containing one batch of each kind. The batches must run in sequence on one chosen backend. Taking the average of the six speed ratios would give each ratio equal weight. The slow batches occupy more of the queue's time and should have more influence.

For a batch of N shots processed at R shots per second, the processing time is N divided by R. Sum those quantities separately for each backend and divide the totals. This uses the published rates as an illustrative planning model. Continue with the same list.

```python
def relative_speed(queue):
    cpu_cost = sum(10000 / row[4] for row in queue)
    gpu_cost = sum(10000 / row[2] for row in queue)
    return cpu_cost / gpu_cost

print("one of each", round(relative_speed(rows), 2))
print("first five", round(relative_speed(rows[:-1]), 2))
print("last two", round(relative_speed(rows[-2:]), 2))
```

```text
one of each 1.28
first five 0.92
last two 1.59
```

Removing the last row changes the conclusion for the combined queue. The gross-code batch at 6 percent takes a large share of the modeled CPU work. A workload dominated by another code needs its own mixture. If the number of batches differs, multiply each term by its batch count.

## Verify the answers before timing them

Table 31 reports 4,743 shots where only one of the CPU and the earlier GPU implementation failed. Changing the precision, evaluation order and numerical functions brought the reported disagreement count to zero across 3.4 million shots. That change carried a cost. The r6 kernel took 2.4 to 4.3 times as long as the earlier kernel in the reported comparison.

The [numerical parity article](/blog/23CudaF64GpuParity/) explains why two implementations of the same equations can separate. For an application test, save identical input rows, compare the outputs under the required scoring rule and record any refusals. Comparing only the two aggregate failure rates can conceal changes in individual predictions.

## Plan a measurement on a different machine

Start with a CPU baseline using the [actual thread count](/blog/34BatchThreads/). Record the batch size and whether construction is included. Measure the first call separately if loading a runtime or compiling a kernel matters to your application. Then measure repeated calls with the same model. Include the time needed to accumulate a batch when feedback must arrive before a deadline.

The GPU classes need the Linux wheel and the `gpu` capability. A successful import alone says little about whether the runtime can use the required device. Keep failures visible and identify the backend that actually produced each result.

Keep the host-to-host boundary fixed when repeating the comparison. If an application queues several batches asynchronously, wait for their outputs before stopping the measurement. Counting submissions alone can make a growing queue look like completed work. Record the number of completed rows alongside any elapsed time.

## Limits

The only device represented here is the release team's Tesla T4. No GPU experiment was run for this article. The queue calculation assumes sequential execution, unchanged rates and no additional setup between jobs. It says nothing about another GPU, a smaller batch, concurrent jobs or single-shot latency. No outside reproduction is claimed.

## References

- [Release test results](https://doi.org/10.5281/zenodo.25176184)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
