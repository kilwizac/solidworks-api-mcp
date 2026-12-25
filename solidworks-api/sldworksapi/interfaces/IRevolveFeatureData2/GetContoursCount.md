---
type: method
interface: IRevolveFeatureData2
member: GetContoursCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IRevolveFeatureData2.GetContoursCount

Gets the number of selected contours for this revolve feature.

## Signature

```csharp
System.Int32 GetContoursCount()
```

## Return Value

Number of selected contours

## Remarks

This method returns the total number of sketch contours and sketch regions used in the base sketch for this feature.

Call this method before calling IRevolveFeatureData2::IGetContours to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2.ISetContours`
- `IRevolveFeatureData2.Contours`
