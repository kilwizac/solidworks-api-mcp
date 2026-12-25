---
type: method
interface: IDomeFeatureData2
member: IAccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features, selections]
---

# IDomeFeatureData2.IAccessSelections

Gains access to selections used to define the dome.

## Signature

```csharp
System.Boolean IAccessSelections(ModelDoc2 TopDoc, Component2 Component)
```

## Parameters

- `TopDoc` (ModelDoc2): Top level document (see Remarks)
- `Component` (Component2): Component for the feature (see Remarks)

## Return Value

True if the selections where successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::IModifyDefinition2 if you modified the feature
- IDomeFeatureData2::ReleaseSelectionAccess if you did not

## See Also

- `IDomeFeatureData2.AccessSelections`
