---
type: method
interface: IThreadFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, selections]
---

# IThreadFeatureData.AccessSelections

Gains access to the selections that define this thread feature.

## Signature

```csharp
System.Boolean AccessSelections(ModelDoc TopDoc, Component Component)
```

## Parameters

- `TopDoc` (ModelDoc): Top-level document
- `Component` (Component): Component to which this feature is to be applied

## Return Value

True if access is successful, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IThreadFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
