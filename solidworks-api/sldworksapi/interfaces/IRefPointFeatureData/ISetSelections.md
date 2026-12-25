---
type: method
interface: IRefPointFeatureData
member: ISetSelections
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefPointFeatureData.ISetSelections

Sets the number of entities to use to create the reference points.

## Signature

```csharp
void ISetSelections(System.Int32 Count, ref System.Object Entities)
```

## Parameters

- `Count` (System.Int32): Number of selected entities
- `Entities` (System.Object):

  - in-process, unmanaged C++: POinter to an array of entities of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefPointFeatureData.GetSelectionsCount`
- `IRefPointFeatureData.IGetSelections`
- `IRefPointFeatureData.Selections`
