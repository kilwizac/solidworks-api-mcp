---
type: method
interface: IRevolveFeatureData2
member: ISetContours
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IRevolveFeatureData2.ISetContours

Sets the selected contours for this revolve feature.

## Signature

```csharp
void ISetContours(System.Int32 Count, ref System.Object Contours)
```

## Parameters

- `Count` (System.Int32): Number of selected contours
- `Contours` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of selected contours (sketch contours and sketch regions) of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2.GetContoursCount`
- `IRevolveFeatureData2.IGetContours`
- `IRevolveFeatureData2.Contours`
