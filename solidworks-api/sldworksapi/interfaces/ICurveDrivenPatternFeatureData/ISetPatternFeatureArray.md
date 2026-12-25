---
type: method
interface: ICurveDrivenPatternFeatureData
member: ISetPatternFeatureArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ICurveDrivenPatternFeatureData.ISetPatternFeatureArray

Sets the list of pattern features for this curve-driven pattern feature.

## Signature

```csharp
void ISetPatternFeatureArray(System.Int32 FeatCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of pattern features
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of pattern features of size FeatCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetPatternFeatureCount`
- `ICurveDrivenPatternFeatureData.IGetPatternFeatureArray`
- `ICurveDrivenPatternFeatureData.PatternFeatureArray`
- `ICurveDrivenPatternFeatureData.BodyPattern`
