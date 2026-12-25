---
type: method
interface: ICurveDrivenPatternFeatureData
member: IGetSkippedItemArray
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ICurveDrivenPatternFeatureData.IGetSkippedItemArray

Gets the array of integers representing the skipped items for this curve-driven pattern feature.

## Signature

```csharp
System.Int32 IGetSkippedItemArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of integers representing skipped items

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

This is a 0-based array, so if you skip the third and fifth items in the pattern, then:
- Array[0] = 3
- Array[1] = 5

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetSkippedItemCount`
- `ICurveDrivenPatternFeatureData.ISetSkippedItemArray`
- `ICurveDrivenPatternFeatureData.SkippedItemArray`
