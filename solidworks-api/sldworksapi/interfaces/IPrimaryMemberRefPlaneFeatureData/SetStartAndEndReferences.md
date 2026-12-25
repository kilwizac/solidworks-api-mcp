---
type: method
interface: IPrimaryMemberRefPlaneFeatureData
member: SetStartAndEndReferences
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberRefPlaneFeatureData.SetStartAndEndReferences

Sets the start and end reference entities that are used to define the length of this structure system member.

## Signature

```csharp
System.Boolean SetStartAndEndReferences(System.Object RetEntities)
```

## Parameters

- `RetEntities` (System.Object): Array of parallel IRefPlanes and/or IFace2s

## Return Value

True if start and end references successfully set, false if not

## Remarks

The array set by this method should have only two entities: start and end references.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberRefPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberRefPlaneFeatureData.html)
