---
type: interface
interface: ISimulation
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# ISimulation

This interface is:
- obsolete and has not been superseded.
- nonfunctional in SOLIDWORKS 2008 and later.

Use the interfaces related to motion studies introduced in SOLIDWORKS 2008 to access animation and simulation.

## Remarks

Do not confuse Physical Simulation with animation. The SOLIDWORKS Design software computes a Physical Simulation, which generates a number of steps (and transforms) and elapsed time for those steps. The SOLIDWORKS Design software then displays the computed Physical Simulation using animation. To create the display, the animation process takes the Physical Simulation steps and does a linear interpolation of those steps for the elapsed time. The elapsed time and frames of Physical Simulation will most likely be different than the elapsed time and frames of an animation.
