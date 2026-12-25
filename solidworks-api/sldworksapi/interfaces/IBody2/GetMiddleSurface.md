---
type: method
interface: IBody2
member: GetMiddleSurface
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IBody2.GetMiddleSurface

Inserts a midsurface in a body.

## Signature

```csharp
System.Int32 GetMiddleSurface(System.Double PlacementPercentage, ref System.Object Face1List, ref System.Object Face2List, ref System.Object Thickness, ref System.Object MiddleSurfaceBody)
```

The help page gives `Face1List`, `Face2List`, `MiddleSurfaceBody` and `Thickness` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `PlacementPercentage` (System.Double): Position where to insert the midsurface in the body; value of 50 indicates to insert the surface in the middle
- `Face1List` (System.Object): Array of faces into which the midsurface will be or was inserted; you can provide an array of faces for this parameter and Face2List; if you do not, then the faces are determined internally
- `Face2List` (System.Object): Array of faces into which the midsurface will be or was inserted; you can provide an array of faces for this parameter and Face1List; if you do not, then the faces are determined internally
- `Thickness` (System.Object): Array containing minimum and maximum thickness of sheet metal for pairs of faces
- `MiddleSurfaceBody` (System.Object): Middle surface body

## Return Value

0 if no errors; -1 if errors

## Availability

SOLIDWORKS 2009 FCS, Revsion Number 17.0

## See Also

- `IBody2.IGetMiddleSurface`
