---
type: method
interface: IWeldmentTrimExtendFeatureData
member: GetBodiesToBeTrimmedCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWeldmentTrimExtendFeatureData.GetBodiesToBeTrimmedCount

Gets the number of bodies to trim.

## Signature

```csharp
System.Int32 GetBodiesToBeTrimmedCount()
```

## Return Value

Number of bodies to trim

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple bodies to trim. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

Call this method before calling IWeldmentTrimExtendFeatureData::IGetBodiesToBeTrimmed to get the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.ISetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.BodiesToBeTrimmed`
