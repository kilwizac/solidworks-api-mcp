---
type: method
interface: IModelDoc2
member: GridOptions
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GridOptions

Obsolete. Superseded by ISketchManager::SetGridOptions.

## Signature

```csharp
void GridOptions(System.Boolean DispGrid, System.Double GridSpacing, System.Boolean Snap, System.Boolean DotStyle, System.Int16 NMajor, System.Int16 NMinor, System.Boolean Align2edge, System.Boolean AngleSnap, System.Double AngleUnit, System.Boolean MinorAuto)
```

## Parameters

- `DispGrid` (System.Boolean): True to display the grid, false to not
- `GridSpacing` (System.Double): Snap distance
- `Snap` (System.Boolean): True to snap to grid, false to not
- `DotStyle` (System.Boolean): True for dotted grids, false for not
- `NMajor` (System.Int16): Number of minors in major
- `NMinor` (System.Int16): Number of snaps in minor
- `Align2edge` (System.Boolean): True if to align to an edge, false to not
- `AngleSnap` (System.Boolean): True to snap to angle, false to not
- `AngleUnit` (System.Double): Value of angle to which to snap
- `MinorAuto` (System.Boolean): True if the minor grids are to be set automatically, false if not

## Remarks

The Align2edge argument aligns the grid with the currently selected edge. If Align2edge is set to True, then you must have selected an edge.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetGridSettings`
- `IModelDoc2.ToolsGrid`
