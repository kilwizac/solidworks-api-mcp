---
type: property
interface: IPlaneManipulator
member: Normal
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IPlaneManipulator.Normal

Gets or sets the normal-to vector for a plane that has a manipulator.

## Signature

```csharp
MathVector Normal {get; set;}
```

## Return Value

Normal-to vector

## Remarks

If a plane with a manipulator is already displayed, then do not set a new normal-to vector or origin for that plane.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
