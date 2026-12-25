---
type: property
interface: IEdgeFlangeFeatureData
member: UseDefaultBendAllowance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.UseDefaultBendAllowance

Gets or sets whether to use the default bend allowance for this edge flange.

## Signature

```csharp
System.Boolean UseDefaultBendAllowance {get; set;}
```

## Return Value

True uses the default bend allowance (default), false uses a custom bend allowance

## Remarks

If this property is set to true, then the default KFactor is 0.5.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

See the IEdgeFlangeFeatureData examples.

## See Also

- `IEdgeFlangeFeatureData.GetCustomBendAllowance`
- `IEdgeFlangeFeatureData.SetCustomBendAllowance`
