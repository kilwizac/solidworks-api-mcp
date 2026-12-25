---
type: method
interface: IPartingLineFeatureData
member: DraftAnalysis
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.DraftAnalysis

Performs draft analysis for the input angle and the direction of pull.

## Signature

```csharp
System.Boolean DraftAnalysis(System.Double Angle)
```

## Parameters

- `Angle` (System.Double): Draft angle

## Return Value

True if draft analysis is performed, false if not

## Remarks

If you want a different pull direction, then use IPartingLineFeatureData::PullDirectionBase to change the direction. Once this method is called, only the information for different faces (negative, positive, and so on) is generated.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.Angle`
- `IPartingLineFeatureData.GetFacesByType`
- `IPartingLineFeatureData.IGetFacesByType`
- `IPartingLineFeatureData.GetFacesByTypeCount`
- `IPartingLineFeatureData.PullDirectionType`
- `IPartingLineFeatureData.PullDirection`
