---
type: method
interface: IBoundingBoxFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, selections]
---

# IBoundingBoxFeatureData.AccessSelections

Gains access to the selections that define this bounding box feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which to modify the feature (see Remarks)

## Return Value

True if the selections are successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the ModelDoc2 object for the part; Component argument is Nothing or null |
| Assembly | TopDoc is the ModelDoc2 object for the assembly; Component argument is the Component2 object in which to modify the feature |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IBoundingBoxFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IBoundingBoxFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBoundingBoxFeatureData.html)
