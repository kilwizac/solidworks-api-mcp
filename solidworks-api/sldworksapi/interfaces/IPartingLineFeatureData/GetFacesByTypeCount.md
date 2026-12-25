---
type: method
interface: IPartingLineFeatureData
member: GetFacesByTypeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IPartingLineFeatureData.GetFacesByTypeCount

Gets the number of faces of the specified type for this parting line.

## Signature

```csharp
System.Int32 GetFacesByTypeCount(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Type of faces as defined by swDraftAnalysisFaceType_e

## Return Value

Number of faces

## Remarks

Call this method before calling IPartingLineFeatureData::IGetFacesbyType.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.GetFacesByType`
