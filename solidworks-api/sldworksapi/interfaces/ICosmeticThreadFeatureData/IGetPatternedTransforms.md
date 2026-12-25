---
type: method
interface: ICosmeticThreadFeatureData
member: IGetPatternedTransforms
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ICosmeticThreadFeatureData.IGetPatternedTransforms

Gets the transforms from this cosmetic thread for all of the instances of this cosmetic thread that are patterns of this feature.

## Signature

```csharp
MathTransform IGetPatternedTransforms(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Size of the output array (see Remarks)

## Return Value

- in-process, unmanaged C++: Pointer to an array of interface pointers to the IMathTransform objects of the instances of this cosmetic thread

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ICosmeticThreadFeatureData::GetPatternedTransformsCount before calling this method to determine the size of the output array.

The value returned by this method does not include this cosmetic thread, which is the seed feature and not a pattern instance. Therefore, if this cosmetic thread is not used in a pattern feature, then ICosmeticThreadFeatureData::GetPatternedTransformsCount returns 0 and nothing is put into the output array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ICosmeticThreadFeatureData.PatternedTransforms`
