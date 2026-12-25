---
type: method
interface: IRefAxisFeatureData
member: SetSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefAxisFeatureData.SetSelections

Sets the entities for this reference axis feature.

## Signature

```csharp
System.Boolean SetSelections(System.Object EntitiesVar)
```

## Parameters

- `EntitiesVar` (System.Object): Array of entities for this reference axis feature

## Return Value

True if the method executed, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefAxisFeatureData.ISetSelections`
- `IRefAxisFeatureData.GetSelections`
- `IRefAxisFeatureData.GetSelectionsCount`
- `IRefAxisFeatureData.IGetSelections`
