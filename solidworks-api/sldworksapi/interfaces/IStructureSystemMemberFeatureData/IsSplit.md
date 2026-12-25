---
type: property
interface: IStructureSystemMemberFeatureData
member: IsSplit
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IStructureSystemMemberFeatureData.IsSplit

Gets and sets whether this structure system member is split.

## Signature

```csharp
System.Boolean IsSplit {get; set;}
```

## Return Value

True if this structure system member is split, false if not

## Remarks

If this property is true, then use IStructureSystemMemberFeatureData::GetSplitMember to access the split member.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
