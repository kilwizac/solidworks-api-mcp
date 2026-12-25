---
type: method
interface: IRefPlane
member: IGetBoundingBox
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IRefPlane.IGetBoundingBox

Gets the bounding box of the reference plane, the top-left and bottom-right points.

## Signature

```csharp
MathPoint IGetBoundingBox()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array containing the bounding box, always two (2) IMathpoint objects

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRefPlane.BoundingBox`
