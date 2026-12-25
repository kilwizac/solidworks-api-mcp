---
type: property
interface: IVariableFilletFeatureData2
member: DefaultRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IVariableFilletFeatureData2.DefaultRadius

Gets or sets the default radius for this symmetric fillet or the default Distance 1 radius for this asymmetric fillet.

## Signature

```csharp
System.Double DefaultRadius {get; set;}
```

## Return Value

Default radius if a symmetric fillet; default Distance 1 radius if an asymmetric fillet

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IVariableFilletFeatureData2.GetRadius2`
- `IVariableFilletFeatureData2.ISetRadius`
- `IVariableFilletFeatureData2.SetRadius`
- `IVariableFilletFeatureData2.DefaultConicRhoOrRadius`
- `IVariableFilletFeatureData2.DefaultDistance`
