---
type: method
interface: ISlicingData
member: SetBoundingBoxDirection1
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# ISlicingData.SetBoundingBoxDirection1

Sets bounding box direction 1 (top manipulator for both linear and radial slicing).

## Signature

```csharp
System.Boolean SetBoundingBoxDirection1(System.Double Direction)
```

## Parameters

- `Direction` (System.Double): 0.0 < top manipulator < 500.0 (see Remarks)

## Return Value

True if direction 1 of bounding box successfully set, false if not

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

- `ISlicingData.GetBoundingBoxDirection1`
