---
type: method
interface: IMacroFeatureData
member: GetDisplayDimensionCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, features]
---

# IMacroFeatureData.GetDisplayDimensionCount

Gets the number of display dimensions for this macro feature.

## Signature

```csharp
System.Int32 GetDisplayDimensionCount()
```

## Return Value

Number of display dimensions

## Remarks

Call this method before calling IMacroFeatureData::IGetDisplayDimensions to determine the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IMacroFeatureData.GetDisplayDimensions`
