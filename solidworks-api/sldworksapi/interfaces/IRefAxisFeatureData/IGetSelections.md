---
type: method
interface: IRefAxisFeatureData
member: IGetSelections
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefAxisFeatureData.IGetSelections

Gets the selected entities for this reference axis feature.

## Signature

```csharp
System.Object IGetSelections(System.Int32 Count, out System.Int32 TypeArr)
```

## Parameters

- `Count` (System.Int32): Number of selected entities for this reference axis feature
- `TypeArr` (System.Int32): Array of the types of selected entities for this reference axis feature as defined by swSelectType_e

## Return Value

- in-process, unmanaged C++: Array of the selected entities

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IRefAxisFeatureData::GetSelectionsCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefAxisFeatureData.GetSelections`
- `IRefAxisFeatureData.ISetSelections`
- `IRefAxisFeatureData.SetSelections`
