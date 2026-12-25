---
type: method
interface: IBody2
member: ICreateBlendSurface
returns: Surface
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ICreateBlendSurface

Creates a constant radius rolling-ball blend surface (also known as a pipe surface) between two side surfaces.

## Signature

```csharp
Surface ICreateBlendSurface(Surface Surface1, System.Double Range1, Surface Surface2, System.Double Range2, ref System.Double StartVec, ref System.Double EndVec, System.Int32 HaveHelpVec, ref System.Double HelpVec, System.Int32 HaveHelpBox, ref System.Double HelpBox)
```

## Parameters

- `Surface1` (Surface): First side surface
- `Range1` (System.Double): Signed offset of Surface1
- `Surface2` (Surface): Second side surface
- `Range2` (System.Double): Signed offset of Surface2
- `StartVec` (System.Double): Array of 3 doubles representing a point close to the start of the blend spine
- `EndVec` (System.Double): Array of 3 doubles representing a point close to the end of the blend spine
- `HaveHelpVec` (System.Int32): Optional; True if help vector is provided
- `HelpVec` (System.Double): Array of 3 doubles representing the direction of the help vector
- `HaveHelpBox` (System.Int32): Optional; True if box is provided
- `HelpBox` (System.Double): Array of 6 doubles bounding the area of interest

## Return Value

Newly created surface

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.CreateBlendSurface`
