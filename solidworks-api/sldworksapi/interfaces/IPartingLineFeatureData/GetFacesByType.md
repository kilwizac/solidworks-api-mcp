---
type: method
interface: IPartingLineFeatureData
member: GetFacesByType
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry, parts]
---

# IPartingLineFeatureData.GetFacesByType

Gets the specified faces after performing a draft analysis of the parting line feature.

## Signature

```csharp
System.Object GetFacesByType(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Type of face as defined by swDraftAnalysisFaceType_e

## Return Value

Array of faces

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 SP0 and later

## See Also

- `IPartingLineFeatureData.IGetFacesByType`
- `IPartingLineFeatureData.GetFacesByTypeCount`
- `IPartingLineFeatureData.DraftAnalysis`
