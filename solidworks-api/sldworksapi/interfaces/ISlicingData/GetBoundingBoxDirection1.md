---
type: method
interface: ISlicingData
member: GetBoundingBoxDirection1
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# ISlicingData.GetBoundingBoxDirection1

Gets bounding box direction 1 (top manipulator for both linear and radial slicing).

## Signature

```csharp
System.Double GetBoundingBoxDirection1()
```

## Return Value

0.0 < top manipulator < 500.0

## Remarks

This method is only valid after you have pre-selected the first slicing plane.

Use these methods to get the slicing volume for including or excluding geometry for slicing:
- ISlicingData::GetBoundingBoxDirection1
- ISlicingData::GetBoundingBoxDirection2
- ISlicingData::GetBoundingBoxDirection3
- ISlicingData::GetBoundingBoxDirection4

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [ISlicingData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISlicingData.html)

## See Also

- `ISlicingData.SetBoundingBoxDirection1`
