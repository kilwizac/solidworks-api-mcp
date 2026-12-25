---
type: method
interface: IPrimaryMemberPointLengthFeatureData
member: SetPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberPointLengthFeatureData.SetPoints

Sets the vertexes, sketch points, and reference points.

## Signature

```csharp
System.Boolean SetPoints(System.Object Points)
```

## Parameters

- `Points` (System.Object): Array of IVertexes, ISketchPoints, and/or IRefPoints

## Return Value

True if points successfully set, false if not

## Remarks

Use IPrimaryMemberPointLengthFeatureData::UnChainPointsAndLength to specify whether to chain link members along a chain of points.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberPointLengthFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPointLengthFeatureData.html)
