---
type: method
interface: IMacroFeatureData
member: GetParentsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IMacroFeatureData.GetParentsCount

Gets the number of parent features for this macro feature.

## Signature

```csharp
System.Int32 GetParentsCount()
```

## Return Value

Number of parent features for this macro feature

## Remarks

Call this method before using IMacroFeatureData::IGetParents to determine the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IMacroFeatureData.IGetParents`
- `IMacroFeatureData.ISetParents`
- `IMacroFeatureData.Parents`
