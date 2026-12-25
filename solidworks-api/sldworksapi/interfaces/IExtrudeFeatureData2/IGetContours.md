---
type: method
interface: IExtrudeFeatureData2
member: IGetContours
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.IGetContours

Gets the selected contours for this extrude feature.

## Signature

```csharp
System.Object IGetContours(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of selected contours

## Return Value

- in-process, unmanaged C++: Pointer to an array of contours (sketch contours and sketch regions) of size count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IExtrudeFeatureData2::GetContoursCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.ISetContours`
- `IExtrudeFeatureData2.Contours`
