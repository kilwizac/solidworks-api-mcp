---
type: method
interface: IRefAxisFeatureData
member: GetSelectionsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefAxisFeatureData.GetSelectionsCount

Gets the number of selections that define this reference axis feature.

## Signature

```csharp
System.Int32 GetSelectionsCount()
```

## Return Value

Number of selections that define this reference axis featu

## Remarks

Call this method before calling IRefAxisFeatureData::IGetSelections.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRefAxisFeatureData.GetSelections`
- `IRefAxisFeatureData.ISetSelections`
- `IRefAxisFeatureData.SetSelections`
