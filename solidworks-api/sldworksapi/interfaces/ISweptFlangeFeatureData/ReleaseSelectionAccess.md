---
type: method
interface: ISweptFlangeFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features, selections]
---

# ISweptFlangeFeatureData.ReleaseSelectionAccess

Releases access to the selections for this swept flange feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISweptFlangeFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did modify the feature.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISheetMetalGaugeTableParameters](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISheetMetalGaugeTableParameters.html)
