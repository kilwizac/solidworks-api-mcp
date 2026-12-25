---
type: method
interface: IBreakCornerFeatureData
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, selections]
---

# IBreakCornerFeatureData.AccessSelections

Gains access to the selections that describe this break corner feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document
- `Component` (System.Object): Component in which the feature is to be modified

## Return Value

True if the selections were successfully accessed, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc argument is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IBreakCornerFeatureData::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Modify Break Corner Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Break_Corner_Feature_Example_CSharp.htm)
- [Modify Break Corner Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Break_Corner_Feature_Example_VBNET.htm)
- [Modify Break Corner Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Break_Corner_Feature_Example_VB.htm)

## See Also

- `IBreakCornerFeatureData.IAccessSelections`
