---
type: property
interface: IPlaneManipulator
member: Origin
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IPlaneManipulator.Origin

Gets or sets the origin of the plane.

## Signature

```csharp
MathPoint Origin {get; set;}
```

## Return Value

Origin

## Remarks

If a plane with a manipulator is already displayed, then do not set a new normal-to vector or origin for that plane.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
