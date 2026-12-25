---
type: method
interface: IMidSurface2
member: GetNextFacePair
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [geometry]
---

# IMidSurface2.GetNextFacePair

Obsolete. Superseded by IMidSurface3::GetNextFacePair.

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

Call IMidSurface2::GetFirstFacePair to get the first pair of faces used in this midsurface feature.

This method is similar to IMidSurface2::GetNextFace, except this method does not return the neutral face.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMidSurface2.IGetNextFacePair`
- `IMidSurface2.GetFacePairCount`
- `IMidSurface2.IGetFirstFacePair`
