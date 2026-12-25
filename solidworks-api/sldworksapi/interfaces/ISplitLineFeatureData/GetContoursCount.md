---
type: method
interface: ISplitLineFeatureData
member: GetContoursCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.GetContoursCount

Gets the number of selected contours for this split line feature.

## Signature

```csharp
System.Int32 GetContoursCount()
```

## Return Value

Number of selected contours

## Remarks

Call this method before calling ISplitLineFeatureData::IGetContours to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetContours`
- `ISplitLineFeatureData.Contours`
