---
type: method
interface: IComplexCornerTreatmentFeatureData
member: GetTrimToolMember
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IComplexCornerTreatmentFeatureData.GetTrimToolMember

Gets the specified trim tool member for this complex corner treatment.

## Signature

```csharp
System.Object GetTrimToolMember(out System.Int32 MemberObjType)
```

## Parameters

- `MemberObjType` (System.Int32): Trim tool member object to return as defined by swTrimToolMemberObjectType_e

## Return Value

ICornerMember or IFeature

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
