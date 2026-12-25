---
type: method
interface: ISectionViewData
member: GetThirdPlaneParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, ui]
---

# ISectionViewData.GetThirdPlaneParameters

Gets the third transformed plane's parameters for this section view.

## Signature

```csharp
void GetThirdPlaneParameters(out MathPoint PlaneCenter, out MathVector PlaneVector)
```

## Parameters

- `PlaneCenter` (MathPoint): Plane center point
- `PlaneVector` (MathVector): Plane normal vector

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISectionViewData.GetFirstPlaneParameters`
- `ISectionViewData.GetSecondPlaneParameters`
- `ISectionViewData.FirstPlane`
- `ISectionViewData.SecondPlane`
- `ISectionViewData.ThirdPlane`
