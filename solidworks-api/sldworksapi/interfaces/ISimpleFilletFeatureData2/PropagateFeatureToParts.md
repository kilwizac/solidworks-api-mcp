---
type: property
interface: ISimpleFilletFeatureData2
member: PropagateFeatureToParts
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features, parts]
readonly: false
---

# ISimpleFilletFeatureData2.PropagateFeatureToParts

Gets or sets whether to extend the assembly simple fillet feature to all affected parts.

## Signature

```csharp
System.Boolean PropagateFeatureToParts {get; set;}
```

## Return Value

True to extend the assembly simple fillet feature to all affected parts, false to not

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [ISimpleFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISimpleHoleFeatureData2.html)

## See Also

- `ISimpleHoleFeatureData2.AutoSelect`
- `ISimpleHoleFeatureData2.AutoSelectComponents`
- `ISimpleHoleFeatureData2.AssemblyFeatureScope`
