---
type: method
interface: ISketchManager
member: SetGridOptions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.SetGridOptions

Sets the options for the grid.

## Signature

```csharp
void SetGridOptions(System.Boolean Display, System.Double Spacing, System.Boolean Snap, System.Boolean DotStyle, System.Int16 NumMajor, System.Int16 NumMinor, System.Boolean AlignToEdge, System.Boolean AngleSnap, System.Double AngleUnit, System.Boolean MinorAuto)
```

## Parameters

- `Display` (System.Boolean): True to display the grid, false if not
- `Spacing` (System.Double): Snap distance
- `Snap` (System.Boolean): True to snap to grid, false to not
- `DotStyle` (System.Boolean): True for dotted grids, false if not
- `NumMajor` (System.Int16): Number of minors in major
- `NumMinor` (System.Int16): Number of snaps in minor
- `AlignToEdge` (System.Boolean): True if to align to an edge, false if not
- `AngleSnap` (System.Boolean): True to snap to angle, false to not
- `AngleUnit` (System.Double): Angle at which to snap
- `MinorAuto` (System.Boolean): True if the minor grids are to be set automatically, false if not

## Remarks

The AlignToEdge argument aligns the grid with the currently selected edge. If AlignToEdge is set to TRUE, then you must have selected an edge.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
