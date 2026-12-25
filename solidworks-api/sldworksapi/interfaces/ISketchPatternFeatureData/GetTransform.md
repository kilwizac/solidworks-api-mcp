---
type: method
interface: ISketchPatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, sketches]
---

# ISketchPatternFeatureData.GetTransform

Gets the transform for the specified instance of this sketch pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this pattern (see Remarks)

## Return Value

Transform

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2010 SP0 and later

## Examples

- [ISketchPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchPatternFeatureData.html)
