---
type: method
interface: IPartDoc
member: IGetProcessedBody2
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, geometry, parts, ui]
---

# IPartDoc.IGetProcessedBody2

Pre-processes the geometry of a body so that:
- Closed periodic faces (for example, the lateral face of a cylinder) are split into two faces.
- Faces that straddle the seam, if any, of the underlying surface are split into two faces.

## Signature

```csharp
Body2 IGetProcessedBody2()
```

## Return Value

Processed body, which is a copy of the body for this part

## Remarks

Preprocessing is sometimes necessary (for example, IGES files), for exporting to systems that have difficulty with periodic conditions.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.GetProcessedBody2`
- `IBody2.GetProcessedBodyWithSelFace`
- `IBody2.IGetProcessedBodyWithSelFace`
- `IPartDoc.IGetProcessedBodyWithSelFace2`
- `IBody2.IGetProcessedBody`
