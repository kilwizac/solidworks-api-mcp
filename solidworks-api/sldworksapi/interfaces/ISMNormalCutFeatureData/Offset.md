---
type: property
interface: ISMNormalCutFeatureData
member: Offset
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: 2018 SP0
categories: [features]
readonly: false
---

# ISMNormalCutFeatureData.Offset

Obsolete. See ISMNormalCutFeatureData2.

## Signature

```csharp
System.Double Offset {get; set;}
```

## Return Value

0.0 <= offset <= 1.0

## Remarks

This property allows you to adjust the profile of the Normal Cut. Setting this property to 0.0 sets the profile to the circular edge on one side of the body. Setting it to 1.0 sets the profile to the circular edge on the opposite side of the body. A value in between 0.0 and 1.0 sets the profile to a circular edge somewhere in the middle of the body.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IFeatureManager::AddSMNormalCutType](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~AddSMNormalCutType.html)
