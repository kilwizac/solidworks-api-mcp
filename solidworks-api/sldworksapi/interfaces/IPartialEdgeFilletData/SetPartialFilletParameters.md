---
type: method
interface: IPartialEdgeFilletData
member: SetPartialFilletParameters
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry, parts]
---

# IPartialEdgeFilletData.SetPartialFilletParameters

Sets the properties of this partial edge fillet.

## Signature

```csharp
System.Int32 SetPartialFilletParameters(System.Boolean AlongEdgeDirection, System.Int32 StartCondition, System.Double StartValue, System.Object StartReference, System.Int32 EndCondition, System.Double EndValue, System.Object EndReference)
```

## Parameters

- `AlongEdgeDirection` (System.Boolean): True to start the fillet at the start point of the edge, false to start the fillet at the end point of the edge
- `StartCondition` (System.Int32): Start condition as defined in swSimpleFilletPartialEdgeCondition_e (see Remarks)
- `StartValue` (System.Double): Distance or percent offset from the start point (see Remarks)
- `StartReference` (System.Object): Offset reference (2D/3D sketch point, reference point, planar face); valid only if StartCondition is swPartialEdgeReferenceOffset
- `EndCondition` (System.Int32): End condition as defined in swSimpleFilletPartialEdgeCondition_e (see Remarks)
- `EndValue` (System.Double): Distance or percent offset from the end point (see Remarks)
- `EndReference` (System.Object): Offset reference (2D/3D sketch point, reference point, planar face); valid only if EndCondition is swPartialEdgeReferenceOffset

## Return Value

Result code as defined in swFeatureError_e

## Remarks

StartValue (or EndValue) is a:
- Distance if StartCondition (or EndCondition) is swSimpleFilletPartialEdgeCondition_e.swPartialEdgeDistanceOffset.
- Percent value if StartCondition (or EndCondition) is swSimpleFilletPartialEdgeCondition_e.swPartialEdgePercentOffset.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IPartialEdgeFilletData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartialEdgeFilletData.html)

## See Also

- `IPartialEdgeFilletData.AlongEdgeDirection`
- `IPartialEdgeFilletData.DistanceOffsetEnd`
- `IPartialEdgeFilletData.DistanceOffsetStart`
- `IPartialEdgeFilletData.PercentOffsetEnd`
- `IPartialEdgeFilletData.PercentOffsetStart`
- `IPartialEdgeFilletData.ReferenceOffsetEnd`
- `IPartialEdgeFilletData.ReferenceOffsetStart`
