---
type: method
interface: IBendsFeatureData
member: IAccessSelections2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IBendsFeatureData.IAccessSelections2

Allows access to the selections that describe this Flatten-Bends/Process-Bends feature.

## Signature

```csharp
System.Boolean IAccessSelections2(ModelDoc2 TopDoc, Component2 Component)
```

## Parameters

- `TopDoc` (ModelDoc2): Top-level document
- `Component` (Component2): Allows you to gain access to the selections that describe this Flatten-Bends/Process-Bends feature

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc argument is the ModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::IModifyDefinition2 if you modified the feature
- IBendsFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBendsFeatureData.AccessSelections`
