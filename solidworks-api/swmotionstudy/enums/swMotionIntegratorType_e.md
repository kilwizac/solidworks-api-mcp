---
type: enum
name: swMotionIntegratorType_e
docset: swmotionstudy
member_count: 3
categories: [constants]
---

# swMotionIntegratorType_e

Integration methods for solving numerically stiff systems.

## Values

| Member | Value | Description |
|---|---|---|
| `swMotionIntegrator_GSTIFF` | 1 | Default integration method for fast and accurate computation of displacements; variable order and step size; coefficients are calculated assuming a constant step size |
| `swMotionIntegrator_SI2_GSTIFF` | 3 | Stabilized Index-2 integration method that provides better error control over the velocity and acceleration terms in equations of motion; provided motion is sufficiently smooth, velocity and acceleration results are more accurate than those computed with GSTIFF or WSTIFF; significantly slower |
| `swMotionIntegrator_WSTIFF` | 2 | Variable order and step size integration method; coefficients are calculated as a function of the step size; handles sudden step size changes as a result of discontinuities or abrupt events without error or loss of accuracy |
