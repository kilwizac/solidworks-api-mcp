---
type: method
interface: IThreadFeatureData
member: SetEndConditionReference
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# IThreadFeatureData.SetEndConditionReference

Sets the Up To Selection end condition reference of this thread feature.

## Signature

```csharp
void SetEndConditionReference(System.Object Value)
```

## Parameters

- `Value` (System.Object): Vertex, edge, plane, or planar surface (see Remarks)

## Remarks

This method is valid only if IThreadFeatureData::EndCondition is set to swEndConditions_e.swEndCondUpToSelection.

Use IModelDocExtension::SelectByRay with Mark = 1 to select the end condition reference.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.GetEndConditionReference`
