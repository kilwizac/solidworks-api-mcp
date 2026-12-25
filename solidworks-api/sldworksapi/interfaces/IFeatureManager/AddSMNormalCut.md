---
type: method
interface: IFeatureManager
member: AddSMNormalCut
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2018 SP0
categories: [features]
---

# IFeatureManager.AddSMNormalCut

Obsolete. See IFeatureManager::CreateFeature and the Remarks in ISMNormalCutGroupData, and ISMNormalCutFeatureData2.

## Signature

```csharp
System.Int32 AddSMNormalCut()
```

## Return Value

Result code as defined in swSMNormalCutError_e

## Remarks

To create a sheet metal Normal Cut feature, see the IFeatureManager::AddSMNormalCutType Remarks and Example sections.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IFeatureManager.FinishSMNormalCut`
- `ISMNormalCutFeatureData`
