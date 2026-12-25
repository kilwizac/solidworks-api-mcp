---
type: method
interface: ICornerMember
member: GetUnderlyingMemberFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ICornerMember.GetUnderlyingMemberFeature

Gets the feature for this corner member.

## Signature

```csharp
System.Object GetUnderlyingMemberFeature()
```

## Return Value

IFeature

## Remarks

After calling this method to get the IFeature, use IFeature::GetSpecificFeature2 to get an ISructureSystemMemberFeatureData.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
