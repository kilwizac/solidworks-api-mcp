---
type: method
interface: IHoleSeriesFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features, selections]
---

# IHoleSeriesFeatureData.AccessSelections

Obsolete. Superseded by IHoleSeriesFeatureData2::AccessSelections.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections are successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefintion or IFeature::IModifyDefinition2 if you modified the feature
- IHoleSeriesFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.IAccessSelections`
