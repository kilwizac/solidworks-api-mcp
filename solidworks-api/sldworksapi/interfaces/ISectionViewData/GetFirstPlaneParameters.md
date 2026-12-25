---
type: method
interface: ISectionViewData
member: GetFirstPlaneParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, ui]
---

# ISectionViewData.GetFirstPlaneParameters

Gets the first transformed plane's parameters for this section view.

## Signature

```csharp
void GetFirstPlaneParameters(out MathPoint PlaneCenter, out MathVector PlaneVector)
```

## Parameters

- `PlaneCenter` (MathPoint): Plane center point
- `PlaneVector` (MathVector): Plane normal vector

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISectionViewData.GetSecondPlaneParameters`
- `ISectionViewData.GetThirdPlaneParameters`
- `ISectionViewData.FirstPlane`
- `ISectionViewData.SecondPlane`
- `ISectionViewData.ThirdPlane`
