---
type: method
interface: ISlicingData
member: SetBoundingBoxDirection3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# ISlicingData.SetBoundingBoxDirection3

Sets bounding box direction 3 (left manipulator for linear slicing, inner radius for radial slicing).

## Signature

```csharp
System.Boolean SetBoundingBoxDirection3(System.Double Direction)
```

## Parameters

- `Direction` (System.Double):

  For linear slicing:

  -500.0 < left manipulator < 0.0

  For radial slicing:

  0.0 < inner radius < outer radius

  (see Remarks)

## Return Value

True if direction 3 of bounding box successfully set, false if not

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

- `ISlicingData.GetBoundingBoxDirection3`
