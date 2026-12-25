---
type: property
interface: ISimpleFilletFeatureData2
member: IsMultipleRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISimpleFilletFeatureData2.IsMultipleRadius

Gets or sets whether this symmetric fillet or chamfer feature is a multiple radius fillet.

## Signature

```csharp
System.Boolean IsMultipleRadius {get; set;}
```

## Return Value

True if this symmetric fillet/chamfer feature has multiple radii, false if not

## Remarks

This property is valid only for symmetric constant radius fillets and symmetric offset face chamfers.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)

## See Also

- `ISimpleFilletFeatureData2.GetRadius`
- `ISimpleFilletFeatureData2.IGetRadius`
- `ISimpleFilletFeatureData2.ISetRadius`
- `ISimpleFilletFeatureData2.SetRadius`
- `ISimpleFilletFeatureData2.DefaultRadius`
