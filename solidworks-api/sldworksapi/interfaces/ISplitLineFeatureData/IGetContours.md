---
type: method
interface: ISplitLineFeatureData
member: IGetContours
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.IGetContours

Gets the selected contours for this split line feature.

## Signature

```csharp
System.Object IGetContours(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of selected contours

## Return Value

- in-process, unmanaged C++: Pointer to an array of contours of these types:
  - Sketch contour
  - Sketch region
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call ISplitLineFeatureData::GetContoursCount before calling this method to determine the size of the array for this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetContours`
- `ISplitLineFeatureData.Contours`
