---
type: method
interface: IEdgeFlangeFeatureData
member: GetCustomBendAllowance
returns: CustomBendAllowance
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# IEdgeFlangeFeatureData.GetCustomBendAllowance

Gets the custom bend allowance for this edge flange.

## Signature

```csharp
CustomBendAllowance GetCustomBendAllowance()
```

## Return Value

Pointer to the ICustomBendAllowance object

## Remarks

This method is valid only if IEdgeFlangeFeatureData::UseDefaultBendAllowance is set to false.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.SetCustomBendAllowance`
- `IEdgeFlangeFeatureData.UseDefaultBendAllowance`
