---
type: method
interface: IRefPointFeatureData
member: GetSelectionsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefPointFeatureData.GetSelectionsCount

Gets the number of entities selected to use to create the reference point.

## Signature

```csharp
System.Int32 GetSelectionsCount()
```

## Return Value

Number of selected entities

## Remarks

Call this method before calling IRefPointFeatureData::IGetSelections.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefPointFeatureData.ISetSelections`
- `IRefPointFeatureData.Selections`
