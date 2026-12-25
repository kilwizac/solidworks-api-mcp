---
type: method
interface: IEdgeFlangeFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# IEdgeFlangeFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for this edge flange.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): Pointer to the ICustomBendAllowance object

## Remarks

This method is valid only if IEdgeFlangeFeatureData::UseDefaultBendAllowance is set to false.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.GetCustomBendAllowance`
- `IEdgeFlangeFeatureData.UseDefaultBendAllowance`
