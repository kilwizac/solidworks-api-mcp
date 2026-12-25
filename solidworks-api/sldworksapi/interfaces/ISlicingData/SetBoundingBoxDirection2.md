---
type: method
interface: ISlicingData
member: SetBoundingBoxDirection2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# ISlicingData.SetBoundingBoxDirection2

Sets bounding box direction 2 (right manipulator for linear slicing, bottom manipulator for radial slicing).

## Signature

```csharp
System.Boolean SetBoundingBoxDirection2(System.Double Direction)
```

## Parameters

- `Direction` (System.Double):

  For linear slicing:

  0.0 < right manipulator < 500.0

  For radial slicing:

  -500.0 < bottom manipulator < 0.0

  (see Remarks)

## Return Value

True if direction 2 of bounding box successfully set, false if not

## Remarks

Use these methods to adjust the slicing volume to include or exclude geometry for slicing:
- ISlicingData::SetBoundingBoxDirection1
- ISlicingData::SetBoundingBoxDirection2
- ISlicingData::SetBoundingBoxDirection3
- ISlicingData::SetBoundingBoxDirection4

This method fails when:
- Direction exceeds the specified limits.
- The bounding box cannot be created because ISlicingData::PlaneReferences has not been set.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [ISlicingData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlicingData.html)

## See Also

- `ISlicingData.GetBoundingBoxDirection2`
