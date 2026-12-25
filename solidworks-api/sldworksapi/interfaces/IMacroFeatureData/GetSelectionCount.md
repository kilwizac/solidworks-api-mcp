---
type: method
interface: IMacroFeatureData
member: GetSelectionCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IMacroFeatureData.GetSelectionCount

Gets the number of selected objects for the macro feature.

## Signature

```csharp
System.Int32 GetSelectionCount()
```

## Return Value

Number of selected objects

## Remarks

Call ths method before calling IMacroFeatureData::IGetSelections3 to determine the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.ISetSelections2`
- `IMacroFeatureData.SetSelections2`
- `IMacroFeatureData.GetSelections3`
