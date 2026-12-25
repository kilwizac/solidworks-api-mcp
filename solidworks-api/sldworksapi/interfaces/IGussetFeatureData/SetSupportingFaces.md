---
type: method
interface: IGussetFeatureData
member: SetSupportingFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IGussetFeatureData.SetSupportingFaces

Sets the two, adjacent, supporting faces for this gusset feature.

## Signature

```csharp
System.Boolean SetSupportingFaces(Face2 PFace1, Face2 PFace2)
```

## Parameters

- `PFace1` (Face2): Pointer to the first IFace2 object
- `PFace2` (Face2): Pointer to the second IFace2 object

## Return Value

True if the supporting faces are set, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IGussetFeatureData.GetSupportingFaces`
