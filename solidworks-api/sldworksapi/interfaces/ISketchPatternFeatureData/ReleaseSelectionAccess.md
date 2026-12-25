---
type: method
interface: ISketchPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections, sketches]
---

# ISketchPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this sketch pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISketchPatternFeatureData::AccessSelections and ISketchPatternFeatureData::IAccessSelections2 put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ISketchPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchPatternFeatureData.html)
