---
type: method
interface: ICurveDrivenPatternFeatureData
member: ISetSkippedItemArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ICurveDrivenPatternFeatureData.ISetSkippedItemArray

Sets the list of skipped items for this curve-driven pattern feature.

## Signature

```csharp
void ISetSkippedItemArray(System.Int32 FeatCount, ref System.Int32 ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of skipped features
- `ArrayDataIn` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of skipped items of size FeatCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetSkippedItemCount`
- `ICurveDrivenPatternFeatureData.IGetSkippedItemArray`
- `ICurveDrivenPatternFeatureData.SkippedItemArray`
