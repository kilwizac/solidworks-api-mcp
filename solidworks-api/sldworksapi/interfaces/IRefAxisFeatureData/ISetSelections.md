---
type: method
interface: IRefAxisFeatureData
member: ISetSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefAxisFeatureData.ISetSelections

Sets the entities for this reference axis feature.

## Signature

```csharp
System.Boolean ISetSelections(System.Int32 Count, ref System.Object EntArr)
```

## Parameters

- `Count` (System.Int32): Number of entities
- `EntArr` (System.Object):

  - in-process,unmanaged C++: Pointer to an array of entities for this reference axis feature
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

True if the method executed, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefAxisFeatureData.SetSelections`
- `IRefAxisFeatureData.GetSelections`
- `IRefAxisFeatureData.GetSelectionsCount`
- `IRefAxisFeatureData.IGetSelections`
