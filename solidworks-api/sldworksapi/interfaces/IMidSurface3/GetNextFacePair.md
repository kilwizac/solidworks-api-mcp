---
type: method
interface: IMidSurface3
member: GetNextFacePair
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IMidSurface3.GetNextFacePair

Gets the next pair of parallel faces in this midsurface feature and the thickness (in meters) between the two faces.

## Signature

```csharp
System.Object GetNextFacePair(out System.Double Thickness, out System.Object PartnerFaceDisp)
```

## Parameters

- `Thickness` (System.Double): Distance between theses two parallel faces
- `PartnerFaceDisp` (System.Object): Face on the original part body used in generating the neutral face

## Return Value

Face on the original part body used in generating the neutral face

## Remarks

The two faces returned are the two parallel faces from the original part body that were used to generate the neutral face in this midsurface feature.

Call IMidSurface3::GetFirstFacePair to get the first pair of faces used in this midsurface feature.

This method is similar to IMidSurface3::GetNextFace, except this method does not return the neutral face.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMidSurface3.IGetFirstFacePair`
- `IMidSurface3.GetFacePairCount`
- `IMidSurface3.IGetNextFacePair`
