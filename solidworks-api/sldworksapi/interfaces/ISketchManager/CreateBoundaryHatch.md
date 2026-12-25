---
type: method
interface: ISketchManager
member: CreateBoundaryHatch
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.CreateBoundaryHatch

Creates area hatch/fill boundary hatches using closed sketch profiles.

## Signature

```csharp
System.Object CreateBoundaryHatch(System.Double Angle, System.Double Scale, System.Int32 Color, System.String Hatchname, System.String Layername)
```

## Parameters

- `Angle` (System.Double): Angle of the hatch if hatch is not solid
- `Scale` (System.Double): Scale factor for the hatch if hatch is not solid
- `Color` (System.Int32): COLORREF value describing the color used for this hatch
- `Hatchname` (System.String): Type or name of the hatch from the Sldwks.ptn file
- `Layername` (System.String): Layer name for the hatch if a drawing document

## Return Value

Array of sketch hatches

## Remarks

Before calling this method, select the closed sketch profile for the area hatch/fill boundary hatch.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchManager.CreateRegionHatch`
- `IModelDoc2.InsertHatchedFace`
