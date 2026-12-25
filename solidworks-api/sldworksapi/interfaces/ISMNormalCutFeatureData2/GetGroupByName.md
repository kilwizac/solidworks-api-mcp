---
type: method
interface: ISMNormalCutFeatureData2
member: GetGroupByName
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
---

# ISMNormalCutFeatureData2.GetGroupByName

Gets the specified face group.

## Signature

```csharp
System.Object GetGroupByName(System.String GroupName)
```

## Parameters

- `GroupName` (System.String): Name of face group to retrieve

## Return Value

ISMNormalCutGroupData

## Remarks

Use ISMNormalCutFeatureData2::GetGroupNames to populate GroupName.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ISMNormalCutFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISMNormalCutFeatureData2.html)
