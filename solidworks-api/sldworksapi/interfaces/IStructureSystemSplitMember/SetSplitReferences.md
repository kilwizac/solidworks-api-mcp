---
type: method
interface: IStructureSystemSplitMember
member: SetSplitReferences
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IStructureSystemSplitMember.SetSplitReferences

Sets the split member references.

## Signature

```csharp
System.Boolean SetSplitReferences(System.Object References)
```

## Parameters

- `References` (System.Object):

  Array of split member references, e.g.:
  - Face2
  - IRefPlane
  - Member

## Return Value

True if split member references successfully set, false if not

## Remarks

This method is valid only if IStructureSystemSplitMember::MemberType is set to swStructureSplitMemberType_e.swStructureSplitMember_Reference.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
